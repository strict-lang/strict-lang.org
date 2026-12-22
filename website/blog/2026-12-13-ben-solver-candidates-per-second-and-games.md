---
title: "Candidates per Second: Ben and Solver against LLMs, and Faster Game Builds"
author: Benjamin Nitschke
---

The [post of 3 December](/blog/2026/12/03/verbs-short-circuit-and-november-checks) was about the language. This one is about what runs on top of it since then: how many candidates Ben and Solver test per second, a first comparison against language models on small katas, and the games, mostly Starfall Defense and build times.

<!--truncate-->

Ben and Solver are not released yet. Ben searches Strict programs from typed examples and keeps only what `strict test` verifies. Solver writes the tests for a task, asks models when its own readers are stuck, and makes `strict test` pass with the simplest body. How we measure all of this is on [Program Synthesis Benchmarks](/docs/Synthesis).

## A first comparison: an LLM against Strict on small katas

Nothing else we know of does what Ben does, so there is no benchmark to compare with. A language model is the closest thing: it also turns a small task into a program. We took five small katas from Ben's training tasks and timed both sides on AiServer (Threadripper 3990X, RTX 4090) on 13 December. Ben ran on the CPU only, the local Qwen3-8B on the GPU, and Claude Sonnet 5.5 through the API with the settings Solver uses. Both models got the prompt Solver already sends for a programming task, with the same examples.

| Kata | Ben cold | Ben warm cache | Ben from knowledge, warm | Qwen3-8B (loaded) | Claude Sonnet 5.5 |
| --- | ---: | ---: | ---: | ---: | ---: |
| RectanglePerimeter | 0.50 s | 0.07 s | 0.04 s | 0.18 s | 0.71 s |
| LargestOfThree | 1.51 s | 0.68 s | 0.04 s | 0.18 s | 0.61 s |
| CountEvens | 1.47 s | 0.16 s | 0.05 s | 0.21 s | 0.60 s |
| DigitSum | 0.48 s | 0.07 s | 0.08 s | 0.17 s | 0.82 s |
| IsGregorianLeapYear | not found | not found | 0.04 s | 0.32 s | 0.68 s |
| Average | 1.09 s | 0.32 s | 0.05 s | 0.21 s | 0.68 s |

Cold is the whole search from Strict's primitives plus a cold `strict test` of the program it found. Warm cache is the same search again, with the check answered by Ben's verify cache. From knowledge is a skill Ben learned earlier, retrieved and checked, with 0 candidates. With a cold check that column is 0.42 to 0.84 s, 0.52 s on average.

What this says:

- A remembered solution is the fastest answer by far: 0.05 s with the check, 4 times faster than the 8B on an RTX 4090 and 13 times faster than a Sonnet reply, on the CPU and at no cost.
- Searching from scratch takes 0.5 to 1.5 s, about as long as a model reply plus the `strict test` that Solver would run on it (about 0.42 s cold here). The search tests up to 1.08 million candidates for one kata, at 0.5 to 1.7 million candidates per second including the process start.
- The leap year rule is out of reach of the plain search: from 5 examples it fit a wrong program, and the checks refused it. Both models wrote the right rule, because they read the description. This is where Ben asks a model, and why remembered solutions matter.
- The models start slower than they answer. The 8B's first reply after starting the ask server took 6.7 s on top of 2.7 s for the start. Sonnet's 15 replies cost 0.0144 USD in all.

What is not comparable: the models read a description and Ben's search does not; their answers are unchecked Python (all 5 were right, read by hand), Ben's are verified Strict programs; the 8B used the GPU and Sonnet a data center; and the knowledge column uses skills learned from exactly these tasks. Every number, the prompts and how to repeat the runs are on [Program Synthesis Benchmarks](/docs/Synthesis).

## Candidates per second

The inner loop of Ben is evaluating candidate formulas over example rows. Strict's agent tracks it with `FormulaBatch.Failures` (20,000 candidates, 8 rows):

| Date | Change in Strict | Candidates per second |
| --- | --- | ---: |
| before 10 December | | 24,400 |
| 10 December | pool loops for callees that handle numbers alone | 142,800 to 151,700 |
| 11 December | parked pool threads give their processor away after 1024 pauses | 345,000 to 415,000 (137,000 to 201,000 just before, default pool of 128 threads) |

The last change also cut the CPU time of that benchmark from 76 to 128 s to 19 to 22 s for the same work.

Ben's 146 training tasks, solved 16 at once, show what the search changes did on top of that:

| Date | Candidates | Task seconds | Verified |
| --- | ---: | ---: | ---: |
| 8 December | 50,564,833 | 478.8 | 99 of 146 |
| 13 December | 21,335,127 | 174.7 and 178.1 | 146 of 146 |

