---
publisher: JetBrains
source: https://blog.jetbrains.com/ai/2026/07/rtk-claude-code-token-savings/
last_verified: 2026-12-22
---

# rtk compresses output, but the bill doesn't shrink

*JetBrains ran a popular token-saving hook on 86 coding tasks. The tool reported 96 million tokens saved while the cost of the work went up.*

[rtk](https://github.com/rtk-ai/rtk) sits between Claude Code and the shell. When the agent runs `git status` or a test suite, rtk runs the real command and passes back a shorter version of the output. Its README promises 60–90% fewer tokens.

JetBrains [tested that promise](https://blog.jetbrains.com/ai/2026/07/rtk-claude-code-token-savings/) by running the same tasks with and without the hook. At low reasoning effort, the median task cost **7.6% more** with rtk installed. At high effort the difference was 0.1%, which is noise. Task quality held steady both times.

The compression works as described. It just reaches too little of what the agent reads to change the total, and that is a useful thing to know before you evaluate any tool in this category.

## Why a 60–90% saving had nowhere to land

Before spending anything on model calls, JetBrains replayed 83 existing transcripts and asked how much of each session rtk could have touched. Claude Code reads files and searches code with built-in tools that never go through the shell. Many of the remaining commands are ones rtk doesn't support or deliberately leaves alone.

```diagram
{
  "kind": "flow",
  "title": "Each step shrinks what the hook can save",
  "steps": [
    { "stat": "33%", "label": "of shell commands", "detail": "are ones rtk is able to rewrite" },
    { "stat": "<20%", "label": "of tool output", "detail": "comes back from those commands" },
    { "stat": "≈3%", "label": "of input tokens", "detail": "is the most rtk could remove, even at 70% compression", "tone": "accent" }
  ],
  "caption": "The final figure is small because the model re-reads its whole context on every turn, and tool output is only one part of that context. JetBrains worked this out from existing transcripts, at no cost, and it predicted the result.",
  "source": { "label": "JetBrains, finding 1", "href": "https://blog.jetbrains.com/ai/2026/07/rtk-claude-code-token-savings/" }
}
```

You can run the same estimate on your own transcripts. If the ceiling is 3%, no pilot will find 60%.

## What the paired runs measured

JetBrains ran [SkillsBench](https://github.com/benchflow-ai/skillsbench) tasks in pairs: the same task, model and settings, with rtk v0.43.0 as the only difference. The model was Claude Sonnet 5, and all 86 tasks ran once at low effort and again at high effort. A task that errored in either arm was left out of the comparison, which leaves 80 pairs at low effort and 71 at high.

```diagram
{
  "kind": "bars",
  "title": "Tasks that used rtk most got more expensive",
  "measure": "Median change in cost per task with rtk installed, compared with the same task without it",
  "bars": [
    { "label": "Hook rewrote many commands", "value": 24, "display": "about +24%", "tone": "stop" },
    { "label": "Hook rewrote few commands", "value": 5, "display": "+5%", "tone": "neutral" },
    { "label": "All 80 pairs, low effort", "value": 7.6, "display": "+7.6%", "tone": "accent" },
    { "label": "All 71 pairs, high effort", "value": 0.1, "display": "+0.1%", "tone": "accent" }
  ],
  "caption": "The first two bars split the low-effort run by how often the hook fired. The low-effort increase is statistically significant (p = 0.004). The high-effort figure is not distinguishable from zero (p = 0.99).",
  "source": { "label": "JetBrains, findings 2 and 3", "href": "https://blog.jetbrains.com/ai/2026/07/rtk-claude-code-token-savings/" }
}
```

At low effort the agent also took 13.8% more turns. JetBrains read the transcripts and found no single cause: one kind of `find` command that rtk rewrote incorrectly, a few files read a second time after compression, and a lot of ordinary variation. The penalty did not reappear at high effort, and JetBrains is careful not to claim it knows why.

Quality was a tie. At low effort rtk scored better on five tasks, worse on four and the same on 71. At high effort the split was 5, 4 and 62. One task could not run at all, because rtk's binary needed a newer version of a system library (glibc) than the task's container had.

## Why the tool's own counter disagreed

rtk includes a command that reports its savings. During the low-effort run it claimed 96.2 million tokens saved, or 99.8% of everything it touched. The bill for the same work went up.

```diagram
{
  "kind": "compare",
  "title": "Two ways to count the same session",
  "columns": [
    {
      "label": "What rtk counts",
      "note": "Savings against output the model might have seen",
      "tone": "review",
      "items": [
        "The full raw output of every command",
        "Tokens estimated as characters divided by four",
        "Only commands that pass through the hook"
      ]
    },
    {
      "label": "What you pay for",
      "note": "Tokens the model actually processed",
      "tone": "ready",
      "items": [
        "Output after Claude Code has already cut long results short",
        "Mostly cached re-reads, billed at a tenth of the input price",
        "The whole session, including files read with built-in tools"
      ]
    }
  ],
  "caption": "One command that printed a 1.2 MB file was logged as 320,000 tokens saved. Claude Code would have cut that output to a few thousand tokens with or without rtk."
}
```

The counter isn't dishonest. It compares against a session that would never have happened. Any tool that grades its own savings can make this mistake, so treat the number as a diagnostic and take the result from your provider's bill.

## Test a compression tool before you roll it out

These steps follow JetBrains' method, scaled down for a team pilot.

1. Replay existing transcripts and work out the share of input tokens the tool could reach. Stop here if the ceiling is too low to matter.
2. Pick tasks your developers really do, and run each one with and without the tool.
3. Repeat each run at least three times. JetBrains' first pass, with one run on each of ten tasks, showed a 35% cost increase that mostly disappeared at three runs each.
4. Compare the provider's bill for each pair. Record turns, retries and task results next to it.
5. Test every reasoning-effort setting your team uses, since the result here changed between two of them.
6. Try the tool in each operating system and container image you support before turning it on for everyone.

Approve it if the same work gets finished for less money. A large savings counter on its own is not a reason to.

## What this test doesn't cover

JetBrains tested one version of rtk with one model and one benchmark, in Claude Code. A workflow that leans much harder on shell commands would have a higher ceiling, and later versions of rtk may fix the broken rewrite. The article was published in July 2026, so check [rtk's releases](https://github.com/rtk-ai/rtk/releases) before relying on the version-specific details.

## Sources and related guides

- [JetBrains: the full rtk benchmark](https://blog.jetbrains.com/ai/2026/07/rtk-claude-code-token-savings/), including methods and statistics
- [Caveman benchmark guide](/guides/jetbrains-caveman-token-benchmark), the first test in the JetBrains series
- [Ponytail benchmark guide](/guides/jetbrains-ponytail-code-benchmark), on instructions that ask for less code
- [Headroom evidence guide](/guides/headroom-context-compression-evidence), on a different context-compression tool
