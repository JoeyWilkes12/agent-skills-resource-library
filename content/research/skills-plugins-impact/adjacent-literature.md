# Fifteen studies on agent skills, memory and tool use

*Write procedures in general terms, retest a skill when it moves to a new role, and turn steps that must happen into code. Those are the lessons best supported by the research next door to skill benchmarks.*

If you write skills, describe the procedure in general terms. In one study, agents that carried raw transcripts into a harder kind of task did worse than agents with an empty memory, while short written lessons from the same runs helped them. If you share skills, retest each one before another team adopts it. A skill revised for project managers lowered results for data scientists, and the reverse was true as well.

Those results come from fifteen papers published between 2023 and 2026 on saved procedures, agent memory, tool calling and coding agents. Treat them as design advice to test. Most of the experiments ran in text games, constructed tool catalogs or benchmark suites, and none measured working developers. Six of the papers are arXiv preprints from 2025 and 2026. For whether skills help at all, start with our [skills and plugins review](/guides/skills-plugins-impact).

## Written lessons carry over more safely than transcripts

It's tempting to save a successful session and hand it to the agent next time. Hu, Long and Wang [tested that approach](https://arxiv.org/abs/2604.27003v1) in two simulated environments. In the ALFWorld household game, bringing transcripts from an easier kind of task to a harder one lowered the score from 80.5% to 71.0%, compared with starting from an empty memory. Bringing short written lessons raised it from 65.5% to 72.0%. The harm fell on tasks the agent couldn't already do.

Lessons gained and transcripts lost, yet the two finished about level there, because transcripts are the better record when the agent repeats one kind of task. In the second environment, BabyAI, lessons finished ahead, 55.0% to 46.0%. Moving from a harder task to an easier one did little harm with either. So transcripts are useful for repeating a task and risky when the next one is harder.

![A finished session gives you two things to save, shown pulling on one measuring post at a harder task. Dashed levels mark the scores with an empty memory. The heavy reel holding the full transcript drags its arm down from 80.5% to 71.0%, while the light card of written lessons, held by a balloon, lifts its arm from 65.5% to 72.0%, so the two arms end almost level. The test used ALFWorld household tasks.](/guides/visuals/lessons-or-transcripts.webp "Dashed lines mark the scores with an empty memory. The two methods finished one point apart.")