The same tasks now need 58 % fewer candidates and 63 % less time, and all of them verify. The search keeps fewer equivalent programs (comparisons are normalized, so `a < b` and `b > a` are enumerated once), checks whether a candidate solves the examples before evaluating it further, reuses its banks between counterexample rounds, tries loops and folds before conditions that patch single examples, and remembered skills plus simple rewrites of them are tried first. A release build (`strict build Ben.strict windows`) takes 155 s of task time for the 146 against 273 s for a plain build, with the same programs. Learned skills are still the most expensive part of a search, about 22 microseconds per entry.

Solver's candidates are whole Strict bodies, and its limit is starting Strict, not running tests. A batch of 177 candidate bodies with 2,756 test lines took 12.25 s cold, 98 % of it parsing, type checking and compiling; a passing test line itself takes 0.073 ms. With Strict's cached answers the same batch takes 0.56 s. Strict made the checks cheaper since 3 December:

- One `strict test` of a small Ben trial: 334 to 255 ms.
- A fresh candidate file with its mutation tests: 1,386 to 857 ms on average, because the tested types are resolved once.
- 16 checks at once through the compile server: 16.1 to 20.7 s before, 9.8 to 10.4 s after the server stopped dying when a client went away.
- A dictionary that grew through a parameter copied itself on every `Add`, which made some of Ben's training tasks take 450 s instead of 3.8 s. 8,000 such Adds now take 0.79 ms instead of 256.6 ms.
- Generated console apps run on the VM with `strict run` in 78 to 125 ms instead of a native build of 504 to 570 ms per new source.

For Solver this means: the 162 held-out programming tasks take 211.67 to 216.17 s instead of 369.59 s, with 151 to 154 solved and 0 wrong (8 December). Its tier 4 apps went from 77 s to about 14 s for the local stage, the practice ladder from 52 s to about 17 s (12 December). The next wish to Strict is a warm mode that checks many candidate bodies in one process without parsing each file cold.

## Ben and Solver build apps and games

The long-term target is whole apps and games, one dimension at a time.

- Solver solves all 14 tier 4 to 6 console apps from their descriptions and example scripts, with 0 wrong. An app counts only when a build that never saw one of its scripts passes it. The readers were built against these apps, so this is in-sample.
- Tier 7 is 20 small games. The local Qwen3-8B writes each as one Python class, Solver translates it to Strict and repairs it from its own failing output: 4 of 20 pass, 0 wrong, in 50 minutes. Since Ben loads the 27B for the thinking rung, the 8B answers without thinking and that dropped to 1 of 20. Sonnet, given the local drafts that compile but fail, fixed 4 of 5 for 0.08 USD per game.
- Feedback on a solved app ("checking out a room nobody is in should say not occupied") becomes new example lines, and only the changed command is regenerated: 7 of 10 apps right, 0 wrong, 3 stuck, for about 0.19 USD of Sonnet for the first replies (0.34 USD over all runs).
- Ben has a harness for apps of several cooperating types (a cart that totals its prices with a price's tax). The first measure was 6 of 17 methods right and 0 of 3 apps, and the two wrong methods led to rival programs and probe questions that refuse a program nothing disagreed with.

## Games

Game builds got about 4 times faster with strict.exe `e6d685c8` (11 December, Windows release, A B B A):

| Game | Build | Before | After |
| --- | --- | ---: | ---: |
| Starfall Defense | warm, one touched file | 46.7 to 56.0 s | 12.3 s |
| Arena Wars | warm, one touched file | 43.8 s | 11.9 s |
| Starfall Defense | cold game | | 25.1 s |
| Arena Wars | cold game | 59.8 s | 27.0 s |
| Starfall Defense | first build after a new strict.exe | 212.9 to 261.1 s | 60.4 s |

A warm build no longer starts clang at all, reuses 100 % of the emitted code and no longer rebuilds the content builder as a nested tool. A tiny game with a content builder rebuilds in 0.5 to 0.6 s.

[Starfall Defense](https://deltaengine.net/games/StarfallDefense/StarfallDefense.html) is the main test game for this week to test out all new features, it plays in the browser on phones now: it turns itself into landscape when the phone is held upright, keeps saves and settings in localStorage, and the page loads the wasm of the current build, so phones never keep an old one. It has an Options menu with volume sliders, a range ring that previews the next upgrade, enemy info on click, a hurt effect on the core, new music and sound effects, and the 10 levels come from `Levels.csv`. A headless bot wins all 10 levels on the first try with 17 to 32 core health left, and the balance report plays every level with ten standard builds in about 40 s. Seven store screenshots and a Steam checklist are done, a store build is not.

Content lives in one place per kind in every game since 13 December. Each game has `Images`, `Sounds`, `Songs` and `Typefaces` with one entry per line (file, volume, author, date), used like enums:

```strict
audio.Play(Sounds.TowerPlaced)
art.Image(Images.Ground)
Songs.Menu.Play(menu.music)
```

To change a volume or a file, only that line changes. Animation frame lists are entries of an `Animations` kind as well.
