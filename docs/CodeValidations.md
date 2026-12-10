---
id: CodeValidations
title: Code Validations
---

After parsing, Strict runs a set of validation rules over every type. In other languages these would be warnings or linter hints. In Strict they are errors: the code isn't accepted until every issue is fixed. This keeps all code clean and makes sure every feature is used in exactly one way.

Run all validations on a package folder:

```sh
strict check Examples
```

Every issue is printed as `<File>.strict:line <N>: <Rule>: <detail>`. `strict check` then runs the unit tests of the files it checked. Mutation testing stays off for that step, as it does for `strict build`. The exit code is the number of issues.

The validators are written in Strict, in the [`Validators`](https://github.com/strict-lang/Strict/tree/master/Validators) package. [`ValidateCheck`](https://github.com/strict-lang/Strict/blob/master/Validators/ValidateCheck.strict) runs [`TypeValidator`](https://github.com/strict-lang/Strict/blob/master/Validators/TypeValidator.strict), [`Limits`](https://github.com/strict-lang/Strict/blob/master/Validators/Limits.strict), [`Names`](https://github.com/strict-lang/Strict/blob/master/Validators/Names.strict), [`DroppedResults`](https://github.com/strict-lang/Strict/blob/master/Validators/DroppedResults.strict), [`LoopBodies`](https://github.com/strict-lang/Strict/blob/master/Validators/LoopBodies.strict) and [`MagicNumbers`](https://github.com/strict-lang/Strict/blob/master/Validators/MagicNumbers.strict) on each file. The [VS Code extension](GettingStarted.md#visual-studio-code) shows the issues in the editor.

# Type rules

| Rule | Meaning |
|------|---------|
| `UnusedMemberMustBeRemoved` | A private (lowercase) member is never used in any method of the type. Remove it. |
| `UseConstantHere` | A `has` member is computed from constants only, like `has number = 17 + 4`. Make it a `constant`. |

# Method rules

These come from [`UsageRules`](https://github.com/strict-lang/Strict/blob/master/Validators/UsageRules.strict) and are checked for every method:

| Rule | Meaning |
|------|---------|
| `UnusedMethodVariableMustBeRemoved` | A `constant`, let (a plain assignment such as `total = input + 5`) or `mutable` variable is declared but never used. |
| `UnusedMethodParameterMustBeRemoved` | A parameter is never used in the method. |
| `VariableDeclaredAsMutableButValueNeverChanged` | A `mutable` variable is never reassigned or changed, so it should be a plain assignment or `constant`. |
| `ParameterMustNotBeMutableReturnTheChangedValue` | A parameter is `mutable`. Parameters never change: change a mutable copy and return it. |
| `VariableHidesMemberUseDifferentName` | A variable has the same name as a member. |
| `ParameterHidesMemberUseDifferentName` | A parameter has the same name as a member, or is named `value`, or `index` or `outer` in a method with a loop. A method has one name space, so `strict test` and `strict build` refuse it as well as `strict check`. A `from` parameter may use the member's name: `has numbers` with `from(numbers Numbers)`. |
| `IsTrueIsNotNeeded` | A test line ends in `is true` although its value already is a `Boolean` call, like `Parity(2).IsEven is true`. Write `Parity(2).IsEven`. Checked by [`TestChecks`](https://github.com/strict-lang/Strict/blob/master/Validators/TestChecks.strict). |

# Name rules

These come from [`Names`](https://github.com/strict-lang/Strict/blob/master/Validators/Names.strict), see [Naming](Naming.md):

| Rule | Meaning |
|------|---------|
| `CannotUseKeywordsAsName` | A member, variable or parameter is named like a keyword, for example `has from Text` or `mutable if = 1`. |
| `ListPrefixIsNotAllowedUseImplementationTypeNameInPlural` | A member or method is named `List…` or `list…`. Use the plural of the element type instead, like `numbers`. |
| `ConstantNameMustNotBeATypeOrMethodName` | A constant has the name of a type or of a method of its type, like `constant Number = 3`. |
| `MethodNameMustFitItsResult` | A method called with arguments, whose result is not `Boolean` and not its own type, is named with its verb: `Parsed` is `Parse`, `Hosted` (it returns nothing) is `Host`. A name that already starts with the verb passes, such as `ReadModified` and `Embed`. A method with no arguments is left as it is. Checked by [`ResultNames`](https://github.com/strict-lang/Strict/blob/master/Validators/ResultNames.strict). |
| `TypeNamesMustBeUnique` | Two files that are not programs share a type name anywhere in the project (`B/F.strict has the type name of A/F.strict`), or a file that is not a program has the name of a base type. A program is a file whose text has a `Run` method. Checked by [`TypeNames`](https://github.com/strict-lang/Strict/blob/master/Validators/TypeNames.strict). |

# Numbers, loops and results

Many of these rules came out of [mutation testing](Tests.md#mutation-testing): when the same kind of surviving mutant showed up in many places, it became a rule that rejects the pattern everywhere instead of fixing it once.

| Rule | Meaning |
|------|---------|
| `NumberMustBeNamedConstant` | A magic number in a method body, like `if number is in Range(97, 123)`. Name it with a `constant` (`constant LowercaseA = 97`). Single digits, `10`, `0.5` and powers of ten like `100` or `0.01` are fine, test lines and `constant` lines are not checked. Checked by [`MagicNumbers`](https://github.com/strict-lang/Strict/blob/master/Validators/MagicNumbers.strict). |
| `LoopInvariantMustBeOutsideLoop` | In a method under 10 lines, a multiplication, division, remainder, power or longer computation inside a loop uses only values that don't change in the loop. Compute it once with an assignment before the loop, such as `scale = width / steps`. |
| `LoopGuardMustBeOutsideLoop` | An inner loop branches on a condition that doesn't change in it, with a constant or `return` branch. Check it once before the loop. |
| `LoopEdgeMustBeOutsideLoop` | An inner loop branches on its first (`index is 0`) or last iteration. Handle that iteration outside the loop. |
| `NestedLoopsMustNameIterators` | A loop whose only line is another loop must name both iterators, so `value` and `index` are never ambiguous. |
| `DroppedResultMustBeUsed` | A line only calls a method whose body is one plain expression without calls, so its result is thrown away for nothing. |
| `ZeroMinusMustBeNegation` | `0 - x` is written as `-x`. |
| `MethodWithBranchMustHaveTestOrBeIO` | A method whose body has `if`, `for` or `then` has a test line, unless it is `Run`, ends with `slow` or `native`, is a hosted method, or reaches a `native` method. The message asks to write a test line for each branch. Checked by [`TestChecks`](https://github.com/strict-lang/Strict/blob/master/Validators/TestChecks.strict). |
| `AccumulatingLoopMustBeForExpression` | A `mutable` list created empty, then filled by adding one element per step of a following `for`, then returned, is written as a `for` expression. A filter, a joined list, a list that starts with elements, or a sum that reads the list inside the loop is left alone. Checked by [`AccumulatedLoops`](https://github.com/strict-lang/Strict/blob/master/Validators/AccumulatedLoops.strict). |
| `BooleanMustNotBeNumber` | An `Is`, `Has`, `Can` or `Should` method (the letter after that word is uppercase, so `IsOn`, not `Issued`) returns a `Boolean`, not a `Number`. That includes a body of `condition then 1 else 0`. Checked by [`StatusCodes`](https://github.com/strict-lang/Strict/blob/master/Validators/StatusCodes.strict). |
| `SameCallTwiceMustBeLet` | The same read of `Exists`, `ReadLines`, `ReadText`, `ReadBytes`, `Length`, `Modified`, `IsLocked`, `Files`, `Directories`, `Find` or `Variable` on `File`, `Directory`, `Process`, `Socket` or `Http` appears twice in one method. Keep the first in a let. A write, or another `slow` call, in between clears the earlier read. Checked by [`RepeatedCalls`](https://github.com/strict-lang/Strict/blob/master/Validators/RepeatedCalls.strict). |
| `BracketsMustBeNecessary` | Grouping brackets are not needed: around `not`, around a comparison already inside `and`, `or`, `xor`, `then` or `else`, or as an outer pair when the group already has brackets. One token in brackets is a one-element list and stays. An expression in brackets before a call, such as `(a.Last).Sum`, is reported as that one-element list. Checked by [`Brackets`](https://github.com/strict-lang/Strict/blob/master/Validators/Brackets.strict). |
| `PackageDependenciesMustNotCycle` | Folders use each other in a cycle. Every edge of the cycle is an issue and the check fails. |

The loop rules are checked by [`LoopBodies`](https://github.com/strict-lang/Strict/blob/master/Validators/LoopBodies.strict) and [`LoopBody`](https://github.com/strict-lang/Strict/blob/master/Validators/LoopBody.strict). Calls and members of types or numbers (like `Process.Elapsed` or `1.Random`) count as changing. The compiler moves invariant arithmetic out of loops and peels first and last iterations by itself too, but the rules keep the source honest: a loop body only contains what really changes per iteration.

# Limits and formatting

These come from [`Limits`](https://github.com/strict-lang/Strict/blob/master/Validators/Limits.strict) and [`MethodBudgets`](https://github.com/strict-lang/Strict/blob/master/Validators/MethodBudgets.strict), see [Coding Style](CodingStyle.md#limits):

| Rule | Meaning |
|------|---------|
| `CharacterCountMustBeWithinLimit` | An indented line is longer than 120 characters. A line that starts with `constant` is longer than 240. |
| `TestLinesMustNotExceedTen` | A method has more than 10 leading test lines. |
| `LetLinesMustNotExceedTen` | A method has more than 10 top-level plain assignments or `constant` lines. |
| `ProductionLinesMustNotExceedTen` | A method has more than 10 other lines: `mutable`, `if`, `for`, `return`, nested lines and the result. `Frame.Finish` may have 12 of those lines. |
| `NestingMoreThanFiveLevelsIsNotAllowed` | Code is indented more than 5 levels deep. |
| `ExtraWhitespacesFoundAtBeginningOfLine` | A line is indented with spaces instead of tabs. |
| `MethodCountMustNotExceedLimit` | A type that is not a base type has more than 18 methods. |
| `MemberCountShouldNotExceedLimit` | A type has more than 15 `has` members. |
| `ConstantCountShouldNotExceedLimit` | A type has more than 40 constants. |

A file in a `Generated` folder gets 10 times the character, method-line and count limits. A file in a `Content` folder gets twice as much. Nesting depth and the spaces check are not scaled.

# Rules applied while compiling

Some rules are also applied while compiling a type, so `strict test` and `strict build` report them too (`check` reports the name and type rules as well):

* Every method needs at least one test, see [Tests](Tests.md).
* Every name must be known: a member, parameter, variable, `value`, `index`, `outer`, or a type of this package, the base types or a referenced package. [`Expressions/FileCheck`](https://github.com/strict-lang/Strict/blob/master/Expressions/FileCheck.strict) and [`Expressions/ResolveCheck`](https://github.com/strict-lang/Strict/blob/master/Expressions/ResolveCheck.strict) report names that can't be resolved.
* Types must fit: assigning, comparing or passing incompatible types is an error.
* A call with fewer arguments than the method requires is `ArgumentMissing` (`Count.Grow got 1 of 2`). A call with more is `TooManyArguments` (`Count.Models got 3 of 2`), including a method whose name is plural. A method whose only parameter type is a list, `Generic` or `Generics` still takes the elements it is given, so this count is not applied there.
* A list or a text indexed with a value other than a `Number`, a `Byte` or a `Range`, or indexed with more than one argument, is `IndexMustBeNumber` (`others(name) indexes Numbers with a Text`, `others(name, 1) indexes Numbers with 2 arguments`).
* A record returned where `Number`, `Text` or `Boolean` was declared, when that record has no member of the declared type, is `ReturnTypeMismatch` (`a F is returned for Number`). A list spelled as the plural of the declared type stays allowed, and so does a wrapper that has the member, such as a `Count` returned for `Number`. One element returned where a list is declared is the same rule.
* A known type that has methods is treated as a trait: the argument must be that type or have it as a member. A member default that does not is `DefaultTypeMismatch` (`c Checker got a Plain, which has no Checker`).
* Constants are folded, and [`Validators/ConstantCollapser`](https://github.com/strict-lang/Strict/blob/master/Validators/ConstantCollapser.strict) reduces constant subexpressions like `"5" to Number` to their value.

# Mutation testing

Validation rules check how code looks, [mutation testing](Tests.md#mutation-testing) checks whether it matters. After the tests of a file pass, `strict test` changes each method in small ways (a comparison always true, `+` swapped with `-`, a call dropped, ...) and runs the tests again. A change that no test notices is usually a `MutationSurvived` error. A mutant listed in the folder's `EquivalentMutants.txt`, with the reason the result is the same, does not fail the run. A listed line that matches no survivor of a file run is `MutationEquivalentNotFound`. A mutant that times out, or that the VM stops, fails nothing.

# Feedback while editing

[VS Code](VSCode.md) shows diagnostics on the affected source line, with quick fixes for formatting, unused values and naming issues. Checks also catch an incompatible return value or constructor argument (`ReturnTypeMismatch`, including one element returned where a list is declared, and a record returned for `Number`, `Text` or `Boolean` when it has no member of that type), an ambiguous name that is both a method and a type (`AmbiguousName`: write `outer.Size.Width` for the type or `value.Size.Width` for the method), a constant read through an instance instead of its type name (`ConstantNeedsTypeName`), a missing constant (`ConstantNotFound`), a dropped value and a method whose tested behavior already exists in a used type. `MethodAlreadyExists` points you toward the existing implementation.

Use **Alt+Enter** for a fix, **Fix All** for routine changes and F12 to read the existing method's tests. Line-value feedback lets you check the behavior after a change, alongside the static rules.
