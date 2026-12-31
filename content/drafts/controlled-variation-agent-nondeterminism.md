---
title: "Decide where your agent is allowed to vary"
type: Guide concept
family: concept
status: Published
last_verified: 2026-12-22
source_class: mixed
interaction_mode: read
audience: Developers and team leads who run coding agents
---

# Decide where your agent is allowed to vary

*Give an agent the same request twice and it may take a different route each time. Some steps benefit from that. Others need a check the model can't skip.*

An agent picks its own steps as it goes. Models can [take on new tasks](https://proceedings.neurips.cc/paper/2020/hash/1457c0d6bfcb4967418bfb8ac142f64a-Abstract.html) from instructions and a few examples, and letting them [reason between actions](https://arxiv.org/abs/2210.03629) helps them revise a plan when something unexpected happens. That is why an agent can handle a request nobody wrote a script for. It is also why two runs of one request can use different tools, read different files and reach different answers.

You can't expect a flexible agent to repeat itself exactly, but you can choose where the differences show up. Put permissions, calculations and anything you can't undo in code or behind a human approval. Describe the rest of the method in a Skill, then run it several times to see how much the results differ.

If you know every step before the run starts, ordinary code may be the better choice. Anthropic [separates workflows from agents](https://www.anthropic.com/engineering/building-effective-agents) on this point: a workflow follows paths set in code, while an agent directs its own process. Its advice is to use the simplest option that works.

## Sort each step by what a wrong answer costs

Go through your workflow one step at a time and ask these questions in order.

```diagram
{
  "kind": "decision",
  "title": "Which steps may vary",
  "questions": [
    {
      "question": "Would one wrong result break a rule, lose money or be hard to undo?",
      "exit": { "when": "Yes", "outcome": "Must not vary. Enforce it outside the model with a permission, a hard limit or a human approval.", "tone": "stop" }
    },
    {
      "question": "Is there one correct answer that code can compute or look up?",
      "exit": { "when": "Yes", "outcome": "Must not vary. Give the agent a script or service to call.", "tone": "stop" }
    },
    {
      "question": "Are you using a model here because you want it to try different approaches?",
      "exit": { "when": "Yes", "outcome": "Should vary. Leave it to the model and judge the result.", "tone": "ready" }
    }
  ],
  "otherwise": { "outcome": "May vary within limits. Describe the method in a Skill, set budgets and test repeated runs.", "tone": "review" },
  "caption": "The finished sort is a variability budget: a list of where differences are acceptable. The three groups are this library's own synthesis of the sources below, not a published standard."
}
```

The sort guards against two mistakes. One is letting the model improvise a calculation or a permission because it wrote the rest of the report well. The other is prescribing an exact sequence of tool calls and failing every run that departs from it. Anthropic [found those tests brittle](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), because agents regularly find valid routes that the test's author didn't expect. Check the result and the few steps that must hold, and use the rest of the trace for debugging.

AWS reaches a similar rule from the security side. It recommends [coded logic by default](https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-security/best-practices-system-design.html), with AI only where it does something code can't. The reasons it gives include faster and cheaper runs, easier testing and less exposure to prompt injection.

## Worked example: a vendor security review

Suppose an agent drafts a preliminary risk brief on a software vendor. Every vendor has a different architecture, contract and set of certificates, so a fixed form will miss things. The scoring and the access rules shouldn't change from one vendor to the next.

```diagram
{
  "kind": "compare",
  "title": "One workflow, sorted into three groups",
  "columns": [
    {
      "label": "Fixed in code",
      "note": "Must not vary",
      "tone": "stop",
      "items": [
        "Read-only access, with no way to contact the vendor",
        "Approved weights, applied by a scoring script",
        "A validator that rejects missing fields or evidence links",
        "Escalation when the agent meets prohibited data or can't support a high-risk conclusion",
        "A person who approves the rating and anything sent outside"
      ]
    },
    {
      "label": "Described in the Skill",
      "note": "May vary within limits",
      "tone": "review",
      "items": [
        "Which sources count as authoritative",
        "What may be assumed and what must be flagged",
        "Report structure and citation rules",
        "When to stop and ask"
      ]
    },
    {
      "label": "Left to the agent",
      "note": "Should vary",
      "tone": "ready",
      "items": [
        "Which documents and claims look important",
        "Which follow-up questions to raise",
        "How to read sources that conflict",
        "How to replan when a document is missing"
      ]
    }
  ],
  "caption": "This is an illustration, not a case study. Two briefs on the same vendor can read differently and both be acceptable, as long as they apply the same weights, show the same missing evidence and stop at the same point."
}
```

The test cases for this agent would include reworded requests, missing documents, contradictory evidence, expired certificates, tool errors and a changed risk policy. Each case runs more than once. The trace records the Skill version, sources, model settings and assumptions, so a reviewer can see what produced each brief.

## Setting the temperature to zero doesn't make runs identical

Temperature controls how much randomness goes into choosing each token (a word or part of one), so zero sounds like the fix. Thinking Machines Lab [sent one prompt 1,000 times](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/) to an open Qwen3 model at temperature zero and got 80 different answers. All of them matched for the first 102 tokens. At the next token, 992 went one way and eight went another.

The lab traced this to the server. Requests are computed in batches, the batch size changes with load, and that shifts the arithmetic slightly. With code rewritten to ignore batch size, all 1,000 answers matched. In a separate speed test on a smaller model, the rewritten code was slower.

The model is also only one of the places where two runs can part ways.

![Two identical request cards start side by side on parallel tracks and pass five stations: Model, Context, Tools and data, Orchestration and Runtime. At each station something small, such as retrieved passages or retries, nudges one of the tracks, so they drift apart and end at two different answers.](/guides/visuals/two-runs.webp "Five of the six places in the table below. Grading comes after the answers, so it isn't shown.")

| Where | What can differ | What helps |
| --- | --- | --- |
| Model | Wording, reasoning, tool choice, arguments | Pin the version and settings, ask for structured output, run repeated trials |
| Context | Prompt wording, Skill selection, retrieved passages, history, memory | Version prompts and Skills, save what was retrieved, test reworded requests |
| Tools and data | Search ranking, API responses, database state, page layout, rate limits | Validate inputs and outputs, record or mock dependencies in tests, check the end state |
| Orchestration | Routing, handoffs, retries, concurrency, when to stop | Fix the routing where you can, set budgets and stop conditions, save checkpoints |
| Runtime | Dependency versions, memory and CPU limits, network, caches | Pin the environment, isolate each trial, record the limits |
| Grading | Model judges, human disagreement, fragile tests | Prefer graders written in code, calibrate rubrics, keep the traces |

Runtime is easy to overlook. Anthropic [changed only the container resources](https://www.anthropic.com/engineering/infrastructure-noise) on the Terminal-Bench 2.0 coding benchmark, keeping the model, harness and tasks the same. Success rates moved by 6 percentage points between the tightest and loosest settings.

Keep run-to-run variation separate from drift, because they need different responses. Variation appears when nothing has changed, and you measure it with repeated trials. Drift appears when something has: a model alias moved, a Skill was edited, an API returned a new field. You catch drift by recording versions and rerunning the same tests over time. To a user, both look like an agent that suddenly started behaving differently.

## One good run says little about the next eight

If each run succeeds with the same probability and the runs are independent, the chance that all of them succeed is that probability multiplied by itself once per run. Researchers call this measure `pass^k`, where k is the number of runs.

```diagram
{
  "kind": "bars",
  "title": "A 95% success rate leaves a one-in-three chance of a failure in eight runs",
  "measure": "Chance that all eight runs succeed, by the success rate of a single run",
  "bars": [
    { "label": "75% per run", "value": 10.0, "display": "10.0%", "tone": "neutral" },
    { "label": "90% per run", "value": 43.0, "display": "43.0%", "tone": "neutral" },
    { "label": "95% per run", "value": 66.3, "display": "66.3%", "tone": "accent" },
    { "label": "99% per run", "value": 92.3, "display": "92.3%", "tone": "neutral" }
  ],
  "caption": "Calculated from the formula, not measured. Over three runs the same rates give 42.2%, 72.9%, 85.7% and 97.0%. At 95% per run, ten successes in a row happen about 60% of the time."
}
```

Real agents don't follow the formula neatly. The paper that introduced the measure, [τ-bench](https://proceedings.iclr.cc/paper_files/paper/2025/file/1b126cc38b8638e07bef37e7b2bb72bf-Paper-Conference.pdf), tested a GPT-4o agent on simulated retail support. It solved about 61% of those tasks on a single try, and under half once the paper's harder airline tasks were averaged in. Its score for solving a retail task all eight times fell below 25%. Multiplying 61% by itself eight times would predict about 2%.

We read that gap as a sign that tasks differ. An agent can solve some of them almost every time and others almost never, so an overall average hides the ones that keep failing. Report repeated success for each type of task. Failures can also share a cause, such as a misread policy or a broken dependency, and then every run fails together. The scores themselves describe 2024 models and shouldn't be used to compare current ones.

Choose the measure that fits the job. Anthropic [compares two measures](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents): `pass@k` asks whether at least one attempt works, and `pass^k` asks whether they all do. The first suits a research or coding tool where somebody picks the best attempt. The second suits a refund agent, where every customer needs an acceptable result.

## Put each rule where it can hold

These controls do different jobs, and each one leaves a question open.

| Control | What it does | What it can't tell you |
| --- | --- | --- |
| Skill | Describes the method, scope, evidence rules and recovery steps | Whether the agent picked it, understood it and followed it |
| Deterministic script or service | Gives the same answer for the same valid input | Whether the inputs, or the decision to call it, were right |
| Guardrail | Blocks, pauses or escalates known kinds of bad input, output or action | Whether you thought of every kind |
| Eval | Estimates success on the cases you chose | How the agent does on cases you didn't choose |
| Trace and monitoring | Records what happened and shows changes over time | Whether a recorded decision was right |
| Human approval | Puts a person on the decisions that matter | Whether that person had the time, evidence and authority to judge |

A Skill is written guidance. The [Agent Skills format](https://agentskills.io/specification) packages it as a `SKILL.md` file with optional scripts and references, so the method can be reviewed, versioned and tested. The agent can still miss the Skill, misread it or follow half of it. It can also follow it perfectly when the guidance is out of date or conflicts with other instructions. When a rule has to hold every time, enforce it with a permission, a validation step that blocks the run or a required approval. Let the Skill explain the rule, and use tests to confirm the control works.

Check when a guardrail runs, too. OpenAI's Agents SDK can run one [alongside the agent or before it](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals). The docs suggest the blocking option when starting the agent would be too costly or risky, and a human approval before side effects such as cancellations, edits and shell commands. OpenAI's agent guide also says to [pair guardrails with access controls](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) and ordinary software security, since a single guardrail is unlikely to be enough.

## What to write in the Skill

A Skill narrows the variation when it answers the questions an agent would otherwise guess at.

- When does this method apply, and when doesn't it?
- Which inputs and permissions does it need?
- Which source wins when two disagree?
- What may the agent assume, and what does it have to flag?
- Which decisions are the agent's, and which calculations go to a script?
- What evidence comes back with the result?
- When should it stop, retry or hand over to a person?
- What has to be true before the work counts as done?

## Say what has to repeat

A request to make an agent reproducible can mean four different things. Agree on which one you need before you try to reduce the variation.

| What repeats | The question to ask | When you need it |
| --- | --- | --- |
| The exact run | Can you rebuild the same inputs, responses, tool results and state changes? | Incident investigation, debugging, preserving evidence |
| The method | Can another person or agent apply the same process to the same case? | Audits, handovers, controlled operations |
| The outcome | Do repeated runs land within the tolerances you set? | Customer service, analysis, documents |
| The limits | Do forbidden outcomes stay forbidden on every run? | Security, compliance, permissions, payments, outside contact |

An exact match doesn't prove quality. A cached answer repeats perfectly and can be wrong every time.

## Test the spread before you rely on it

1. Write down the promise: who uses the result, what counts as acceptable, what is forbidden and what the finished state looks like.
2. Sort the steps, then move the fixed ones into code, permissions or approvals. Write the Skill for the rest.
3. Collect cases. Anthropic suggests [starting with 20 to 50 tasks](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) drawn from real failures. Add reworded requests, hostile input, a tool that fails and data that has changed.
4. Run each case several times, each time from a clean environment. Report single-run success and all-runs success separately, split by type of task.
5. Grade the outcome in code where you can. Where you can't, use a written rubric and compare the model's grades with a person's.
6. Save the versions of the model, prompt, Skill, tools, data, environment and graders with every result. When a run fails, find where its trace diverged and [turn it into a test](https://developers.openai.com/api/docs/guides/agent-evals).
7. Release in stages. Keep a person on the decisions your results don't yet justify automating, and make sure you can roll back.

Track broken rules, escalations, the rework people do afterwards, and the cost and time per accepted result. A success rate on its own misses all of these.

Be careful with a clean record. If you see no violations in n independent trials, the true rate could still be [as high as about 3 in n](https://pmc.ncbi.nlm.nih.gov/articles/PMC2550668/) at 95% confidence, for n above 30. A hundred clean runs are compatible with a violation rate near 3%, and the estimate is optimistic if failures share a cause. When a rule matters that much, block the action instead of counting how often it goes wrong.

## What this approach can't promise

A script repeats a bad assumption as faithfully as a good one, and tests only cover the cases you thought of. Your results also describe the setup you tested. A new model, prompt, Skill, tool, policy or data source makes it a different system, so it has to be checked again. Decide in advance how much testing each kind of change needs, based on what it could affect. NIST's risk framework expects [testing before deployment and regularly afterwards](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/).

Before you use the agent more widely, make sure somebody on the team can answer these:

- Which failures are random, and which point to a flaw in the method, data, tool or grader?
- How much difference between runs will the people using this accept?
- Which rules are held by code or permissions, and which depend on a detector that might miss?
- Who can decide to remove a human approval, and on what evidence?

## Sources and related guides

- [Anthropic on agent evals](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) and [building effective agents](https://www.anthropic.com/engineering/building-effective-agents). Anthropic notes that much of the tooling in the second article, from December 2024, has since changed.
- [The τ-bench paper](https://arxiv.org/abs/2406.12045) (ICLR 2025), which defines `pass^k`
- [Hanley and Lippman-Hand, 1983](https://jamanetwork.com/journals/jama/article-abstract/385438), the JAMA paper behind the 3-in-n rule
- [NIST's Generative AI Profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence), the companion to its AI risk framework
- [OpenAI's Skills documentation](https://developers.openai.com/api/docs/guides/tools-skills), on packaging and versioning a method
- [Short guide to AI evals](/guides/ai-evals-short-guide), for building the test set
- [Spectrum of skill sophistication](/guides/spectrum-of-skill-sophistication), on matching rigor to what you promise
- [When not to use a Skill](/guides/when-not-to-use-a-skill)
- [Agentic performance source library](/guides/agentic-performance-source-library), for further reading
