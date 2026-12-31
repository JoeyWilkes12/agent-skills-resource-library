# What the research says about agent skills and plugins

*Skills help most when someone has already matched them to the task. Agents left to find their own keep much less of that gain, and no study here isolates what plugin packaging adds.*

Add a skill when it holds a procedure your agent skips or gets wrong, and keep it only if it beats the same work done without it. Two benchmarks show why both halves of that advice matter. [SkillsBench](https://arxiv.org/abs/2602.12670v4) gave agents hand-picked skills for each of 87 tasks, and the average pass rate rose from 33.9% to 50.5%. [SWE-Skills-Bench](https://arxiv.org/abs/2603.15401v2) tested 98 public software engineering skills against real repositories, and the average moved by 0.3 points.

We first published this review on August 31, 2026 and updated it on December 22. In between, four of its papers revised their figures: SWE-Skills-Bench, SkillRet, TellOnce (first released as TRACE) and the personalized skills study. The links point to the version each number comes from.

Most direct tests of skills are 2026 arXiv papers. SkillsBench has been accepted at [NeurIPS 2026](https://neurips.cc/Downloads/2026), and the arXiv records for the others name no conference or journal.

## The gain depends on how the skill reaches the task

| Study | Setup | Average change | Keep in mind |
| --- | --- | --- | --- |
| [SkillsBench v4](https://arxiv.org/abs/2602.12670v4) (June 2026) | 87 tasks in eight domains, 18 combinations of model and agent, curated skills supplied for each task | Pass rate 33.9% to 50.5% (+16.6 points) | Software engineering tasks gained 11.6 points. Results fell on 13 of the 87 tasks. |
| [Skill uptake audit](https://arxiv.org/abs/2612.01715v1) (December 2026) | The same 87 tasks with four models. The agent was told a skill was available and had to open it itself. | Pass rate 32.2% to 42.0% (+9.8 points) | The skill was read in 43.4% of model and task pairs. Only Claude Sonnet 4.6 had a statistically detectable gain on its own. |
| [SWE-Skills-Bench v2](https://arxiv.org/abs/2603.15401v2) (October 2026) | 98 public skills, ten repository requirements each, four combinations of model and agent | Share of checks passed 76.6% to 76.9% (+0.3 points) | Four skills helped, two hurt and 92 had no detectable effect. Each condition ran once per requirement. |
| [WebDev-Skills-Bench](https://arxiv.org/abs/2608.23067v1) (August 2026) | 31 public web skills placed in the prompt, tested on 117 pairs of a skill and a project that suited it, four models | Pass rate within two attempts fell 1.3 to 4.2 points | Token cost rose 72% to 394%. Between 17% and 36% of the pairs gained. |

The tasks, models and scoring differ, so these figures can't be averaged. One pattern does run through them: skills add most where the model lacks the procedure. SkillsBench's largest gains came in natural science (+28.8 points) and media production (+24.1), and its authors link the smaller ones to work the models already do well.

Extra text can also do some of the work, or some of the damage. In the web study, an unrelated skill of the same length caused most of the loss for two of the four models. A separate study of [agent rule files](https://arxiv.org/abs/2604.11088v2) found that randomly chosen rules raised pass rates as much as curated ones (13.8 points) on 58 tasks picked for being borderline, though none of its conditions differed significantly from one another. That's a good reason to include a same-length unrelated skill in your own test.

## Agents often miss the right skill

One study took SkillsBench tasks and made the [search conditions more realistic](https://arxiv.org/abs/2604.04323v1) step by step, ending with an agent searching a collection of 34,198 public skills.

```diagram
{
  "kind": "bars",
  "title": "Pass rates fall as finding the skill gets harder",
  "measure": "SkillsBench tasks passed by Claude Opus 4.6",
  "bars": [
    { "label": "Told to load the right skills", "value": 55.4, "display": "55.4%", "tone": "accent" },
    { "label": "Right skills installed, agent chooses", "value": 51.2, "display": "51.2%" },
    { "label": "Right skills mixed with lookalikes", "value": 43.5, "display": "43.5%" },
    { "label": "Agent searches, right skills included", "value": 40.1, "display": "40.1%" },
    { "label": "Agent searches, right skills removed", "value": 38.4, "display": "38.4%" },
    { "label": "No skills", "value": 35.4, "display": "35.4%", "tone": "review" }
  ],
  "caption": "With the right skills installed and nothing else added, only 49% of runs loaded all of them. Two weaker models, Kimi K2.5 and Qwen3.5, finished below their own no-skill results once the right skills were removed.",
  "source": { "label": "Liu et al., version 1", "href": "https://arxiv.org/html/2604.04323v1" }
}
```

You can recover part of the loss without a better model:

- Name the skill you want used. In the uptake audit, an instruction to read the skill first added 18.4 points over supplying the same files without mentioning them.
- Remove skills that do the same job. In a study of [co-installed skills](https://arxiv.org/abs/2610.11647v2) in Claude Code, adding a similar skill cut use of the original by 19.9 points, against 5.9 for an unrelated one. The newcomer ran in its place in 12.1% of runs, and in 38.0% the agent used neither. Overall task completion showed no detectable drop, so a pass rate can hide the switch. When the original was replaced, the final reply named the skill that ran only 0.9% of the time.
- Adapt a skill to the task before relying on it. Rewriting retrieved skills for the specific request raised Claude's result from 40.1% to 48.2%, but gave no gain (38.4% to 37.9%) when the right skills weren't in the collection.

Large catalogs need a tested search step as well. The [SkillRet benchmark](https://arxiv.org/abs/2605.05726v3) covers 16,129 public skills, and training a retriever for the job improved its ranking score (NDCG@10) by 12.9 points over the strongest earlier one. That measures whether the right skill is found, which is a different question from whether the task succeeds.

## A personalized skill did no better than a shared one

Huang, Du and Lan distilled skills from the past coding sessions of 13 developers, then [replayed held-out tasks](https://arxiv.org/abs/2608.10319v3) with one language model playing the developer and another scoring the result. The October revision reports these figures for its main configuration.

| Skill supplied | Mean score out of 100 | Change from no skill | Runs with a follow-up request |
| --- | ---: | ---: | ---: |
| None | 65.27 | Baseline | 24.76% |
| Personalized skill, from the same developer | 67.64 | +2.37 (p=.084) | 30.95% |
| Skill from a random other developer | 67.75 | +2.48 | 27.62% |
| Generic skill, pooled from all developers | 68.38 | +3.11 (p=.003) | 30.00% |

The pooled skill is the only one in this table with a statistically significant gain over no skill. In the August version, which used an earlier model, the same comparison fell short (+3.78, p=.063). The pooled skill wasn't significantly better than the personalized skill (p=.392), so the result supports starting with shared guidance and doesn't rule personalization out. Across eight pairings of skill writer and coding agent, personalized skills scored higher in six, and one of those gains was significant. Every skill in the table came with more follow-up requests than no skill.

Personalization looked stronger for tasks where the developer had at least six related past sessions. That comes from 12 tasks in one random split, so treat it as a lead to test. Our [notes on the paper](/guides/skills-plugins-impact/personalized-skills-paper) compare both versions and cover the method, the cost of each skill and what the study can't show.

A different approach has the agent keep asking about and modeling the user. [ToM-SWE](https://arxiv.org/abs/2510.21903v2) solved 59.7% of tasks on a benchmark with persistent user preferences, against 18.1% for its baseline. In a three-week study, 17 developers fully or partly accepted 86% of its suggestions. The two systems differ in more than user modeling, so the gap can't be credited to that alone.

## Short, compatible and reviewed skills do better

SkillsBench split its results by size. Tasks with one skill gained 18.0 points, those with two or three gained 19.0, and those with four or more gained 10.1. Skills written as long, comprehensive documentation gained 0.7, against 19.0 to 21.5 for compact and standard ones.

A mismatch with the project can turn help into harm. In SWE-Skills-Bench, one skill's template moved files from the location the task asked for to the template's own location, and a run that had passed every check fell to 12.5%. The [first version](https://arxiv.org/abs/2603.15401v1) of that study tested 49 skills with one model and found an average gain of 1.2 points. Of those skills, 39 made no difference, seven helped by up to 30 points and three cost about 9 to 10. One that made no difference still raised token use by 451%.

Letting the agent write its own skills needs a check too. Self-written skills scored 8.1 to 11.5 points below no skill at all in the three SkillsBench setups that tried it. When another team had agents [revise skills repeatedly](https://arxiv.org/abs/2608.02636v1), 55 of 388 revisions became a new best on validation tasks. A revised skill was chosen in 11 of 14 setups, always one that had learned from failed runs, and nine of the 11 also did better on the final test. Keep the previous version until the new one has won a test.

Public skills vary in quality. An [automated audit](https://arxiv.org/abs/2608.08453v1) of 138,133 files flagged at least one defect in 91.8% of them, most often in the description an agent uses to pick a skill, in padded instructions or in how supporting files were organized.

## A plugin is a container, so judge what is inside

Under the [Agent Plugins specification](https://agent-plugins.org/specification) (version 1.1.0), a plugin can carry skills, MCP servers and hooks. Version 1.0 had no hooks. MCP, the Model Context Protocol, is a standard way to connect an agent to outside tools and data.

We found no study that isolates packaging as a cause of better results. Where a skill is installed can change whether it's used, though. In the co-installation study, 81 pairs shared a name, and the agent used the competing copy in 2.9% of runs when it came from a plugin and 46.5% when it was a personal skill.

```diagram
{
  "kind": "compare",
  "title": "What each part of a plugin can and can't do",
  "columns": [
    {
      "label": "Skill",
      "note": "Instructions the agent reads",
      "items": [
        "Adds a procedure or convention",
        "Can be missed, ignored or out of date",
        "Test it with and without"
      ]
    },
    {
      "label": "MCP server",
      "note": "Tools and data the agent can call",
      "items": [
        "Adds reach to live systems",
        "Can bring credentials and side effects",
        "Test tool choice and unsafe actions"
      ]
    },
    {
      "label": "Hook",
      "note": "Code that runs at a set moment",
      "tone": "accent",
      "items": [
        "Can block an action before it happens",
        "What happens if it crashes depends on the app",
        "Test that it blocks what it should"
      ]
    }
  ],
  "caption": "Installing one plugin can add all three at once, so test the parts separately before crediting the bundle. The testing advice is ours.",
  "source": { "label": "Agent Plugins specification", "href": "https://agent-plugins.org/specification" }
}
```

Treat a plugin that can act on live systems like any other software dependency. Pin its version, give it the narrowest access that works, and run it in a sandbox. Require a visible approval for anything with side effects, log what it does, and know how to roll it back. Reject a plugin that ships a password or key: the specification forbids secrets in its MCP environment and header settings, and leaves sign-in and credential storage to the app.

Rules that must hold belong in a permission or a test. A hook is a useful extra check, but [some apps ignore hooks](/guides/skills-plugins-impact/ecosystem-evidence). [TellOnce](https://arxiv.org/abs/2606.13174v2), a system that turns user corrections into checks, found agents followed 54.0% of relevant preferences supplied as text and 70.1% when the same preferences came with checks during the run. That still leaves almost a third unmet, so put a real permission boundary around anything irreversible.

Tools also widen what can go wrong. On [τ-bench](https://arxiv.org/abs/2406.12045), the best agent tested in 2024 (GPT-4o) passed 61.2% of retail tasks and 35.2% of airline tasks, and its chance of passing the same retail task eight times in a row was below 25%. In [InjecAgent](https://arxiv.org/abs/2403.02691), a GPT-4 agent using ReAct prompts followed instructions hidden in outside content in 24% of its valid responses. Those rates belong to older models and specific tests, and neither used the plugin format. Our notes on [skill and plugin standards](/guides/skills-plugins-impact/ecosystem-evidence) cover the security studies and what each specification promises.

## Decide whether to add a skill

These questions are our inference from the studies above.

```diagram
{
  "kind": "decision",
  "title": "Should this skill go into your setup?",
  "questions": [
    { "question": "Does the agent already do this work reliably?", "exit": { "when": "Yes", "outcome": "Skip it. More text costs tokens and can lower results.", "tone": "stop" } },
    { "question": "Must the rule hold every single time?", "exit": { "when": "Yes", "outcome": "Use a permission or a test. An agent can ignore a skill.", "tone": "review" } },
    { "question": "Does it match your versions, tools and file layout?", "exit": { "when": "No", "outcome": "Edit it to fit, or pass.", "tone": "review" } },
    { "question": "Is a skill for the same job already installed?", "exit": { "when": "Yes", "outcome": "Keep one of them.", "tone": "review" } },
    { "question": "Did it beat no skill on your own tasks?", "exit": { "when": "No", "outcome": "Remove it.", "tone": "stop" } }
  ],
  "otherwise": { "outcome": "Keep it, pin the version, and test again when the model or project changes.", "tone": "ready" },
  "caption": "Review the source and any scripts, then make the first run in a sandbox. A skill can carry code that runs with your permissions."
}
```

For a team, the evidence points to a small shared set of skills, with specialized ones loaded only when a task calls for them. If you add personal preferences, keep them few and have the developer approve each one. Infer a rule only when several separate sessions support it, and record where it came from. Let the developer edit or delete it, and drop it when it goes stale.

## Test it on your own work

1. Pick tasks your team really does, including some the agent already handles. That's where the web study's losses were concentrated.
2. Run each task with no skill, with the skill, and with an unrelated skill of similar length. Add a shared skill as a fourth condition if you're testing a personalized one.
3. Keep the model version, agent, repository state, permissions and budget the same. Repeat each run, because single runs vary.
4. Score with tests or another fixed check where you can. Also record tokens, time and corrections from the developer.
5. Count safety failures separately: skipped approvals, access wider than the task needs, private data exposed or sent out, and hidden instructions the agent followed.
6. Log whether the skill was found, opened and followed. A skill nobody opened tells you about search, and nothing about its content.
7. Compare results task by task, and count the tasks that got worse as well as the average.

If you choose skills for each task by hand during the test, repeat it with the agent choosing. The [AI evals guide](/guides/ai-evals-short-guide) covers graders, and the guide to [agent variation](/guides/controlled-variation-agent-nondeterminism) covers repeated runs.

## What these studies leave open

- Whether skills save working developers time. The direct tests here use benchmarks or simulated users.
- Whether packaging the same components as a plugin improves results.
- How much history a personalized skill needs, and whether it holds up over months or across projects.
- How long a measured gain lasts. Effects varied by model, and in the web study a skill's result on one model barely predicted its result on another.

## Supporting notes and related guides

- [Personalized coding skills](/guides/skills-plugins-impact/personalized-skills-paper): results from 13 developers in the August and October versions
- [Fifteen related studies](/guides/skills-plugins-impact/adjacent-literature): agent skills, memory and tool use
- [Skill, MCP and plugin standards](/guides/skills-plugins-impact/ecosystem-evidence): what they leave to you, plus tool, cost and security studies
- [When not to use a skill](/guides/when-not-to-use-a-skill): alternatives such as scripts, hooks and tests
- [Skill pre-install checklist](/guides/so-you-found-a-skill-checklist): what to review before you install one
