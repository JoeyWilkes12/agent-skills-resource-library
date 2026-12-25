# Personalized coding skills: results from 13 developers

*Skills written from a developer's own coding sessions scored about the same as skills written from a stranger's. One skill pooled from everyone did at least as well, so start with a shared skill.*

Shuyan Huang, Kai Du and Andrew Lan [tested an appealing idea](https://arxiv.org/abs/2608.10319v3): mine a developer's past sessions with a coding agent for habits and preferences, write them up as a `SKILL.md`, and give it to the agent on that developer's next task. They built skills this way for 13 developers and replayed tasks the skill writer hadn't seen.

In the October 2026 revision's main comparison, a personalized skill raised the average score by 2.37 points out of 100, which isn't statistically significant (p=.084). A skill from a randomly chosen other developer raised it by 2.48. A skill pooled from all 13 raised it by 3.11 (p=.003).

If you're deciding whether to build a skill per developer, this is a reason to write one shared skill first. It's weak evidence against personalization, because the study is small and no human developer took part in the test runs. The paper is an arXiv preprint, and its record lists no peer-reviewed publication as of December 22, 2026.

## How the replay worked

The sessions come from the [SWE-chat dataset](https://arxiv.org/abs/2604.20779v2), real command-line agent sessions that open-source developers chose to share. The authors started with 8,866 sessions from January to June 2026 and kept only those whose repository could be rebuilt and whose developer had at least three usable tasks. The largest groups were code review and targeted fixes (28.6%), new features (20.9%) and testing, build or DevOps work (15.0%).

```diagram
{
  "kind": "flow",
  "title": "From recorded sessions to a score",
  "steps": [
    { "stat": "206", "label": "sessions kept", "detail": "from 13 developers" },
    { "stat": "164", "label": "used to write skills", "detail": "about 80% of each developer's sessions" },
    { "stat": "42", "label": "held-out tasks", "detail": "replayed with an LLM playing the developer", "tone": "accent" },
    { "stat": "210", "label": "paired results", "detail": "five random splits, scored out of 100 by an LLM" }
  ],
  "caption": "Each task ran with no skill, the developer's own skill, a random other developer's skill and the pooled skill. The repository state, first request and limit of six turns stayed the same.",
  "source": { "label": "Huang et al., section 3", "href": "https://arxiv.org/html/2608.10319v3#S3" }
}
```

Writing a personalized skill took two passes. Fixed pattern-matching rules pulled out communication style, work habits and how the developer corrects the agent. A language model then checked each rule against the sessions and kept it only if at least two separate sessions supported it. The skill went into the prompt before the first request, so the study says nothing about whether an agent would find and open it unaided.

During a replay the agent saw only the developer's original first message. The simulated developer held a summary of everything the real one had asked for, and either requested the most important missing piece or ended the session.

![Lab apparatus: 206 recorded sessions from 13 developers split into a tray of 164 used to write skills and a tray of 42 held-back tasks. The held-back tasks run through four identical glass channels that differ only in the cartridge fitted (no skill, own skill, another developer's skill, or a pooled skill), and one LLM scorer reads all four out of 100.](/guides/visuals/replay-study.webp "The four versions differ only in the skill supplied. A language model played the developer during each replay.")

## Results in the August and October versions

The paper changed a good deal between [version 2](https://arxiv.org/abs/2608.10319v2) (August 15) and [version 3](https://arxiv.org/abs/2608.10319v3) (October 28). In August, GPT-5.5 did every job, including the scoring. In October's main comparison GPT-5.6 Sol-low writes the skills and does the coding, and Claude Opus 5.5 Max scores the result.

| Skill supplied | August score | Change from no skill | October score | Change from no skill |
| --- | --- | --- | --- | --- |
| None | 65.02 ± 3.24 | Baseline | 65.27 ± 1.94 | Baseline |
| Personalized | 65.99 ± 2.14 | +0.97 (p=.399) | 67.64 ± 2.71 | +2.37 (p=.084) |
| Random other developer's | 65.94 ± 3.66 | +0.92 (p=.451) | 67.75 ± 3.68 | +2.48 (no p-value given) |
| Pooled from all developers | 68.80 ± 2.26 | +3.78 (p=.063) | 68.38 ± 1.72 | +3.11 (p=.003) |

The October paper says ± is a standard deviation; the August one didn't define it.

Averages hide how uneven the results were. This is how often each skill scored higher than, equal to or lower than no skill across the 210 paired results.

| Skill supplied | August: higher, equal, lower | October: higher, equal, lower |
| --- | --- | --- |
| Personalized | 87, 31, 92 | 109, 16, 85 |
| Random other developer's | 91, 37, 82 | 107, 22, 81 |
| Pooled from all developers | 107, 31, 72 | 117, 16, 77 |

Both versions rank the pooled skill first and find the personalized skill level with a stranger's. The pooled skill's lead over no skill became statistically significant only in October, even though the lead itself got smaller. In October the personalized skill didn't differ significantly from the stranger's (p=.838) or the pooled one (p=.392).

Another October check points the same way. When the authors rebuilt the pooled skill without the target developer's sessions, it scored 68.37 against 68.38 (p=.990). The pooled skill's gain didn't depend on knowing the developer it was tested on.

Two things to watch for if you quote the paper:

- The October abstract credits "task-specific skills" with the best results, but the experiment had no such condition. The body reports the pooled, generic skill as the winner.
- Much of the October paper repeats August's numbers to the last digit. That covers the follow-up rates in the main comparison, the effort measurements, the analysis of relevant history, the per-developer counts, the skill lengths and the check on the simulated developer. The appendix also still quotes the August scores. The paper doesn't explain this, so we read all of those results as belonging to the August run.

## The effect depended on which models were paired

October added a second skill writer and three more coding setups. Personalized skills scored higher than no skill in six of the eight pairings, and one gain was statistically significant.

```diagram
{
  "kind": "bars",
  "title": "Six of eight pairings scored higher with a personalized skill",
  "measure": "Average score with a personalized skill minus the score without one, in points",
  "bars": [
    { "label": "Sol-low writes, Sol-low codes", "value": 2.37, "display": "+2.37" },
    { "label": "Sol-low writes, Sol-high codes", "value": -1.88, "display": "−1.88", "tone": "review" },
    { "label": "Sol-low writes, Sol-max codes", "value": 1.82, "display": "+1.82 (p=.031)", "tone": "accent" },
    { "label": "Sol-low writes, Astra-medium codes", "value": 0.19, "display": "+0.19" },
    { "label": "Astra-medium writes, Sol-low codes", "value": -0.19, "display": "−0.19", "tone": "review" },
    { "label": "Astra-medium writes, Sol-high codes", "value": 3.27, "display": "+3.27" },
    { "label": "Astra-medium writes, Sol-max codes", "value": 0.9, "display": "+0.90" },
    { "label": "Astra-medium writes, Astra-medium codes", "value": 0.96, "display": "+0.96" }
  ],
  "caption": "Sol is GPT-5.6 Sol at three effort settings, and Astra-medium is GPT-6 Astra. Only the pairing marked p=.031 passed the paper's significance test. We calculated the differences from its Table 1.",
  "source": { "label": "Huang et al., Table 1", "href": "https://arxiv.org/html/2608.10319v3#S3" }
}
```

The no-skill baselines moved as well. Sol-high with no skill scored 68.59 in one half of the experiment and 63.14 in the other, a gap of 5.45 points and larger than any skill effect in the chart. The paper holds the simulator and scoring fixed within each pairing and doesn't discuss the gap between them. Our inference is that differences of two or three points here should be treated as provisional.

## Developers who repeat similar work may gain more

For one of the five random splits, the authors counted how many of a developer's earlier sessions resembled each held-out task. Both versions print the same figures. Each column is the personalized skill's score minus the alternative's, in points.

| Similar past sessions | Tasks | Personalized vs. no skill | Personalized vs. random developer's | Personalized vs. pooled |
| --- | ---: | ---: | ---: | ---: |
| 0 | 3 | −6.33 | +15.00 | −8.00 |
| 1 to 2 | 16 | 0.00 | −1.38 | −3.81 |
| 3 to 5 | 11 | +0.10 | +0.20 | −7.20 |
| 6 or more | 12 | +10.17 | +8.92 | +5.67 |

With six or more similar sessions, the personalized skill beat every alternative. That rests on 12 tasks from one split, similarity judged by a model, and no significance test. It suggests where to look for a benefit, and it doesn't establish six as a threshold.

Results also differed by person. A personalized skill beat no skill for 6 of the 13 developers, while the pooled skill did so for 11.

## Every skill made the agent do more work

One question was whether a personalized skill would cut down on corrections. In the main comparison it didn't. The simulated developer had to follow up in 24.76% of runs with no skill, and in 27.62% to 30.95% of runs with one. Across October's eight model pairings the result was split: follow-ups fell in four and rose in four.

The measurements below also appear unchanged in both versions, so read them as August's.

| August, average per run | No skill | Personalized | Random developer's | Pooled |
| --- | ---: | ---: | ---: | ---: |
| Agent turns | 1.29 | 1.37 | 1.33 | 1.35 |
| Tool calls | 8.47 | 9.46 | 8.69 | 8.98 |
| Tokens | 442,096 | 597,120 | 521,219 | 643,578 |
| Time in seconds | 91.76 | 106.16 | 99.62 | 104.57 |
| Files changed | 1.65 | 2.22 | 1.79 | 1.99 |
| Patch churn (size of the code change) | 29.08 | 37.11 | 32.32 | 37.98 |
| Groups of test commands | 0.56 | 0.97 | 0.86 | 0.93 |
| Groups of validation commands | 1.77 | 2.23 | 2.06 | 2.16 |
| Runs reporting successful validation | 43.1% | 58.9% | 54.1% | 57.4% |

Tokens rose 35% with the personalized skill and 46% with the pooled one. The extra effort included more testing, which may be worth paying for. It also means a skill like this should be judged on the finished work and its cost together.

## Most of the extracted rules were accurate

Two computer science PhD students checked 91 claims from ten personalized skills against the developers' real sessions. They rated 87.9% and 86.8% of the claims as at least weakly supported, with moderate agreement between them (r=0.565). So the skills mostly described their developers correctly and still didn't clearly improve results.

Two more findings help if you plan to generate skills from transcripts:

- The language-model pass added little to the simple pattern-matching draft: 67.64 against 67.49 in October (p=.886), and 65.99 against 65.71 in August (p=.792).
- The pooled skill had 25 rules and 383 words, while the personalized ones averaged 14.15 rules and about 236 words. The authors think the pooled skill covers more reusable habits. The study can't separate that from length or from having more sessions to learn from.

## What the study can't tell you

- A language model played the developer, so we don't know how real ones would react. Of the 171 replays where both the real and simulated developer followed up, another model judged 59.65% an exact match in meaning, 29.82% a partial match and 10.53% a mismatch.
- The score isn't a correctness check. It comes from a language model applying a 100-point rubric, which the authors say can't fully replace executable tests or human review.
- The sample is public GitHub work, heavily filtered, and run through one tool, Codex CLI. Your team's code and habits may differ.
- Sessions were split at random instead of by date, which assumes a developer's preferences don't change over time.
- Only fixed text in the prompt was tested. Memory that updates, or is looked up on demand, could behave differently.

We found no link to released code or data in the paper or its arXiv record.

## What to do with this

1. Write one shared skill from habits that recur across the team, and check that it beats no skill on your own tasks.
2. Try a personalized skill for someone who does a lot of similar work. That's the only group where the study saw a sizable gain.
3. Include a colleague's skill in the comparison. If it does just as well, the gain isn't coming from personalization.
4. Record tokens, time and corrections beside the task result, and score with tests where you can.
5. Treat the skill as personal data. The authors warn that session histories can hold credentials and proprietary details, and that these profiles shouldn't be used for surveillance or performance reviews. Let each developer read, correct and delete theirs, and make sure a direct request always outranks the skill.
6. If you replay old sessions as tests, run them in an isolated environment with no production credentials.

## Sources and related guides

- [Personalized skills paper, v3](https://arxiv.org/html/2608.10319v3) (October 28, 2026), and [the August version](https://arxiv.org/html/2608.10319v2)
- [SWE-chat dataset paper](https://arxiv.org/abs/2604.20779v2), accepted at COLM 2026 and now covering almost 18,000 sessions
- [SWE-Together](https://arxiv.org/abs/2606.29957) and [SWE-INTERACT](https://arxiv.org/abs/2606.30573), which test how agents adapt to a user within one session
- [Skills and plugins review](/guides/skills-plugins-impact), which sets this paper beside the larger benchmarks
- [Fifteen related studies](/guides/skills-plugins-impact/adjacent-literature) on skills, memory and tool use

To cite the paper:

```bibtex
@article{huang2026personalized,
  title   = {Do Personalized Skills Help Coding Agents? An Empirical Study of Developer Interaction Traces},
  author  = {Huang, Shuyan and Du, Kai and Lan, Andrew},
  journal = {arXiv preprint arXiv:2608.10319},
  year    = {2026},
  doi     = {10.48550/arXiv.2608.10319}
}
```
