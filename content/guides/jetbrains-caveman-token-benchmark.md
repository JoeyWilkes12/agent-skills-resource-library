---
publisher: JetBrains
source: https://blog.jetbrains.com/ai/2026/07/speak-to-ai-agents-like-cavemen-tosave-tokens/
last_verified: 2026-12-22
---

# Caveman trims 8.5% of a coding agent's output

*The skill advertised 65%. JetBrains forced it on for 82 paired tasks and found that most of what an agent writes is material Caveman is built to leave alone.*

[Caveman](https://github.com/JuliusBrussee/caveman) is a skill that makes a coding agent talk in clipped fragments. The answer comes first, the pleasantries go, and code, commands and error messages stay exactly as they were. JetBrains ran [a paired benchmark](https://blog.jetbrains.com/ai/2026/07/speak-to-ai-agents-like-cavemen-tosave-tokens/) to see how much that saves on multi-step coding work, and whether it makes the work worse.

With the skill switched on for every reply, the agent wrote **8.5% fewer output tokens**. Task scores showed no measurable drop. The cost saving was about 10% at best, and a single expensive task was enough to reverse it.

Use Caveman if you prefer reading short messages. Leave it out of your cost forecast.

## Most of the output was never up for cutting

The 65% claim describes chat-style answers, where nearly everything the model writes is prose. An agent working in a repository mostly writes code, diffs and tool calls. Caveman preserves those on purpose, which leaves only the narration around them.

```diagram
{
  "kind": "compare",
  "title": "What Caveman changes in an agent session",
  "columns": [
    {
      "label": "Shortened",
      "note": "A small part of the output",
      "tone": "ready",
      "items": [
        "Commentary between tool calls",
        "Greetings, hedging and recaps",
        "Explanations in the final reply"
      ]
    },
    {
      "label": "Kept word for word",
      "note": "The part that dominates",
      "tone": "neutral",
      "items": [
        "Code and diffs",
        "Commands and tool calls",
        "Exact error messages"
      ]
    }
  ],
  "caption": "The lists follow the skill's own rules. JetBrains checked the transcripts and saw the same split: the prose was unmistakably Caveman, and the code looked normal.",
  "source": { "label": "JetBrains, findings 1 and 2", "href": "https://blog.jetbrains.com/ai/2026/07/speak-to-ai-agents-like-cavemen-tosave-tokens/" }
}
```

Even 8.5% is a best case. The version JetBrains tested waited for a phrase such as "caveman mode" before it did anything, so the testers added an instruction that turned it on for every task. In ordinary use, any session where the skill doesn't start saves nothing.

## The first result shrank when it was repeated

The setup was Claude Code 2.1.200 with Claude Sonnet 5 at low reasoning effort. Each [SkillsBench](https://www.skillsbench.ai/) task ran with and without Caveman under the same settings, for about 240 billed runs and $106 in total.

```diagram
{
  "kind": "bars",
  "title": "Ten tasks run once suggested more than triple the saving",
  "measure": "Reduction in output tokens, advertised and measured with Caveman forced on",
  "bars": [
    { "label": "Advertised, for chat answers", "value": 65, "display": "65%", "tone": "neutral" },
    { "label": "10 tasks, one run each", "value": 29.5, "display": "29.5%", "tone": "review" },
    { "label": "Same 10 tasks, three runs each", "value": 6.7, "display": "6.7%", "tone": "neutral" },
    { "label": "Full set, one run each", "value": 8.5, "display": "8.5%", "tone": "accent" }
  ],
  "caption": "The full set is the headline result: about 592,000 output tokens fell to about 542,000 across 82 clean pairs. JetBrains treats the 29.5% as small-sample noise.",
  "source": { "label": "JetBrains, finding 1", "href": "https://blog.jetbrains.com/ai/2026/07/speak-to-ai-agents-like-cavemen-tosave-tokens/" }
}
```

A team that stopped after the first ten tasks would have reported a 30% saving in good faith. Keep that in mind when someone shows you a quick internal trial of any agent tool.

## One task reversed the cost result

Added up, the full run was 11.6% *more* expensive with Caveman. JetBrains traced the whole gap to one dependency-audit task that grew past 200,000 tokens of context, where a higher price applies. It cost $8.29 with Caveman and $0.33 without.

```diagram
{
  "kind": "bars",
  "title": "Removing one task changes which side is cheaper",
  "measure": "Total cost of the full run, in US dollars",
  "bars": [
    { "label": "Every task, no skill", "value": 36.39, "display": "$36.39", "tone": "neutral" },
    { "label": "Every task, Caveman", "value": 40.60, "display": "$40.60", "tone": "stop" },
    { "label": "Without that task, no skill", "value": 36.06, "display": "$36.06", "tone": "neutral" },
    { "label": "Without that task, Caveman", "value": 32.31, "display": "$32.31", "tone": "ready" }
  ],
  "caption": "The first two totals are JetBrains' figures. The last two are this library's subtraction of the one task from each side, which leaves Caveman 10.4% cheaper. That agrees with the saving of roughly 10% that JetBrains reports.",
  "source": { "label": "JetBrains, finding 3", "href": "https://blog.jetbrains.com/ai/2026/07/speak-to-ai-agents-like-cavemen-tosave-tokens/" }
}
```

In an earlier run the same task billed $3.25 on the side without Caveman, so the skill probably isn't the cause. Your bill includes tasks like that one, though. JetBrains later called the 10% figure [a fragile number](https://blog.jetbrains.com/ai/2026/07/ponytail-skill-claude-tested/) because it depends on leaving one task out.

## No drop in scores that this test could detect

Of the 82 pairs, 64 scored the same, 8 scored higher with Caveman and 10 scored lower (p = 0.82). The average was 0.326 without the skill and 0.311 with it, on a scale from 0 to 1.

That is a failure to find harm, which is weaker than proof that quality is unchanged. The scores come from each task's own completion tests. They say nothing about whether the code was secure, accessible, compliant or easy to maintain, so keep your existing checks for those.

## When it's worth turning on

| Your situation | What the evidence suggests |
| --- | --- |
| Agent commentary is long and you'd rather skim it | Turn Caveman on. This is the benefit the test supports. |
| You want fewer output tokens | Try the instruction "Answer concisely." first. In [Caveman's own small test](https://github.com/JuliusBrussee/caveman/blob/main/docs/HONEST-NUMBERS.md) of ten questions, the skill wrote only 3% less than that at the median, using an older version of its rules. |
| You mostly ask short questions | Compare total cost. [LemonCrow](https://github.com/JuliusBrussee/caveman/issues/727), a competing tool, measured 44.1% less output and 0.06% higher cost over 300 runs per side. It puts that down to the input the skill's rules add. This is a community report. |
| You pay per request | Expect no saving. The project says a shorter answer still counts as one request on plans such as GitHub Copilot's. |
| You're thinking of writing your own prompts this way | Don't. [Adobe Research](https://arxiv.org/abs/2606.24083) found that compressing prompts raised cost and hurt accuracy, while compressing replies lowered cost on most models. Its tests were math, reading and multiple-choice questions. |

## Caveman has changed since the test

JetBrains published in July 2026 and doesn't name the Caveman version it used. The project says it rewrote the skill's rules in version 3, after that test, and [version 5.1.0](https://github.com/JuliusBrussee/caveman/releases/tag/v5.1.0) came out on November 30, 2026.

- **The README no longer claims 65%.** It cites the 8.5% result instead. A separate page says [no aggregate reduction is published](https://github.com/JuliusBrussee/caveman/blob/main/docs/HONEST-NUMBERS.md) and that the fixed 65% ratio in earlier releases had no reviewed result behind it.
- **The Claude Code plugin now starts by itself** in interactive sessions, so the activation problem JetBrains worked around may not apply to you.
- **The standard installer now adds five more tools**, including a local proxy that shortens what the agent reads. The project reports 42.9% cheaper sessions for that part, from its own benchmark of 32 tasks run once each. JetBrains tested only the writing style, so none of its results describe the rest.

You can still [install the skill alone](https://github.com/JuliusBrussee/caveman#say-less-the-caveman-voice). If you want the proxy too, review it separately, because software that handles your agent's traffic needs a closer security look than a style instruction does.

## If you need your own number

The [rtk guide](/guides/jetbrains-rtk-token-benchmark) sets out a paired pilot that works for any tool that claims to save tokens. For Caveman, add four things:

1. Record how the skill was switched on, along with the Caveman, agent and model versions and the reasoning effort. Check the transcripts to confirm it was active.
2. Add a third arm that uses a plain "Answer concisely." instruction. It tells you whether you need the skill at all.
3. Include a long task that fills the context window, and run every task at least three times.
4. Compare the billed cost of each task as well as the totals, so one outlier can't decide the result unnoticed.

Report the result with the tasks and the setup attached, since a different mix of work will give a different number.

## Sources and related guides

- [JetBrains: the Caveman benchmark](https://blog.jetbrains.com/ai/2026/07/speak-to-ai-agents-like-cavemen-tosave-tokens/), with the setup and all three findings
- [Caveman's honest numbers](https://github.com/JuliusBrussee/caveman/blob/main/docs/HONEST-NUMBERS.md), the project's list of cases where it loses
- [CAVEWOMAN paper](https://arxiv.org/abs/2606.24083), Adobe Research on compressing prompts and replies
- [Ponytail benchmark guide](/guides/jetbrains-ponytail-code-benchmark), the test in this series with the firmest saving
- [Headroom evidence guide](/guides/headroom-context-compression-evidence), on compressing what the agent reads
