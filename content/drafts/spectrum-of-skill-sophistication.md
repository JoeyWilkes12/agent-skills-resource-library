---
title: How much rigor a skill needs
type: Guide concept
family: concept
last_verified: 2026-12-22
---

# How much rigor a skill needs

*A skill you check yourself can stay a quick draft. Once other people rely on it, or it acts on live systems, it needs tests, records and an owner.*

Someone in operations writes a skill that turns messy meeting notes into a client follow-up. It works on the first few examples, and nobody has to start from a blank page any more. If the author reads every draft before it goes out, that may be all the engineering it needs.

Then a colleague words the request differently. Someone connects the calendar and the CRM. The model is updated, and a manager asks whether the skill can handle every customer summary. The file is the same, but people now expect much more of it, and a few good examples can't tell you whether it will hold up.

The picture draws this spectrum of skill sophistication as a tightrope. The walker balances speed against rigor, and the seven warning signs mark what can go wrong on the way across.

![Illustration titled Agentic AI Skills: Easy to Build, Hard to Make Reliable. A person walks a tightrope from a green Easy to Start sign to a blue Hard to Make Reliable sign, holding a pole marked speed and rigor. Seven warning signs hang under the rope. Below it stands a three-layer pyramid: computer science foundations, data science foundations and the agentic execution layer.](/guides/spectrum-of-skill-sophistication.jpeg "The left panel lists what makes a first draft easy, and the right panel lists what production use asks for. The pyramid under the rope holds the practices that get you from one to the other.")

## Rigor should match the promise

The speech bubble in the picture gives the rule: “the more dynamic the system, the more rigor is needed.” A skill gets more dynamic when it chooses its own steps, calls tools, remembers earlier work or has to run on several models.

Answer these questions for the way your skill is used today, and stop at the first yes.

```diagram
{
  "kind": "decision",
  "title": "Four levels, from personal assist to high-stakes work",
  "questions": [
    { "question": "Does it message customers, change records others depend on, or inform a decision with serious consequences for anyone?", "exit": { "when": "Yes", "outcome": "Level 4: high-stakes work", "tone": "accent" } },
    { "question": "Does it call tools, run code or keep context from earlier work?", "exit": { "when": "Yes", "outcome": "Level 3: tools, code or memory", "tone": "review" } },
    { "question": "Do other people use it?", "exit": { "when": "Yes", "outcome": "Level 2: shared helper", "tone": "neutral" } }
  ],
  "otherwise": { "outcome": "Level 1: a personal assist, with every result checked", "tone": "ready" },
  "caption": "The four levels are this library's own working categories. A skill can move up without anyone editing it: the same meeting-notes skill is level 1 when it drafts for its author and level 4 when it writes to every customer."
}
```

Each level keeps what the earlier ones needed and adds to it.

| Level | Have this from the start | Add this as use grows |
| --- | --- | --- |
| 1. Personal assist | Clear instructions, a narrow purpose and a person who checks every result | More examples, once the task recurs or its scope changes |
| 2. Shared helper | Representative requests, feedback from reviewers and a clear answer to when the skill should run | Tests across different wording, users and working conditions |
| 3. Tools, code or memory | Approved permissions, a repeatable environment, checks on the important paths and a recovery plan | Logs, a named maintainer and tested changes before each release |
| 4. High-stakes work | Clear limits, a way to escalate and a person accountable for review | Ongoing evaluation and monitoring, checks on each model and provider you use, and a named team responsible for improvement |

The blue panel on the right of the picture, “Production-Grade Reliability,” describes level 4: evaluation, observability with feedback loops, reproducible code and environments, maintenance, and reliability across models and providers. A level 1 skill can do without most of it.

## What a fast first draft is good for

The green panel on the left explains why so many people begin here. Skill creators make starting easy, a prompt-only skill can look useful quickly, sharing is fast, and simple demos produce early wins. It also lets the people who know the work shape the skill. A recruiter can say what belongs in a candidate brief, and a support lead can say what keeps a reply calm, before anyone commits to a software project.

