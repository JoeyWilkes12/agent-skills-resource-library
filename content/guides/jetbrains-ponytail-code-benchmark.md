---
publisher: JetBrains
source: https://blog.jetbrains.com/ai/2026/07/ponytail-skill-claude-tested/
last_verified: 2026-12-22
---

# Ponytail saves most when an agent would over-build

*JetBrains measured 15% less code and a 10% lower bill across 80 paired tasks. A December rerun of a newer version saved far more on open-ended requests and cut no cost on small, precise ones.*

Ask a coding agent for a date picker and it may install a library and write a wrapper around it. [Ponytail](https://github.com/DietrichGebert/ponytail) is a skill that pushes the agent toward `<input type="date">`. It makes the agent look for something that already exists before writing anything new.

JetBrains [tested it on 80 tasks](https://blog.jetbrains.com/ai/2026/07/ponytail-skill-claude-tested/), each run with and without the skill. The typical task cost **10.3% less**, and it was the first tool in the JetBrains series to show a statistically solid saving. Code fell by 15.4% against an advertised 54%. No quality difference was found, though the test could only have caught a large one.

It's worth a trial if your agents tend to add wrappers, packages and options nobody asked for. If most of your work is small fixes in a tidy codebase, expect little.

## The questions it asks before writing code

Ponytail's instructions are a ladder. The agent works out the problem first, then stops at the earliest step that solves it.

```diagram
{
  "kind": "decision",
  "title": "The ladder in Ponytail 4.8.4, the version JetBrains tested",
  "questions": [
    { "question": "Is the feature needed?", "exit": { "when": "No", "outcome": "Skip it" } },
    { "question": "Can code you already have do the job?", "exit": { "when": "Yes", "outcome": "Reuse it" } },
    { "question": "Is there a standard library function for it?", "exit": { "when": "Yes", "outcome": "Call the library" } },
    { "question": "Is it built into the browser or platform?", "exit": { "when": "Yes", "outcome": "Use the native feature" } },
    { "question": "Can a package you already installed do it?", "exit": { "when": "Yes", "outcome": "Use that package" } },
    { "question": "Can you write it in one line?", "exit": { "when": "Yes", "outcome": "Write the line" } }
  ],
  "otherwise": { "outcome": "Write the minimum that works", "tone": "ready" },
  "caption": "The rules tell the agent never to cut validation, error handling, security or accessibility to save lines. That is an instruction to the model, and JetBrains didn't test whether it holds.",
  "source": { "label": "Ponytail 4.8.4 instructions", "href": "https://github.com/DietrichGebert/ponytail/blob/v4.8.4/skills/ponytail/SKILL.md" }
}
```

## Install the plugin, because the file alone did nothing

JetBrains first tried the simplest setup: put the skill in place and let Claude Code decide when to use it. Across ten sessions the agent used it **zero times**, even though the skill's description asks to be used on any coding task.

The plugin gets around this with a hook, a small program that inserts the rules at the start of every session. For the paid runs JetBrains inserted the same rules itself, in a close copy of what the plugin does, and checked the transcripts to confirm they arrived. If a teammate copied `SKILL.md` into a folder and saw no change, this is the likely reason.

Hooks run on your machine without asking each time. Ponytail's [hook configuration](https://github.com/DietrichGebert/ponytail/blob/main/hooks/claude-codex-hooks.json) starts one with each session, each prompt and each subagent. This library hasn't done a security review of the plugin, so go through the [pre-install checklist](/guides/so-you-found-a-skill-checklist) before you add it to a shared setup.

## What the 80 pairs showed

The test used Ponytail 4.8.4, Claude Code 2.1.201 and Claude Sonnet 5 at medium reasoning effort, run with Harbor 0.18 on tasks from [SkillsBench](https://github.com/benchflow-ai/skillsbench). These are the changes on a typical task.

| Measure | Advertised | JetBrains measured | How firm the result is |
| --- | --- | --- | --- |
| Cost | 20% less | 10.3% less | Firm (p = 0.004). Cheaper on 46 tasks, dearer on 34 |
| Text the model wrote | No separate claim | 13.8% less | Firm (p = 0.001) |
| Lines of code written | 54% less | 15.4% less | Suggestive (p = 0.088). In total, 10,205 lines became 8,756 |
| Time to finish | 27% less | 10.6% less | Weak (p = 0.040). It wouldn't survive a correction for testing seven measures |
| All tokens, read and written | 22% less | 7.5% less | Within noise (p = 0.12) |

The advertised figures come from a different kind of test. They're averages over 12 feature requests on one web app, run with Claude Haiku 4.5, and [the project's write-up](https://github.com/DietrichGebert/ponytail/blob/v4.8.4/benchmarks/results/2026-06-18-agentic.md) says that tasks which were already minimal lower the average. SkillsBench is mostly data, analysis and repair work, with few chances to over-build a user interface.

Even the cost result has a wide spread. JetBrains is comfortable saying that Ponytail was roughly 10% cheaper on this set of tasks, and won't promise 10% to anyone else.

## Larger builds lost more code

JetBrains sorted the 80 tasks by how much code the agent wrote on its own, then looked at what Ponytail changed in each group.

```diagram
{
  "kind": "bars",
  "title": "Ponytail removed more code from larger jobs",
  "measure": "Reduction in lines written on the typical task, grouped by how much the agent wrote without Ponytail",
  "bars": [
    { "label": "Almost no code (26 tasks)", "value": 0, "display": "0%", "tone": "neutral" },
    { "label": "20–99 lines (21 tasks)", "value": 11.9, "display": "11.9%", "tone": "neutral" },
    { "label": "100–299 lines (24 tasks)", "value": 20.9, "display": "20.9%", "tone": "neutral" },
    { "label": "300 lines or more (9 tasks)", "value": 31.2, "display": "31.2%", "tone": "accent" }
  ],
  "caption": "Read this as a strong hint. JetBrains chose the groups after seeing the data, the group with the biggest builds has only nine tasks, and sorting by the untreated result can exaggerate a slope like this one.",
  "source": { "label": "JetBrains, finding 3", "href": "https://blog.jetbrains.com/ai/2026/07/ponytail-skill-claude-tested/" }
}
```

The group that wrote almost no code hides a counting problem that could catch you too. Its total rose from 104 lines to 910, because on seven tasks Ponytail saved a script to a file while the plain agent piped similar code straight into Python, which the counter ignored. JetBrains estimates that the effect on the overall result is under 2%.

## A second test in December agreed on where it helps

Ponytail was rebuilt as [version 5](https://github.com/DietrichGebert/ponytail/releases/tag/v5.0.0) on October 8, 2026, and its README now claims 53% less code and 26% lower cost. Upstash, which sells the cloud sandboxes it used, [reran that benchmark](https://upstash.com/blog/ponytail-claude-code-benchmark) in December with version 5.4.0 and Claude Opus 5.5. It added nine tasks of its own and ran 480 sessions.

| Kind of task | Lines of code | Cost |
| --- | --- | --- |
| 18 small tasks with a precise specification | 32% less | No change |
| 9 larger tasks written by Upstash | 34% less | 15% less |
| 21 open requests, such as "add a date picker" | 69% less | 50% less |

Upstash explains the flat cost on small tasks this way: Ponytail adds its rules to every request, and that extra input cancels what the shorter output saves. Open requests gave the agent room to build too much, and that's where the savings came from. The model, version and tasks all differ from the JetBrains test, so don't compare the percentages directly. The pattern is what the two have in common.

## What neither test can tell you

- **Small losses in quality.** JetBrains scored 65 tasks the same, 6 better and 9 worse with Ponytail. It estimates that detecting a five-point drop in the pass rate would take several hundred pairs.
- **Security and accessibility.** SkillsBench checks whether a task was completed. JetBrains says plainly that it can't confirm Ponytail's claim to keep safety checks intact.
- **Skipped verification.** In Upstash's five date-picker runs with the skill, the typical result was ten lines long, and the agent said each time that it hadn't type-checked it. All five runs without the skill reported a passing build. Upstash didn't measure this on other tasks.
- **Whether you'd have wanted the bigger version.** A native date field and a styled calendar are different products. If the design matters, say so in the request.

Don't count on the agent to flag its shortcuts in the code, either. The tested version asked it to leave a comment for each one, and JetBrains found one such comment in 80 runs.

## Try it where your agents over-build

1. Pick recent work where reviewers asked for code to be removed, and add a few small fixes for comparison.
2. Pin the Ponytail, agent and model versions and the reasoning effort. Search the transcripts to confirm the rules reached the runs with the skill and stayed out of the others. The project once found [its own hook running](https://github.com/DietrichGebert/ponytail/blob/v4.8.4/benchmarks/results/2026-06-18-agentic.md) in the runs meant to be without it.
3. Run each task at least three times. When JetBrains ran ten tasks once each, Ponytail looked 9.6% more expensive. With three runs each, the same ten tasks came out 11.8% cheaper.
4. Compare billed cost and the size of the final diff. Counting every line written also counts lines the agent later replaced.
5. Put both versions through the same security, accessibility, regression, observability and maintainability checks, and make sure the build and type checks ran.
6. Have a reviewer confirm that no required safeguard was removed as a shortcut.

Keep it if the smaller version passes everything the larger one did and costs less on your work.

## Sources and related guides

- [JetBrains: the Ponytail benchmark](https://blog.jetbrains.com/ai/2026/07/ponytail-skill-claude-tested/), with statistics and method notes
- [Upstash: the December rerun](https://upstash.com/blog/ponytail-claude-code-benchmark), including where runs failed
- [Ponytail 5 benchmark](https://github.com/DietrichGebert/ponytail/blob/main/benchmarks/results/2026-10-07-agentic.md), the project's own results and limits
- [Caveman benchmark guide](/guides/jetbrains-caveman-token-benchmark), on shortening what the agent says
- [rtk benchmark guide](/guides/jetbrains-rtk-token-benchmark), on shortening command output
- [When to skip skills](/guides/when-not-to-use-a-skill), if a rule in your project instructions would do