Kohar and Krishnan [looked at search alone](https://arxiv.org/abs/2511.21730v1): given a new task, can the system find a past procedure that fits? They compared six ways of indexing the same 78 household-task recordings.

```diagram
{
  "kind": "bars",
  "title": "Written summaries held up best on unfamiliar tasks",
  "measure": "Drop in search quality (mean average precision) from familiar to unfamiliar tasks",
  "bars": [
    { "label": "Summary written by an LLM", "value": 11.0, "display": "−11.0%", "tone": "accent" },
    { "label": "Enriched embeddings", "value": 28.9, "display": "−28.9%" },
    { "label": "Combined embeddings", "value": 29.9, "display": "−29.9%" },
    { "label": "Action-only embeddings", "value": 35.5, "display": "−35.5%" },
    { "label": "Keyword match", "value": 41.5, "display": "−41.5%" },
    { "label": "BM25 keyword ranking", "value": 42.5, "display": "−42.5%" }
  ],
  "caption": "Embeddings turn text into numbers so that similar passages can be matched. Summaries ranked last on familiar tasks and first on unfamiliar ones. This was an exploratory test with 36 queries, and the paper's larger follow-up didn't include summaries.",
  "source": { "label": "Kohar and Krishnan, Table 1", "href": "https://arxiv.org/html/2511.21730v1" }
}
```

For a skill, our inference is to describe the steps without the file names, customer names and one-off details of the session they came from. Keep what makes the procedure recognizable: when it applies, the order of the steps, what each should produce, and what to do when one fails.

## A skill tuned for one role can hurt another

[AFTER](https://arxiv.org/abs/2606.23127v1) is a benchmark of 382 workplace tasks across six roles and 22 skills. Supplying a skill raised the share of tasks fully passed by 2.8 points on average, and one round of revision added another 5.2.

Those gains didn't always travel. A PDF skill revised on project managers' tasks improved their results by 11.7 points, and one revised on data scientists' tasks improved theirs by 6.2. Swapping the two lowered results by 4.8 to 7.5 points. The authors' explanation is that one role was summarizing PDFs for executives and the other was extracting data from them.

Variety in the source material helped with a different kind of move. Skills built from the runs of several models scored 73.1% when tested across models. Skills built from a single model's runs scored between 36.0% and 59.4%.

Before copying a skill to another team, record what work it was written for and test it on theirs. If the two groups want different outputs from the same tool, they probably need two skills.

## Saved tool sequences cut tokens, and nesting them gave some back

In [SkillCraft](https://arxiv.org/abs/2603.00718v2), agents turned repeated chains of tool calls into small programs and reused them across 126 tasks. Average token use fell for all eight models, by 11% to 79%, counting only the tasks a model finished both ways. Overall success rates held steady or improved.

Two results argue for keeping such a library small and reviewed:

- Skills that called other skills saved less. All three models tested this way used more tokens with nested skills than with flat ones. GPT-5.2 also dropped from 90% of tasks to 79%, Claude 4.5 Sonnet stayed at 96%, and DeepSeek-V3.2 rose from 69% to 73%. The authors traced failures to errors in one low-level skill spreading to everything built on it.
- The author of the skill mattered. In a test on eight hard tasks, skills written by Claude saved 54% to 81% of tokens for every model that used them. Skills written by Minimax ranged from saving 18% to using 48% more.

## Code that steps in beat advice in the prompt

A skill written as text can be ignored. [HASP](https://arxiv.org/abs/2605.17734v2) turns skills into functions that watch the agent's state and change its next action when it looks likely to fail.

```diagram
{
  "kind": "bars",
  "title": "On web search, text-only skills scored below the plain agent",
  "measure": "Average accuracy on three web-search question sets, all using the same 7-billion-parameter model",
  "bars": [
    { "label": "Agent with no skills", "value": 31.2, "display": "31.2%" },
    { "label": "Skills as prompt text", "value": 20.5, "display": "20.5%", "tone": "review" },
    { "label": "Skills as functions", "value": 51.0, "display": "51.0%", "tone": "accent" },
    { "label": "Functions plus a helper model", "value": 56.2, "display": "56.2%" }
  ],
  "caption": "Coding went differently. Text skills beat the plain agent there, 61.2% to 54.5%. Functions reached 63.4%, and 68.7% with a helper model choosing between them.",
  "source": { "label": "HASP v2, Tables 1 and 2", "href": "https://arxiv.org/html/2605.17734v2" }
}
```

The model here is small (Qwen2.5-7B-Instruct), and larger models may follow text more closely. The paper's 30.4-point gain over another system, Search-R1, also involved extra model training, so it isn't something you'd get by rewriting a skill. Its abstract credits functions alone with a 25% gain. In the results table, 25 points is the gain for the version with a helper model, and functions alone gained 19.8.

The practical reading is to keep judgment in the skill's text and move fixed checks into a script or hook. [When not to use a skill](/guides/when-not-to-use-a-skill) compares those options.

## Correct tool calls are a separate question from useful results

Three papers established that models can learn to call tools. The [Toolformer paper](https://arxiv.org/abs/2302.04761) taught a model when to use a calculator, search engine or calendar. [Gorilla](https://arxiv.org/abs/2305.15334) wrote API calls more accurately than GPT-4 did at the time, and could follow documentation that changed after training. The [ToolLLM project](https://arxiv.org/abs/2307.16789) scaled the idea to 16,464 public APIs.

They mostly scored whether the call was right, using fixed or constructed catalogs. A plugin in production also has to handle permissions, version changes, failures and hostile content. Our notes on [standards, tools and security](/guides/skills-plugins-impact/ecosystem-evidence) cover those.

## The agent's interface changes results too

[SWE-agent](https://arxiv.org/abs/2405.15793) gave GPT-4 Turbo purpose-built commands for viewing, searching and editing code. It resolved 18% of the 300 issues in SWE-bench Lite, a 64% relative improvement over the same model working in a plain shell. The [RepoCoder method](https://arxiv.org/abs/2303.12570) improved code completion by more than 10% over using the current file alone, by searching the repository again with its first draft as the query.

So when a skill seems to help, check what else changed with it. A new command, a better search tool or clearer test output could account for the gain.

## The fifteen studies at a glance

Three earlier systems round out the list. [Voyager](https://arxiv.org/abs/2305.16291), [ExpeL](https://arxiv.org/abs/2308.10144) and [Reflexion](https://arxiv.org/abs/2303.11366) showed that agents can improve by saving what worked, without retraining the model. They had clear feedback from a game, a test suite or a scored environment, which day-to-day development often lacks.

| Source | What was tested | Main reported result | What it offers skill authors | Main limit |
| --- | --- | --- | --- | --- |
| [SkillsBench v4](https://arxiv.org/abs/2602.12670v4) (NeurIPS 2026) | 87 tasks with and without curated skills, 18 model and agent setups | Pass rate 33.9% to 50.5%; gains of 4.1 to 25.7 points by setup | One to three focused skills beat larger bundles | Skills were matched to tasks by hand |
| [Skills in the wild](https://arxiv.org/abs/2604.04323v1) (2026) | Agents searching 34,198 public skills | Gains shrink toward no-skill results as search gets realistic; search plus adaptation took Claude Opus 4.6 from 57.7% to 65.5% on Terminal-Bench 2.0 | Adapt a found skill to the task before using it | One library and a few models |
| [SkillCraft v2](https://arxiv.org/abs/2603.00718v2) (2026) | Saving and reusing tool sequences on 126 tasks | 11% to 79% fewer tokens, by model | Keep saved skills flat and reviewed | Savings count only tasks finished both ways |
| [AFTER](https://arxiv.org/abs/2606.23127v1) (2026) | 382 workplace tasks, six roles, 22 skills | One revision round added 3.7 to 6.7 points by model size | Retest a skill when it changes role | Technology roles only; authors wrote most tasks |
| [Experience reuse in memory](https://arxiv.org/abs/2604.27003v1) (2026) | Reusing past experience on a sequence of tasks | Transcripts hurt on a harder kind of task and written lessons helped | Use transcripts for repeat work and lessons for new work | Two simulated environments, no coding |
| [Procedural memory retrieval](https://arxiv.org/abs/2511.21730v1) (2025) | Six ways to find a matching procedure | Common methods lost 28.9% to 42.5% on unfamiliar tasks | Test search separately from execution | Household tasks in a text game |
| [HASP v2](https://arxiv.org/abs/2605.17734v2) (2026) | Skills as functions that intervene | Web-search accuracy 31.2% to 56.2% with a helper model | Put fixed checks in code | Small model; some results need training |
| [Voyager](https://arxiv.org/abs/2305.16291) (2023) | A Minecraft agent that saves working code as skills | 3.3 times more unique items and up to 15.3 times faster progress than earlier systems | Small saved skills can be combined into larger ones | One game, one model |
| [ExpeL](https://arxiv.org/abs/2308.10144) (AAAI 2024) | Drawing written lessons from practice tasks | Results rose steadily with experience | Lessons can come from failures as well as successes | No coding tasks |
| [Reflexion](https://arxiv.org/abs/2303.11366) (NeurIPS 2023) | Agents writing notes on their own failures, then retrying | 91% on HumanEval against 80% for GPT-4 | Notes help when feedback is clear | Gets several attempts and test feedback |
| [Toolformer](https://arxiv.org/abs/2302.04761) (NeurIPS 2023) | Training a model to decide when to call a tool | Often competitive with much larger models | Knowing when to call is learnable | Fixed tools; needs training |
| [Gorilla](https://arxiv.org/abs/2305.15334) (NeurIPS 2024) | Writing calls to machine-learning APIs | More accurate than GPT-4, with fewer invented calls | Look up current documentation at run time | Scores the call, and not its result |
| [ToolLLM](https://arxiv.org/abs/2307.16789) (ICLR 2024) | Planning across 16,464 APIs in 49 categories | Comparable to ChatGPT, including on unseen APIs | Large catalogs need a search step | Tasks and solutions mostly generated by ChatGPT |
| [RepoCoder](https://arxiv.org/abs/2303.12570) (EMNLP 2023) | Code completion with repeated repository search | More than 10% better than using one file | Search again after a first draft | Completion only; no issue fixing |
| [SWE-agent](https://arxiv.org/abs/2405.15793) (NeurIPS 2024) | A purpose-built interface for a coding agent | 12.5% of SWE-bench and 87.7% on HumanEvalFix | Commands and output format affect results | One 2024 model and benchmark version |

Where no conference is named, we checked only the arXiv record. The 2023 and 2024 scores belong to the models of that time and say little about today's.

## Checks worth adding to your own tests

The main review has a [with-and-without test plan](/guides/skills-plugins-impact#test-it-on-your-own-work). These studies suggest four additions:

1. Score search and execution separately. Give the agent the right skill in one run and let it search in another, so you know which part failed.
2. Include tasks that use the same procedure under different names, and tasks that need a different procedure. A skill should help with the first and stay out of the way on the second.
3. Hold back a role, a project and a model that the skill wasn't written with, and report each one on its own.
4. Count the tasks that got worse, note which skill was active, and test easy and hard tasks. In the memory study the harm fell on tasks the agent couldn't already do. In the web study covered by [our main review](/guides/skills-plugins-impact), it fell on the easy ones.

## Related guides

- [Skills and plugins review](/guides/skills-plugins-impact): the direct tests, and how to decide
- [Personalized coding skills](/guides/skills-plugins-impact/personalized-skills-paper): what happened when skills came from one developer's history
- [Spectrum of skill sophistication](/guides/spectrum-of-skill-sophistication): from a short instruction to bundled scripts
- [AI evals guide](/guides/ai-evals-short-guide): how to turn failures you've seen into checks
