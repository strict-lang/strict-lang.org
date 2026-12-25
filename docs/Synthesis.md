---
id: Synthesis
title: Program Synthesis Benchmarks
---

Ben and Solver are the higher level system on top of Strict (not released yet, see [Everything needed for a kata](EverythingNeededForKata.md#ben)). Both turn a task into a Strict program that passes `strict test`. Ben searches programs from typed examples, Solver writes the tests and asks models when its own readers are stuck. This page explains what we measure, how, and which numbers can be compared with a language model and which cannot. The results are in the post of [13 December 2026](/blog/2026/12/13/ben-solver-candidates-per-second-and-games).

Nothing else we know of is directly comparable. A language model writes a program from a description, and nobody checks it. Ben and Solver keep only programs that Strict verified. So this is a first comparison, and its limits are listed below.

# What a candidate is

- **Ben**: a candidate is one program term (`*(2, +(length, breadth))`) built bottom-up from Strict's operations and Ben's learned skills, and evaluated on the examples of the task. Terms with the same values on the examples are kept once. The best term is then written as a Strict type with one test per example and check, and `strict test` verifies it (a CEGIS round). A failed check becomes a new example for the next round.
- **Solver**: a candidate is one Strict method body. A simple body (one expression over numbers, texts, booleans and their lists) is checked in memory. Anything else is written as a trial file and run by `strict test`, one strict run per round for all candidates of that round.
- **Strict itself**: `FormulaBatch` evaluates many of Ben's candidate formulas over example rows in one native call. It is the micro benchmark Strict's agent uses for Ben's inner loop.

Candidates per second therefore means three different things: Ben's search (evaluating terms on examples, in one process), Solver's checks (whole strict runs per batch of bodies) and Strict's batch evaluator. They are reported apart.

# Three ways Strict answers a task

| Mode | What runs | How it is set up |
| --- | --- | --- |
| Cold | The full search from Strict's primitives, then a cold `strict test` of the found program | Ben with a knowledge file that does not exist (no learned skills) and `STRICT_SERVER=0` |
| Warm cache | The same search, but the `strict test` result of an identical program comes from `obj/VerifyCache` | the same command without `STRICT_SERVER=0`, second run |
| Knowledge | A learned skill from `Memory/Knowledge.json` fits the examples and is retrieved, 0 candidates, still verified | `Memory/Knowledge.json`, with and without `STRICT_SERVER=0` |

Warm does not skip the search: the same number of candidates is evaluated again. Only the check is cached. That is why the warm time of a large search shows the search speed.

# The comparison with language models

Five small katas from Ben's training tasks: `RectanglePerimeter`, `LargestOfThree`, `CountEvens`, `DigitSum` and `IsGregorianLeapYear`. Ben gets what it always gets: typed parameters, 3 to 5 examples, and the checks of `Tasks/Tasks.json`, which the models do not see. The plain search does not read the description.

The models get the prompt Solver already sends for a programming task (`Runs/Prompting.strict`, `Coding`): the description when the task has one and the same examples, asking for one Python function:

```
Output one Python function and no other text. No markdown. Function LargestOfThree(first, second, third): Return the largest of the three numbers. f(3, 9, 4) = 9; f(-1, -5, -2) = -1; f(2, 2, 7) = 7; f(8, 1, 8) = 8. def LargestOfThree(first, second, third):
```

- **Qwen3-8B** (Q4_K_M, run by Strict's own NeuralNetworks code in Ben's ask server on port 8091, rung `quick`, no thinking) on the RTX 4090. The first ask after the server starts loads the model.
- **Claude Sonnet 5.5** (`claude-sonnet-5-5`) through the Anthropic API with Solver's settings: adaptive thinking, effort medium, `max_tokens` 8192. It used 33 to 56 output tokens per answer, so it did not think for these prompts. 15 calls cost 0.0144 USD in all.

The time of a model is from sending the request to having the reply. It includes the network for Sonnet, but no translation and no `strict test`. The time of Ben is the whole `Ben.exe solve` process: start, loading the tasks, search and verification.

# Results of 13 December 2026

AiServer: AMD Ryzen Threadripper 3990X (64 cores, 128 logical processors), 128 GB, RTX 4090. Ben.exe release build `306c1b86` (13 December, 11:20), strict.exe `1f405e1e`, Ben on the CPU only (`STRICT_GPU=0`), runs between 11:49 and 11:54. Other agents worked on the machine at the same time. Ben's times are the median of 3 runs (warm: 2 runs after the one that filled the cache), the 8B's of 2 runs after the first, Sonnet's of 3.

| Kata | Candidates (cold) | Ben cold | Ben warm cache | Ben from knowledge, cold check | Ben from knowledge, warm | Qwen3-8B (loaded) | Claude Sonnet 5.5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| RectanglePerimeter | 15,869 | 0.50 s | 0.07 s | 0.42 s | 0.04 s | 0.18 s | 0.71 s |
| LargestOfThree | 517,510 | 1.51 s | 0.68 s | 0.84 s | 0.04 s | 0.18 s | 0.61 s |
| CountEvens | 80,366 | 1.47 s | 0.16 s | 0.44 s | 0.05 s | 0.21 s | 0.60 s |
| DigitSum | 123 | 0.48 s | 0.07 s | 0.46 s | 0.08 s | 0.17 s | 0.82 s |
| IsGregorianLeapYear | 1,077,504 | 1.47 s, not found | 0.62 s, not found | 0.43 s | 0.04 s | 0.32 s | 0.68 s |
| Average | | 1.09 s | 0.32 s | 0.52 s | 0.05 s | 0.21 s | 0.68 s |

- Ben's cold search found 4 of 5. The leap year rule needs a condition deeper than the search reaches from 5 examples; it fit a wrong program to the examples, which the checks refused (`exhausted`). From knowledge it is the learned `IsLeapYear(year)`.
- Both models answered all 5 correctly (read by hand, not run). The 8B's first answer after the server started took 6.66 s, the start itself 2.74 s, so 9.4 s for a cold model.
- A cold `strict test` costs about 0.42 s a round here (cold minus warm). A model answer that Solver translates and checks would pay that too.
- Candidates per second of Ben's search, whole process included: 1,077,504 in 0.62 s (1.7 million per second) for the leap year, 517,510 in 0.68 s (0.76 million per second) for the largest of three. The small searches are dominated by the process start.

# Candidates per second over time

| What | Before | After | Source |
| --- | ---: | ---: | --- |
| Strict `FormulaBatch.Failures` (20,000 candidates, 8 rows) | 24,400 /s | 142,800 to 151,700 /s (10 December, pool loops for callees that handle numbers alone) | Strict benchmarks.md |
| the same, default pool of 128 threads | 137,000 to 201,000 /s | 345,000 to 415,000 /s (11 December, parked threads yield), CPU time 76-128 s to 19-22 s | Strict benchmarks.md |
| Ben train146 (146 training tasks, 16 at once) | 8 December: 50,564,833 candidates, 478.8 task seconds, 99 verified | 13 December: 21,335,127 candidates, 174.7 and 178.1 task seconds, 146 verified | Ben plan.md (5b32600), Ben obj/P146_ta4, tb4 |
| Solver candidate batch (177 bodies, 2,756 test lines, one strict run) | 12.25 s cold, 98 % of it parsing, type checking and compiling | 0.56 s with Strict's cached answers | Solver README, 8 December, strict B0C5442D |
| One `strict test` of a small Ben trial (8 files) | 334 ms | 255 ms (12 December) | Strict benchmarks.md |

Ben's task seconds include every `strict test`, so its candidates per task second (106,000 on 8 December, 120,000 on 13 December) mix search and verification. The bigger change is that the same tasks need 58 % fewer candidates and 63 % less time, with all 146 verified.

# What is not comparable

- The models read a description, Ben's plain search does not. `CountEvens` and `DigitSum` have no description, so the models guess from examples and names like Ben does.
- The models' answers are unchecked Python; Ben's are Strict programs that passed `strict test` on examples and checks. A wrong program counts as solved for a model in these timings.
- The 8B ran on the GPU, Ben on the CPU. Sonnet runs in a data center and its time includes the network from this machine.
- The katas are public kinds of problems. Models may have seen them many times; Ben has seen them as training tasks, and the knowledge column uses skills learned from exactly these tasks.
- The models' reply caches (Solver's `obj/Memory/Replies`, `obj/ClaudeCache`) answer a repeated prompt in milliseconds as well; that was not measured.
- Five katas say nothing about harder tasks. On Ben's 162 held-out tasks the plain search solved 92 (21 November); the ladder of 16 November reached 96 with programs from the local Qwen3.8-27B and 134 with Gemini 3.8 Flash as its last step.

# How to repeat it

From the Ben folder, one kata in each mode (any knowledge file that does not exist means no learned skills):

```sh
STRICT_GPU=0 STRICT_SERVER=0 ./Release/Windows/Ben.exe solve beginner training LargestOfThree obj/NoKnowledge.json Tasks/Tasks.json
STRICT_GPU=0 ./Release/Windows/Ben.exe solve beginner training LargestOfThree obj/NoKnowledge.json Tasks/Tasks.json
STRICT_GPU=0 ./Release/Windows/Ben.exe solve beginner training LargestOfThree Memory/Knowledge.json Tasks/Tasks.json
```

The five katas were timed with a small Strict program that runs Ben for each and reads `ProcessResult.Seconds`:

```strict
constant BenExe = "C:/code/GitHub/strict-lang/Ben/Release/Windows/Ben.exe"
constant separator = " | "
constant Katas = ("beginner RectanglePerimeter", "beginner LargestOfThree", "lists CountEvens", "lists DigitSum", "beginner IsGregorianLeapYear")
Run(arguments Texts) slow
	knowledge = arguments.Length > 0 then arguments(0) else "obj/Missing.json"
	label = arguments.Length > 1 then arguments(1) else "run"
	for Katas
		words = value.Split(" ")
		solve = "solve " + words(0) + " training " + words(1) + " " + knowledge + " Tasks/Tasks.json"
		result = Process.RunTool(BenExe, solve)
		matches = Text.Combine(Find(result.Output.Lines), " / ")
		logger.Log(label + separator + words(1) + separator + result.Seconds + " s" + separator + matches)
Find(lines Texts) Texts
	BlogTimes.Find(("x", "A verified, 3 candidates: a")) is ("A verified, 3 candidates: a")
	BlogTimes.Find(("x", "y")).Length is 0
	for lines
		if " candidates" is in value
			value
```

The model side is the same loop with `Time.Now` around one `Http.Fetch`: a POST of `{"prompts":[prompt],"round":1,"rung":"","failure":null,"instructions":""}` to `http://127.0.0.1:8091/attempt` (start the server with `../Ben/Release/Windows/Ben.exe ask`, it exits after 5 idle minutes), or to `https://api.anthropic.com/v1/messages` with Solver's request body and the key in `SOLVER_CLAUDE_KEY`. Each Sonnet call is written to Solver's spend ledger `obj/ClaudeSpend.txt`, so its daily cap counts it.
