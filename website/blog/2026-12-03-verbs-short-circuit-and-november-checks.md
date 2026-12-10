---
title: "Verbs, Short-Circuit and/or, and the Checks Since 13 November"
author: Benjamin Nitschke
---

The posts of [3 November](/blog/2026/11/03/strictcomfy-moss-and-h3-from-the-gpu-to-the-browser), [5 November](/blog/2026/11/05/mutation-testing-for-every-test) and [13 November](/blog/2026/11/13/faster-qwen-mtp-and-a-week-of-correctness) covered image and video generation, mutation testing, and a week of speed and correctness. This one is the language since 13 November: method names, what `and` and `or` do, and checks that refuse a wrong value instead of running it.

<!--truncate-->

## A method called with arguments is a verb

`strict check` runs `MethodNameMustFitItsResult`. A method that takes arguments, and whose result is not `Boolean` and not its own type, is named with its verb. `Parsed` became `Parse`, `Loaded` became `Load`, `Rounded` became `Round`, `Decoded` became `Decode` and `Quoted` became `Quote`. A name that already starts with the verb stays, so `ReadModified` and `Embed` pass. The renames landed in two steps, with the new name hosted next to the old one until every caller had moved.

`TestMustCallItsOwnMethod` is gone. A test line that also covers a helper is deliberate. Extra tests can sit on a neighbour when a method would otherwise go past ten test lines.

## and/or stops, and a few values mean what they say

`and` and `or` on Booleans short-circuit, on the VM, in native code and in a GPU kernel. The right side runs only when the left side does not decide the result. The Boolean tests use a right side that would fail with `IndexOutOfRange`, and that side is not reached when the left side already answers.

An Error check on the right stays on the right. `Exists(folder) or Create(folder) is not Error` used to create the folder first. `IsDigit(text(0)) and text to Number is not Error` used to give `false` for an empty text, because the conversion ran before `text(0)`. Both run in source order now. Only a check of a name the left side uses is moved forward.

Lists compare with `<` element by element. The first differing element decides, and a shorter prefix is smaller. `((1, 2), (0, 5), (0, 4, 1)).Sorted` is `((0, 4, 1), (0, 5), (1, 2))` on the VM and natively.

Operator arguments are type checked like a call. `2 - "a"` used to give `2`, and `"a" - 2` used to give `-2`. `2 - "a"` is `ArgumentTypeMismatch`, and `"a" - 2` is `MethodNotFound` (`Text` has `+` and `<`). `+` with `Text` on either side still joins text. `Mutable` takes one value, so `Mutable(1, 2)` is `TooManyArguments` where it used to return `1`.

A copy that sets one member keeps the copied value's type arguments. `Holder(Holder(1, Loud), steps = 3)` was typed `Holder(Unknown)`. It is typed as the full constructor now.

`is` on the VM no longer depends on when an instance was built. A constant that holds an instance compares equal to an equal instance built while that constant was still being computed. Native code already did this.

A constant of a member's type does not hide that type. With `has holder Holder` and `constant Wave` on `Holder`, `Wave.Rise` is the type, not `holder.Wave`.

A trait can have constants, read on the type name, as in `Gate.Tolerance`. The checks that an implementer has every trait method no longer count those constants as methods. A type used as a trait without `has Trait` is refused. It used to pass `strict check`, and every call then failed with `TraitHasNoImplementation`.

A parameter named like a member is refused by `strict test` and `strict build`, not only by `strict check`. That parameter used to read the member, so `Twice(number Number)` returned the member times two. A `from` parameter may use the member's name, because that is the value the member is set from: `has numbers with from(numbers Numbers)`. `value` stays refused, and `index` and `outer` stay refused in a method that has a loop.

A member's 32 bit constraint is read from its own `with`, not from inside a quoted text.

Brackets around a group that already has brackets are `BracketsMustBeNecessary`. One token in brackets is a one-element list and stays allowed. The hint still fires for an expression in brackets before a call, such as `((5, 6, 7).Slice(0, 2)).Sum`.

