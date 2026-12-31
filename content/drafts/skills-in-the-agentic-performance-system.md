---
title: Skills in the agentic performance system
type: Guide concept
family: concept
last_verified: 2026-12-22
---

# Skills in the agentic performance system

*The same set of skills raised one agent's pass rate by 26 points and another's by 4. When your results disappoint, the skill file is one of seven places to look.*

A skill does nothing until something runs it. A model has to read it. A harness has to find it, load it and give it tools; that's the software around the model, such as Claude Code or Codex. The data, the permissions and the computer it runs on all shape the result too.

[SkillsBench](https://arxiv.org/abs/2602.12670) measured how much the rest of the system matters. It ran 87 tasks, with and without matching skills, on 18 combinations of model and harness. Skills helped every combination, and the average pass rate rose from 33.9% to 50.5%. The size of the gain depended on the setup.

```diagram
{
  "kind": "bars",
  "title": "The same skills were worth more in some setups",
  "measure": "Percentage points that skills added to the pass rate, for eight of the 18 setups",
  "bars": [
    { "label": "GLM 5.1 in OpenHands (largest gain)", "value": 25.7, "display": "+25.7", "tone": "accent" },
    { "label": "Gemini 3.1 Pro in Gemini CLI", "value": 24.8, "display": "+24.8", "tone": "ready" },
    { "label": "Gemini 3.1 Pro in OpenHands", "value": 19, "display": "+19.0", "tone": "ready" },
    { "label": "GPT-5.5 in Codex", "value": 19.7, "display": "+19.7", "tone": "neutral" },
    { "label": "GPT-5.5 in OpenHands", "value": 15.8, "display": "+15.8", "tone": "neutral" },
    { "label": "Opus 4.7 in Claude Code", "value": 18.2, "display": "+18.2", "tone": "ready" },
    { "label": "Opus 4.7 in OpenHands", "value": 11.1, "display": "+11.1", "tone": "ready" },
    { "label": "Gemini 3.1 Flash Lite in OpenHands (smallest gain)", "value": 4.1, "display": "+4.1", "tone": "accent" }
  ],
  "caption": "Tasks and skills were the same in every row. Each pass rate behind these gains is uncertain by up to about 6 points, by the paper's own method. The chart doesn't show which differences between two rows are statistically significant.",
  "source": { "label": "SkillsBench v4, table 2", "href": "https://arxiv.org/html/2602.12670v4" }
}
```

The computer alone can move a score. Anthropic ran one Claude model in one harness on the same Terminal-Bench 2.0 tasks and changed only the memory and CPU limits. Results differed by [6 percentage points](https://www.anthropic.com/research/infrastructure-noise) between the tightest and loosest settings (p < 0.01). On SWE-bench, five times the baseline memory added 1.54 points.

So a good result belongs to the whole setup that produced it. A skill that worked for its author still has to be tested with your model, harness, tools and data.

## The seven levers of agentic performance

A lever is something your team can change. Each of these answers one question.

| Lever | The question | What you can change |
| --- | --- | --- |
| Purpose | What does good look like? | The job, user, scope, success criteria, output format, risk, autonomy and human role |
| Intelligence | Which model can do this work? | Provider, model, version, input types, reasoning effort, sampling and context limits |
| Guidance | What method should it follow? | System instructions, prompts, skills, examples, policies, schemas and checklists |
| Grounding | What should it know right now? | Source data, retrieval, metadata, freshness, lineage and memory |
| Action | What can it see, use or change? | Tools, APIs, connectors, plugins, MCP servers, permissions and the software being operated |
| Execution | How does the work run? | Harness, runtime, routing, state, retries, checkpoints, infrastructure and recovery |
| Assurance | How do we know, and how do we improve? | Evals, graders, traces, monitoring, feedback, guardrails, change control and ownership |

The seven levers are this library's own framework. Anthropic describes an agent as [four parts](https://www.anthropic.com/research/trustworthy-agents) (model, harness, tools and environment) and says its behavior depends on all of them working together. We add purpose, guidance, grounding and assurance as separate levers because teams change them separately.

Skills sit in Guidance. Their reference files reach into Grounding, and their scripts and tool instructions reach into Action. That still leaves plenty they can't fix. A careful skill won't correct stale data, and a stronger model can't follow a skill the harness never loaded.

![A lever frame with seven named levers in order: Purpose, Intelligence, Guidance, Grounding, Action, Execution and Assurance. A skill book is clipped to the Guidance lever, and a cutaway below shows two rods running from it: its reference files connect to Grounding and its scripts connect to Action.](/guides/visuals/seven-levers.webp "A skill sits on one lever and reaches into two more. The other four need their own fixes.")

## Start from the failure you can see

Find the closest row and inspect those levers before you rewrite the skill.

| What you see | Where to look first |
| --- | --- |
| The result solves the wrong problem | Purpose, then Guidance |
| The skill doesn't trigger, or triggers on unrelated work | Guidance (the description), how the harness selects skills, and your test prompts |
| Required steps or output fields are skipped | Guidance, model settings, structured output and verification |
| Claims are stale, unsupported or shouldn't be visible to this user | Grounding: the data pipeline, retrieval and permissions |
| The agent picks the wrong tool or sends bad arguments | Action: tool descriptions, and how well the model works with that tool |
| A tool call succeeds but the real outcome is wrong | Action (check the end state), the downstream software, and the grader |
| The run loops, forgets or stops early | Execution: state, context management and stop conditions |
| Results vary widely between repeats | Model settings, the mix of inputs, the environment, and tests with repeated trials |
| A benchmark gain disappears in production | How realistic the tests are, and differences in harness, runtime and data |
| Reviewers keep correcting the same thing | Purpose (the criteria), the skill's procedure, regression tests and ownership |

## What a skill adds, and where it can fail

An [Agent Skill](https://agentskills.io/home) is a folder with a `SKILL.md` file and, optionally, scripts, references and other files. The agent starts with only the name and description. It [loads the instructions](https://agentskills.io/specification) when a task calls for the skill, and opens the supporting files as it needs them. OpenAI's API describes skills in similar terms, as [versioned bundles](https://developers.openai.com/api/docs/guides/tools-skills) with a `SKILL.md` manifest.

```diagram
{
  "kind": "compare",
  "title": "A skill supplies the method and relies on everything else",
  "columns": [
    {
      "label": "What a skill supplies",
      "tone": "ready",
      "items": [
        "Expert knowledge when the task needs it",
        "A method written as steps, decisions and handoffs",
        "Rules for when to use each tool or reference",
        "Templates and scripts for repeatable output",
        "Checks to complete before finishing"
      ]
    },
    {
      "label": "What comes from elsewhere",
      "tone": "neutral",
      "items": [
        "The model's abilities",
        "The harness that manages turns, tools and state",
        "Correct and current source data",
        "Sign-in and permission for outside systems",
        "Evals, monitoring and governance"
      ]
    }
  ],
  "caption": "A skill can tell the agent how to use the parts on the right. It can't remove their limits."
}
```

A skill has to get through five steps, and each one needs its own test. A better answer on one run doesn't show which of them worked.

```diagram
{
  "kind": "flow",
  "title": "Discover → select → load → execute → verify",
  "steps": [
    { "label": "Discover", "detail": "Is the skill installed, and does the agent list it?" },
    { "label": "Select", "detail": "Is it chosen for the right requests and left alone for the rest?", "tone": "accent" },
    { "label": "Load", "detail": "Did the full instructions and the files it needs reach the model?" },
    { "label": "Execute", "detail": "Were the steps, branches and scripts followed?" },
    { "label": "Verify", "detail": "Does the real end state match what was promised?" }
  ],
  "caption": "The Agent Skills documentation names three stages: discovery, activation and execution. This library splits activation in two and adds verification, because each can fail while the others work.",
  "source": { "label": "Agent Skills overview", "href": "https://agentskills.io/home" }
}
```

Skills can also make results worse. In SkillsBench, [13 of 87 tasks](https://arxiv.org/html/2602.12670v4) scored lower with skills. The authors found skills that prescribed a needlessly heavy process, replaced a better default approach, or sent the agent to a solver it couldn't debug. More wasn't better either: tasks with two or three skills gained 19.0 points, and tasks with four or more gained 10.1.

In your own skills, look for a description that triggers too often or too rarely, instructions that conflict with higher-priority rules, examples that set the wrong pattern, and references that have gone stale.

## What to settle for the other levers

### Purpose: write a promise you can test

“Summarize meeting notes” names a capability. “Prepare a client follow-up with decisions, named owners, dates, open questions and no unsupported commitments, for an account manager to approve” can be tested.

Write down who uses the output, what goes in and comes out, which cases are out of scope or risky, which facts need a source, when the agent must ask or stop, and who reviews the result.

Then decide which qualities matter most: finishing the task, being correct, staying consistent across runs, respecting permissions, finishing on time, or being easy for a person to check. They conflict at times. A very cautious workflow can be too slow to help, and a highly autonomous one can make its mistakes harder to catch.

### Intelligence: test a configuration

Pick the model version, reasoning effort, sampling, context limits, region, data terms and fallback, and test that combination. Version and settings can matter as much as the model family.

Leaderboards help you find candidates. Anthropic's advice is to be skeptical of agent leaderboard gaps [below three points](https://www.anthropic.com/research/infrastructure-noise) until the test setups are documented and matched. When you compare models yourself, keep everything else fixed, run several trials, and score the qualities you chose above.

### Grounding: supply the right evidence

Retrieval-augmented generation (RAG) fetches passages from an outside collection and puts them in front of the model, an approach [published in 2020](https://papers.neurips.cc/paper/2020/file/6b493230205f780e1bc26945df7481e5-Paper.pdf). The answer depends on every stage before it. Microsoft's [RAG design guide](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-solution-design-and-evaluation-guide) covers test queries, splitting documents into chunks, metadata, embeddings, search and evaluation, and recommends evaluating each step separately. Ask the ordinary data questions too: who owns the source, how fresh and complete it is, who may see it, and how errors get corrected or deleted.

RAG and memory do different jobs. Retrieval brings in evidence for the task at hand. Working state carries plans and tool results through one run. Longer-term memory keeps selected facts across sessions, where they can go out of date. Something then has to choose which of these the model sees on each turn.

Adding more can hurt. Anthropic reports that a model's recall [declines as context grows](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) and recommends the smallest set of useful information that gets the job done.

### Action: make tools hard to misuse

An agent needs to know what a tool does, when to use it, what each argument means, how it can fail and how to confirm that it worked. Anthropic says it spent [more time on tools](https://www.anthropic.com/research/building-effective-agents) than on the overall prompt when it built its SWE-bench agent. Requiring absolute file paths, for example, stopped the errors its model had been making with relative ones. Its [tool-writing guide](https://www.anthropic.com/research/writing-tools-for-agents) shows how to evaluate tools and improve their descriptions.

The software on the other end matters as well. Stable APIs with precise schemas, clear errors, and writes that can be safely repeated or undone are easier to use reliably than a screen that keeps changing.

For actions with consequences, grant the least access that works, show a preview, ask for confirmation, keep a log and plan for recovery. Afterward, check the record, file, message or reservation itself, because a tool can report success when the outcome is wrong.

These terms get mixed up, and each one solves only part of the problem.

| Term | What it does | What it doesn't guarantee |
| --- | --- | --- |
| Tool | Gives the agent one thing it can call to read, compute or act | A complete workflow, or a correct result |
| Connector or plugin | Packages integrations for a product; the meaning varies by platform | That it works on other platforms |
| MCP | Standardizes how a host application connects to servers that offer resources, tools and prompts | The data, the business process or the authorization policy |
| RAG | Retrieves outside evidence into the model's context | Memory, a clean knowledge base or factual answers |
| Memory | Keeps selected state across steps or sessions | That the state is current, relevant or safe to use |

With MCP, the [host application](https://modelcontextprotocol.io/specification/2026-07-28/architecture) is still responsible for consent, authorization, security policy and combining context.

### Execution: start with the simplest design

The harness handles planning, tool calls, state, retries, stopping and handing work back to a person. A fixed workflow suits a path you already know, and is easier to audit. An agent suits work where the path has to be found along the way. [Anthropic](https://www.anthropic.com/research/building-effective-agents) and [Microsoft](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns) both advise using the least complexity that meets the need, since extra agents add delay, cost and new ways to fail.

Design the environment too. Pin dependencies, set time and memory limits deliberately, start each trial from a clean state, and keep test conditions close to production.

### Assurance: check the outcome and the path

Grade the real end state as well as the final message. Anthropic's example is a travel agent that says a flight is booked when [no reservation exists](https://www.anthropic.com/research/demystifying-evals-for-ai-agents). Look at the trace too, which is the record of what the agent did, because a correct result can come from an unsafe or wasteful path. OpenAI recommends [using traces](https://developers.openai.com/api/docs/guides/agent-evals) to see where a run went wrong, then turning those failures into repeatable tests.

Check the test itself before you blame the agent. Claude Opus 4.5 first scored 42% on a benchmark called CORE-Bench. After fixes to grading errors and unclear tasks, and with a less restrictive harness, it scored [95%](https://www.anthropic.com/research/demystifying-evals-for-ai-agents).

Finally, name an owner who reviews incidents, permissions, data and model changes, and who can retire the workflow.

## Settle the trust questions first

Security, privacy, identity, governance, accessibility and human oversight apply to all seven levers. Answer these before you build, because the answers change the data, tools and tests you need.

- Whose identity and authority does the agent use?
- Which data and actions are allowed for this user and this task?
- Which actions can be undone, and which have consequences or are visible outside the team?
- Where is approval required, and does the reviewer see enough evidence to decide?
- How will you handle prompt injection (hidden instructions in content the agent reads), untrusted tool output and data leaks?
- What is logged, kept, redacted or disclosed?
- How are incidents, appeals, corrections and shutdown handled, and who is accountable?

NIST's [AI Risk Management Framework](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) treats governance the same way, as a function that runs through all the others for the life of the system. Its [Generative AI Profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence) applies the framework to generative AI.

## Improve one lever at a time

1. Write the task contract: user, inputs, outcome, acceptance criteria, reviewer, risk and stop conditions.
2. Record the baseline: model and version, settings, instructions, skill version, tools, data snapshot, harness version, permissions and runtime limits.
3. Build a small test set from real examples, edge cases and known failures. Anthropic calls [20 to 50 tasks](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) a great start; you'll need more as the improvements get smaller.
4. Run each task several times. One success can hide an unstable workflow.
5. Save the outcome and the trace, with time, tool use, retries and human corrections.
6. Sort the failures by lever, using the table above.
7. Change one lever and keep the rest fixed, so you know what made the difference.
8. Rerun the hard cases, and everything that used to pass.
9. Release gradually, compare production with your test setup, and keep a rollback ready.
10. Add each new failure to the test set, and write down why you made the change.

Some variation will remain. Accept it in wording and approach, and rule it out in facts, policy, required fields and changes to other systems.

## Measure what the skill itself adds

Run the same workflow [with and without the skill](https://agentskills.io/skill-creation/evaluating-skills) and keep everything else fixed. Then answer these questions.

- When the skill loaded, was it relevant? (This is selection precision.)
- When the skill was relevant, did it load? (This is selection recall.)
- Were the required steps, branches and checks followed?
- Do experts or objective checks prefer the result, and for the right reasons?
- Does the improvement hold across different wording, inputs, users and repeated runs?
- Did the choice of sources, tool use and permissions improve?
- Did it add errors, unneeded context, loops or conflicts?
- Can someone else understand, test, update and roll it back?

Record cost from the first run, and optimize it once quality is good enough. Count input, cached, reasoning and output tokens, model and tool calls, storage and infrastructure, retries, waiting time, human review and rework. Compare the cost of each accepted result, since a cheap run that needs redoing isn't cheap. A skill can lower that figure through fewer corrections and reusable scripts, or raise it with extra context, tool calls and checks.

## How firm this evidence is

SkillsBench is a preprint, last revised in June 2026. It covers command-line tasks and gives each one a matching skill, so an agent choosing from a large collection may gain less. Most of the design advice comes from vendors describing their own systems. The seven levers are this library's way to organize a diagnosis. They haven't been validated as a scoring method.

## Sources and related guides

- [SkillsBench paper](https://arxiv.org/abs/2602.12670), for skill gains by model and harness
- [Infrastructure noise study](https://www.anthropic.com/research/infrastructure-noise), for the effect of memory and CPU limits
- [Performance source library](/guides/agentic-performance-source-library), an annotated reading list organized around these levers
- [How much rigor a skill needs](/guides/spectrum-of-skill-sophistication), for matching checks to the stakes
- [Controlled variation guide](/guides/controlled-variation-agent-nondeterminism), on results that change between runs
- [Skills efficacy review](/guides/skills-plugins-impact), for more research on when skills help