A demo flatters a skill, though. It uses a handful of examples, and the author is nearby to catch a weak result. The [SkillsBench study](https://arxiv.org/abs/2602.12670) suggests the expert's part matters. Across its 87 tasks, expert-curated skills raised the average pass rate from 33.9% to 50.5%. When agents wrote their own skills with a skill creator and used them unedited, the pass rate fell 8.1 to 11.5 percentage points below using no skill at all, in the [three setups tested](https://arxiv.org/html/2602.12670v4). Weak instructions weren't the only cause: in most of the runs the authors audited, the agent never opened the skill it had written.

So let a skill creator produce the first version, then have someone who knows the work correct it against real examples. The [Agent Skills documentation](https://agentskills.io/skill-creation/best-practices) warns that skills generated without domain expertise come out vague and generic.

The gold badge in the corner, “High Risk / High Reward,” is about reach. A dependable skill spreads good judgment and saves rework. The risk comes when a skill is given a bigger job than its evidence supports.

## Professional use creates more handoffs

Think of a relay race with the skill as the baton. It passes from the author to the mechanism that finds it, the model that decides to use it, the tools it calls, the runtime that supplies context, and the people who word the request. The seven warning signs mark the places where it gets dropped. A single failure can involve several of them.

| Warning sign | What goes wrong | What to check first |
| --- | --- | --- |
| Tool not found | A file, integration, permission or service is missing when the skill runs | Remove the tool on purpose. The agent should say so and use a fallback, without failing silently or guessing |
| Skill not selected | The agent never finds the skill, or decides another instruction fits better | Try [about 20 realistic requests](https://agentskills.io/skill-creation/optimizing-descriptions), half that should trigger the skill and half that shouldn't |
| Prompt variability | People leave out context, use unfamiliar terms or frame the same task differently | Collect real requests from different teams, such as sales, legal and support |
| Nondeterministic output | Similar requests produce different wording, reasoning or choices | Decide which differences are acceptable, then run each test several times |
| Model and provider differences | Models vary in capability, tool use, context handling and safety behavior | Test on [every model you'll use](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) |
| Memory and runtime complexity | Earlier conversations, tool results, timing and stored state change what the agent sees | Test from a clean session, then again with outdated or irrelevant context present |
| Semantic variability in user language | “Make this client-ready” and “write a recap” may mean the same thing, or may not | Write down what each phrase should produce and when the agent should ask |

Repeated runs deserve more attention than they usually get in a demo. As [Anthropic's eval guide](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) works out, an agent that succeeds at a task 75% of the time has only about a 42% chance of doing it three times in a row.

## Build from the bottom of the pyramid

The picture stacks three sets of practices under the rope. Each one is hard to run well without the one below it.

```diagram
{
  "kind": "layers",
  "title": "Each layer supports the one above it",
  "axis": { "from": "What people see working", "to": "What to put in place first" },
  "layers": [
    { "label": "Agentic execution", "detail": "Can it carry out the whole task? Tools, runtime, memory as state, orchestration.", "tone": "accent" },
    { "label": "Data science foundations", "detail": "Is it helping, for whom, and where does it fall short? Evaluation, human feedback, observability, analysis of unstructured inputs.", "tone": "ready" },
    { "label": "Computer science foundations", "detail": "Can we recreate the run that worked? Version pinning, lockfiles, testing, reproducibility.", "tone": "neutral" }
  ],
  "caption": "The three layers and the practices in them come from the picture. The questions are this library's reading of what each layer is for."
}
```

### Computer science makes conditions repeatable

A skill that includes code can work on the author's computer and fail after a library update nobody asked for. Version pinning names the version of a dependency to use. A lockfile records the exact set that was installed, so you can test that set and keep using it. The [npm lockfile](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/), for instance, exists so that teammates and deployments install identical dependencies. Skills can be pinned too: OpenAI's API lets a request [name a skill version](https://developers.openai.com/api/docs/guides/tools-skills) instead of taking the latest upload.

Tests do the same job for behavior. Check that the right skill is selected for a few typical requests, that a missing tool leads to a safe response, and that an edit still produces an acceptable draft. Passing won't prove the skill can handle every situation. It will tell you when something important has changed.

Before other people depend on the skill, agree on who can change it, what gets checked before a change reaches users, and how to roll one back.

### Data science turns use into evidence

You can begin without a dashboard or advanced statistics. Collect real requests, then ask people who know the work to mark each result as useful, incomplete, unsafe or off target, and to say why. They need to define “good” themselves, because an executive update, a customer reply and a legally cautious summary call for different judgment.

Run each case [with and without the skill](https://agentskills.io/skill-creation/evaluating-skills) so you know what the skill itself added. Two or three cases are enough for a first look. For a proper test set, Anthropic suggests [20 to 50 tasks](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) drawn from real failures. As it grows, keep the cases you use to improve the skill apart from the ones that check whether the improvement holds.

“Unstructured inputs” in the picture means the language people really type: abbreviations, partial questions, industry terms and requests that assume shared context. Make sure your cases include it.

Observability means being able to see what a run received, which skill and tools it used, what it produced and where it stopped. That record lets you fix recurring problems instead of the few failures people happen to remember.

### Agentic execution adds useful moving parts

Tools let an agent look things up or create a draft in another system. The runtime provides those tools and keeps the work going. Memory carries information between steps or sessions, and orchestration decides the order of work and when to ask for help. Every one of these makes the skill more useful and gives it another way to fail, so add them after the lower layers are in place.

If a skill has side effects, decide who is allowed to start it. In Claude Code, a skill marked `disable-model-invocation: true` runs [only when a person calls it](https://code.claude.com/docs/en/skills), which suits deployments and anything that sends a message.

## Move up one level at a time

The goal written in the picture is to “move from quick wins to trustworthy systems that scale.” For one skill, that comes down to six steps.

1. Write one sentence that says what the skill promises, and to whom.
2. Find its level with the questions above, based on how people use it now.
3. Collect real requests, including some that went badly.
4. Decide which results a person must check before they're used.
5. Record what you tested: the model, the skill version, its tools and its dependencies.
6. Compare what you have with the table for your level, and close the biggest gap before you give more people access.

Repeat this when the audience, the tools or the model changes.

## Sources and related guides

- [SkillsBench, version 4](https://arxiv.org/abs/2602.12670), a preprint from June 2026 that supplies tasks with matching skills, so everyday results may be lower
- Agent Skills documentation on [testing descriptions](https://agentskills.io/skill-creation/optimizing-descriptions) and [evaluating output](https://agentskills.io/skill-creation/evaluating-skills)
- [Anthropic on agent evals](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), for repeated trials and starting a test set
- [The seven-lever guide](/guides/skills-in-the-agentic-performance-system), for finding which part of a workflow is failing
- [When not to use a skill](/guides/when-not-to-use-a-skill), if you're still deciding whether to write one
- [AI evals guide](/guides/ai-evals-short-guide), for building the test set