## Checks added since 13 November

These are errors, in the same way as the rules on [Code Validations](/docs/CodeValidations). Several of them used to pass `strict check` and fail later, or return a value other than the one written.

- `MethodWithBranchMustHaveTestOrBeIO`: a method whose body has `if`, `for` or `then` needs a test line, unless it is `Run`, its header ends with `slow` or `native`, it is hosted, or it is or calls through to a `slow` or `native` method of `File`, `Directory`, `Process`, `Socket` or `Http`, or a method with no body.
- `AccumulatingLoopMustBeForExpression`: a `mutable` list created empty with `List(`, then filled by adding one element per step of the following `for`, then returned, is a `for` expression.
- `BooleanMustNotBeNumber`: an `Is`, `Has`, `Can` or `Should` method with no body returns a `Boolean`, not a `Number`.
- `IndexMustBeNumber`: a list or a text is indexed with a `Number`, a `Byte` or a `Range`. More than one argument is the same issue, so `Link.Lean("a", 1)` is reported here. A call with too many arguments to a method whose name is plural is checked as well, unless its only parameter type is a list, `Generic` or `Generics`, a parameter type is unknown, or the call has no `.` and the type has a `Generic` member. Those calls used to skip the count and fail later with `Unsupported native call`.
- `TypeNamesMustBeUnique` also covers a type file with the same name as a base type. Builds key types by their plain name, so a second `Library` was lost, or crashed when named with its folder. Program files keep the exception they already have when two files share a name.
- `SameCallTwiceMustBeLet` flags a repeated `Exists`, `ReadLines`, `ReadText`, `ReadBytes`, `Length`, `Modified`, `IsLocked`, `Files`, `Directories`, `Find` or `Variable` on `File`, `Directory`, `Process`, `Socket` or `Http` in one method. A write, or another `slow` call, in between clears the earlier read, because that file or process may have changed. The rule used to flag every repeated call.
- A bare method name without the arguments it requires is `ArgumentMissing`.
- A record returned where `Number`, `Text` or `Boolean` was declared, when the record has no member of that type, is `ReturnTypeMismatch` on the return line. A wrapper that has the member, such as `Degrees` with `has number`, stays allowed. Before the check, the native result of that return was the pointer bits, `1.06e-311`, and adding `1` gave `1`.
- A cycle between folders is a check issue.
- `strict check` of one file runs that file's unit tests. Mutation testing stays off for that step, as it does for `strict build`.

`File.Append` adds text at the end of a file, in that file's line endings, and creates the file and its folders when they are missing. The VM and native code do this without reading the file back.

A parameter default is no longer cut at the first comma or `)` that sits inside its own brackets, so a default that is a list of texts is emitted. A default that names an earlier parameter is filled with the argument the caller passed for that parameter.

`Logger.Capture(true)` inside a capture that is already running keeps the outer capture. The inner take returns only its own part, and only the outermost capture restores the output.

`strict` with no arguments prints its usage. `strict build` and `strict run` with no file use the folder: build builds every file with `Run`, and run starts the main file or the one program. Several programs are listed. A folder with nothing to build says `NothingToBuild` and exits 1.

A native module no longer depends on the order its types arrive in. `strict build` of the compiler tests a second stage before it replaces `strict.exe`, and installs that compiler only when the new one emits its own module again.

## Equivalent mutants, and result reuse turned off

Mutation testing still runs as described on [5 November](/blog/2026/11/05/mutation-testing-for-every-test). A mutant that no test can tell from the code is written in `EquivalentMutants.txt` with its reason, and that line does not fail the run. A listed line that matches no survivor of a file run is `MutationEquivalentNotFound`. Eight of the nine equivalents left on 30 November are listed that way.

Result reuse, added on 28 November, gave wrong native results: a method that uses `Random` kept returning its first result. It has been off since 2 December, with stricter tests that refuse any call which can change between two calls.
