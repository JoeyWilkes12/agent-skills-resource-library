---
publisher: JetBrains
source: https://blog.jetbrains.com/ai/2026/07/rtk-claude-code-token-savings/
last_verified: 2026-12-24
---

# rtk compresses output, but rarely lowers the bill

*JetBrains ran a popular token-saving hook on 86 agent tasks. The tool reported 96 million tokens saved while the cost of the work went up. Six other tests range from slightly cheaper to 17% more expensive.*

[rtk](https://github.com/rtk-ai/rtk) sits between Claude Code and the shell. When the agent runs `git status` or a test suite, rtk runs the real command and passes back a shorter version of the output. When JetBrains tested it, its README promised 60–90% fewer tokens. [Today's README](https://github.com/rtk-ai/rtk#measure-it-rtk-gain) promises up to 90% less command output and warns that this isn't a 90% cut in cost.

JetBrains [tested the original promise](https://blog.jetbrains.com/ai/2026/07/rtk-claude-code-token-savings/) by running the same tasks with and without the hook. At low reasoning effort, the median task cost **7.6% more** with rtk installed. At high effort the difference was 0.1%, which is noise. Task quality held steady both times.

The compression works as described. It just reaches too little of what the agent reads to change the total much, and that is a useful thing to know before you evaluate any tool in this category.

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

## What rtk's makers say

RTK published [a reply to the benchmark](https://www.rtk-ai.app/blog/rtk-on-skillsbench/) on August 7, 2026, with tests of its own. The two sides agree on two things: rtk caused no measurable loss of quality, and there is little room for savings. JetBrains put the most rtk could remove at about 3% of input tokens, and RTK puts the most it could save at about 3% of the bill.

RTK disputes that its tool caused the 7.6% increase:

- JetBrains ran each task once per setup at each effort level, and the same task's cost varies by about 22% from run to run. RTK estimates that this leaves about 3% uncertainty even across 80 tasks.
- The increase disappeared at high effort. RTK puts it down to the route the agent happened to take, not to the compression.
- rtk was built for exploring, building and testing code, and most of the tasks are something else. The [SkillsBench paper](https://arxiv.org/abs/2602.12670) lists 16 of its 87 tasks as software engineering.

The last point is fair, and it's a reason to test on your own work. On the first, JetBrains' increase was larger than RTK's margin and statistically significant, and it was biggest on the tasks where the hook fired most. The reply doesn't discuss that pattern.

RTK's best result comes from [a separate benchmark](https://www.rtk-ai.app/benchmarks/) of 100 code-review sessions, half of them with rtk v0.42.3. Those cost 19% less (95% range: 8% to 32%). They were all one kind of work, and every session passed with or without rtk.

## Six other tests repeated their runs

These tests ran tasks several times per setup, which deals with RTK's point about single runs. Ranges are 95% intervals where the authors gave one.

| Test | Cost with rtk | What ran |
| --- | --- | --- |
| [PointFive](https://arxiv.org/abs/2607.12161), July 2026, v0.44.1 | 2.7% lower (0.1% to 5.6% lower) | 103 tasks in Claude Code, 712 runs per setup |
| [RTK](https://www.rtk-ai.app/blog/rtk-on-skillsbench/), August 2026, v0.45.0 | 4.8% lower, which could be chance (p = 0.305) | 12 software tasks in Claude Code, 4 runs each |
| [Quesma](https://quesma.com/blog/does-rtk-make-ai-coding-cheaper/), September 2026, v0.45.0 | 1% higher in Claude Code, no clear difference; 17% higher in OpenCode with DeepSeek | 85 and 89 terminal tasks, 5 runs each |
| [TokenTrial](https://github.com/bishtashish708/tokentrial/blob/main/results/v0.3/FINDINGS.md), November 2026, v1.2.0 | 5% higher (6% lower to 18% higher) | 18 tasks in Claude Code with Haiku 5.5, 5 runs each |
| [Kontext](https://kontext.security/blog/token-saving-tools-benchmark), November 2026, v0.51 | 3.7% higher in Claude Code (0.2% lower to 7.8% higher); 2.4% lower in Codex (11.1% lower to 6.2% higher) | 22 coding tasks, 5 runs each |
| [Findy](https://tech.findy.co.jp/entry/2026/12/07/070000) (in Japanese), December 2026 | 3.3% higher (5.7% lower to 13.0% higher) | 12 tasks in Claude Code with Opus 5.5, 5 runs each |

In Claude Code, the averages mostly fall between 5% cheaper and 5% more expensive. PointFive is the only one with a saving its range separates from zero. Its authors call that suggestive, because it wasn't confirmed on the tasks they had kept back to check it.

Heavy shell use doesn't guarantee a better result. On TokenTrial's four most shell-heavy tasks, v1.2.0 cost 22% more with Haiku and 36% more with Sonnet, although the Haiku range included no change.

## Newer versions can reach more than the shell

JetBrains tested rtk as it installs by default, where it only touches shell commands. rtk has since added [optional pipelines](https://www.rtk-ai.app/docs/pipelines/reference-pipelines/). One of them, `rtk:posthook`, also compresses search results, lockfiles and web pages in Claude Code before the agent reads them.

That could lift the 3% ceiling. It's off by default, and we found no independent test of what it does to the bill. RTK's [pipelines page](https://www.rtk-ai.app/pipelines/) lists three others with savings of 6.2%, 13.9% and 20.2%, all reported by an author on RTK's team. The first is the August test above, counted by total spending. The other two also send file reads and shell commands to a second model, so they measure more than compression.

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
        "Tokens estimated as bytes divided by four",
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

The counter isn't dishonest. It compares against a session that would never have happened. RTK's reply calls it a rough estimate that was never meant to work out cost savings precisely. Any tool that grades its own savings can make this mistake, so treat the number as a diagnostic and take the result from your provider's bill.

## Test a compression tool before you roll it out

These steps follow JetBrains' method, scaled down for a team pilot.

1. Replay existing transcripts and work out the share of input tokens the tool could reach. Stop here if the ceiling is too low to matter.
2. Pick tasks your developers really do, and run each one with and without the tool.
3. Repeat each run at least three times, and use several tasks. JetBrains' first pass, with one run on each of ten tasks, showed a 35% cost increase that mostly disappeared at three runs each. RTK ran a single task 20 times per setup and still couldn't separate the tool's effect from ordinary variation.
4. Compare the provider's bill for each pair. Record turns, retries and task results next to it, along with the rtk version and any pipeline you turned on.
5. Test every reasoning-effort setting your team uses, since the result here changed between two of them.
6. Try the tool in each operating system and container image you support before turning it on for everyone.

Approve it if the same work gets finished for less money. A large savings counter on its own is not a reason to.

## What this test doesn't cover

JetBrains tested v0.43.0 with one model and one benchmark, in Claude Code. A workflow where the shell commands rtk supports supply more of what the agent reads could have a higher ceiling. The problem with `find` commands was [fixed in v0.46.0](https://github.com/rtk-ai/rtk/releases/tag/v0.46.0), and the current release is [v1.4.0](https://github.com/rtk-ai/rtk/releases/tag/v1.4.0) from December 16, 2026. Every test on this page is older than that.

## Sources and related guides

- [JetBrains: the full rtk benchmark](https://blog.jetbrains.com/ai/2026/07/rtk-claude-code-token-savings/), including methods and statistics
- [RTK: its reply on SkillsBench](https://www.rtk-ai.app/blog/rtk-on-skillsbench/), with downloadable test data
- [PointFive: token reduction and cost](https://arxiv.org/abs/2607.12161), the largest of the other tests
- [Caveman benchmark guide](/guides/jetbrains-caveman-token-benchmark), the first test in the JetBrains series
- [Ponytail benchmark guide](/guides/jetbrains-ponytail-code-benchmark), on instructions that ask for less code
- [Headroom evidence guide](/guides/headroom-context-compression-evidence), on a different context-compression tool
