---
title: Agentic performance source library
type: Annotated source list
family: reference
status: Published
last_verified: 2026-12-22
source_class: mixed
interaction_mode: read
audience: Developers and team leads who run coding agents
---

# Agentic performance source library

*About ninety sources on what makes AI agents work well, from specifications and papers to practitioner essays. Each has a note on what to open it for.*

An agent's results depend on far more than its model. The useful reading is spread across standards groups, cloud vendors, research labs and people who run these systems for a living, and some of it [changed in the four months](#what-changed-since-august-2026) between our last two checks.

If you're new to the subject, begin with the twelve-resource shelf. If you need backing for a specific claim, see [which source to cite](#which-source-to-cite-for-which-claim) and then the tables, which are grouped by publisher. We checked every link on December 22, 2026 and corrected the descriptions where a page had changed.

## A twelve-resource starting shelf

If you have an hour, read numbers 1, 2, 5 and 6, then the first half of number 10.

1. [Building effective agents](https://www.anthropic.com/research/building-effective-agents), from Anthropic. It separates fixed workflows from agents and argues for the simplest design that does the job. Anthropic notes that much of the tooling it describes has changed since December 2024.
2. [A practical guide to building agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), from OpenAI. Covers models, tools, instructions, orchestration and guardrails for a team's first agent.
3. [Agentic AI patterns](https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-patterns/agent-patterns.html), from AWS. Reusable building blocks based on three parts: perceive, reason and act.
4. [Agentic AI architecture guides](https://docs.cloud.google.com/architecture/agentic-ai-overview?hl=en), from Google Cloud. An index of design guides and reference architectures, from single agents to systems shared by many customers.
5. [AI agent orchestration patterns](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns), from Microsoft. Compares five ways to coordinate several agents and explains when one agent is enough.
6. [AAIF project list](https://github.com/aaif), from the Agentic AI Foundation. Shows which open projects the foundation hosts and the lifecycle stage of each.
7. [Agent Skills specification](https://agentskills.io/specification). The file format for packaging a method that an agent can load when it needs it.
8. [MCP architecture](https://modelcontextprotocol.io/specification/2026-07-28/architecture). Which responsibilities belong to hosts, clients and servers, including who handles consent.
9. [Effective context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents), from Anthropic. Treats the context window as a limited budget, covering instructions, tools, retrieval and history together.
10. [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), from Anthropic. Defines the vocabulary of agent testing: task, trial, grader, transcript and outcome.
11. [Evaluate agent workflows](https://developers.openai.com/api/docs/guides/agent-evals), from OpenAI. A short page on turning a failed trace into a repeatable test.
12. [What we learned from a year of building with LLMs, part I](https://www.oreilly.com/radar/what-we-learned-from-a-year-of-building-with-llms-part-i/), from O'Reilly Radar. Six practitioners on prompting, retrieval, workflows and monitoring in 2024.

## What changed since August 2026

We last checked these sources on August 20. If you cited any of the pages below before then, check your wording.

- OpenAI [shut down its hosted evals](https://developers.openai.com/api/docs/guides/evals) on November 30, 2026. The old documentation page is now a guide to moving your tests to Promptfoo.
- MCP's current specification is [version 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28/architecture). The 2025 version kept a session open with each server. The new one is stateless, so every request carries its own version and capabilities.
- The Agentic AI Foundation now [hosts ten projects](https://github.com/aaif), up from the five we listed. Agent Skills is one of them.
- NIST published a [draft of version 2.0](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.2400-101.ipd.pdf) of its AI risk framework on December 9, renamed the Super Intelligence Risk Management Framework. Comments are open until February 8, 2027. Until it's final, version 1.0 is the one to cite.
- AWS reorganized its AI security reference, and the page we used to list is gone. The AWS table links to its closest replacement.
- Four papers we had listed without a venue have one: Toolformer (NeurIPS 2023), OSWorld (NeurIPS 2024), τ-bench (ICLR 2025) and The Scaffold Effect (an ICML 2026 workshop). We also had the wrong year for Lost in the Middle, which TACL published in 2024.

## Which source to cite for which claim

A vendor's documentation is the best evidence of what its product does and weak evidence that the product works well. Start from the claim you're making.

![A library card cabinet with four open drawers, each holding the one kind of claim it can support. What a product does today goes with official documentation; one setup beating another with a paper or published test; what a team should be responsible for with an independent framework; and an opinion or a way to explain it with a named practitioner article.](/guides/visuals/source-for-claim.webp "The short version. The questions below add what each kind of source can't tell you.")

```diagram
{
  "kind": "decision",
  "title": "Match the source to the claim",
  "questions": [
    {
      "question": "Are you saying what a product, format or protocol does today?",
      "exit": { "when": "Yes", "outcome": "Cite the official documentation or specification, with the date you checked it. It won't tell you how well an implementation performs.", "tone": "ready" }
    },
    {
      "question": "Are you saying one setup performs better than another?",
      "exit": { "when": "Yes", "outcome": "Cite a paper or a published experiment. Name the model, the tasks and the setup it tested, because results often don't carry over.", "tone": "ready" }
    },
    {
      "question": "Are you saying what an organization should be responsible for?",
      "exit": { "when": "Yes", "outcome": "Cite an independent framework such as NIST's. It's voluntary guidance, so check your own legal duties separately.", "tone": "ready" }
    }
  ],
  "otherwise": { "outcome": "For an opinion, a heuristic or a way to explain an idea, use a practitioner article and name its author.", "tone": "review" },
  "caption": "This is the library's own rule of thumb. When a claim matches two questions, cite a source for each part."
}
```

arXiv hosts papers without peer review. Call a paper peer reviewed only when a conference or journal confirms it, and treat a recent preprint as a reason to run your own test. Being listed in a project directory or hosted by a foundation isn't an endorsement of quality, either.

## What the sources agree on

This is our reading of the whole set. Each point links to the source that supports it best.

- A result belongs to the whole setup. [Harness-Bench](https://arxiv.org/abs/2605.27922) ran 106 tasks across combinations of model and harness (the software that runs the model) and recommends reporting the two together.
- Begin with the simplest design that passes your tests. [Anthropic's agent guide](https://www.anthropic.com/research/building-effective-agents), [Microsoft's pattern guide](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns) and [AWS's security advice](https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-security/best-practices-system-design.html) all say so.
- More agents help with some work and hurt other work. Google tested [180 agent configurations](https://research.google/blog/towards-a-science-of-scaling-agent-systems-when-and-why-agent-systems-work/). A coordinated team beat a single agent by 80.9% on financial analysis that could be split up, while every multi-agent design did 39–70% worse on step-by-step planning.
- Choose what goes into the context. In a [2023 study](https://arxiv.org/abs/2307.03172), many of the models tested did worse when the information they needed sat in the middle of a long input.
- Tool design changes results. Anthropic found that [names, descriptions and responses](https://www.anthropic.com/research/writing-tools-for-agents) all affect how well an agent uses a tool.
- Protocols connect systems. Data quality, permissions and testing are still your job.
- Check both the result and the route the agent took, and [run each test more than once](https://www.anthropic.com/research/demystifying-evals-for-ai-agents). Our guide to [controlled variation](/guides/controlled-variation-agent-nondeterminism) covers how to do that.
- Enforce permissions [outside the model](https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture-generative-ai/agentic-ai-and-actions-ai-that-acts.html). Give each agent the least access it needs, keep a record of what it did, make its actions reversible where you can, and keep a person on the decisions with serious consequences.
- Compare costs only among setups that pass. One small workshop paper found [up to a 40-fold difference](https://arxiv.org/abs/2607.22585) in tokens per solved task between harnesses, with pass rates 0 to 8 points apart.

## How the tables are labeled

The last column says which part of an agent system a source helps with. The names come from our guide to [the performance system](/guides/skills-in-the-agentic-performance-system):

- Purpose is what good looks like, and intelligence is which model can do the work.
- Guidance is the method, and grounding is what the agent knows right now.
- Action is what it can use or change, and execution is how the work runs.
- Assurance is how you know it worked.
- Trust marks the safeguards that apply to all seven: security, privacy, identity, governance, accessibility and human authority.

## Agentic AI Foundation and the Linux Foundation

The Agentic AI Foundation (AAIF) gives open projects a neutral home at the points where agent systems connect. The Linux Foundation [announced it](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation) on December 9, 2025 with three founding projects: MCP, goose and AGENTS.md. Seven more have joined, so don't describe a hosted project as a founding one. Hosting tells you how a project is governed. It doesn't certify the project's quality.

```diagram
{
  "kind": "compare",
  "title": "Four open formats, four different jobs",
  "columns": [
    {
      "label": "MCP",
      "note": "Connects an agent to tools and data",
      "items": [
        "Servers offer tools, resources and prompts",
        "The host app handles consent and security policy"
      ]
    },
    {
      "label": "A2A",
      "note": "Connects agents to each other",
      "items": [
        "Each A2A server publishes a card listing what it can do",
        "Tasks have a defined lifecycle, including long ones"
      ]
    },
    {
      "label": "Agent Skills",
      "note": "Packages a method",
      "tone": "accent",
      "items": [
        "A folder with a SKILL.md file and optional scripts",
        "The agent loads it when a task calls for it"
      ]
    },
    {
      "label": "AGENTS.md",
      "note": "Explains one codebase",
      "items": [
        "Build steps, tests and conventions",
        "Kept in a place coding agents know to look"
      ]
    }
  ],
  "caption": "All four are AAIF projects and can be used together. None of them supplies clean data, correct permissions or proof that the work succeeded."
}
```

| Project or page | Open it for | Helps with |
| --- | --- | --- |
| [AAIF home page](https://aaif.io/) | News, events and short descriptions of every project and working group | Orientation |
| [AAIF on GitHub](https://github.com/aaif) | The current list of projects, their stages, working groups and governance | Orientation |
| [Model Context Protocol](https://modelcontextprotocol.io/) and its [architecture page](https://modelcontextprotocol.io/specification/2026-07-28/architecture) | What MCP connects, and which security duties fall to the host application | Grounding, action, trust |
| [AGENTS.md](https://agents.md/) | Where to put instructions for coding agents, and examples of what to write | Guidance |
| [goose](https://goose-docs.ai/) | An open source agent that runs on your machine, supports over 85 model providers and uses MCP heavily | Guidance, action, execution |
| [agentgateway](https://github.com/agentgateway/agentgateway) | A gateway that applies security, monitoring and policy to model, tool and agent traffic | Action, assurance, trust |
| [Agent2Agent (A2A)](https://github.com/a2aproject) | The protocol, its SDKs and a compatibility test kit | Action, execution, trust |

The foundation also hosts Agent Skills (number 7 on the shelf), Agent Router, Open Responses, OpenEnv and OpenSandbox. Its [projects page](https://aaif.io/projects) describes each one.

### Working groups

These groups are still drafting. Cite them to show where a problem is being worked on, not as finished standards.

| Group | Working on |
| --- | --- |
| [Accuracy and Reliability](https://github.com/aaif/wg-accuracy-and-reliability) | Standards, benchmarks and engineering practices for dependable agents |
| [Observability and Traceability](https://github.com/aaif/wg-observability-and-traceability) | A shared way to record agent behavior, including a proposed trace model |
| [Identity and Trust](https://github.com/aaif/wg-identity-and-trust) | How an agent shows its own identity, whose authority it's using and what a person approved |
| [Security and Privacy](https://github.com/aaif/wg-security-and-privacy) | Common descriptions of the threats to agents, and reusable designs for handling them |
| [Governance, Risk and Regulatory](https://github.com/aaif/wg-governance-risk-and-regulatory) | Connecting AI policy with the technical work |
| [Workflows and Process Integration](https://github.com/aaif/wg-workflows-and-process-integration) | A common workflow model that holds across frameworks |
| [Agentic Commerce](https://github.com/aaif/wg-agentic-commerce) | Shared terms and guidance for agents that buy and pay on someone's behalf |
| [Taxonomy and Landscape](https://github.com/aaif/ws-taxonomy-landscape) | A shared glossary. The group isn't accepting changes to the landscape map yet |

### Ecosystem research

| Source | Open it for | Keep in mind |
| --- | --- | --- |
| [AAIF Landscape](https://landscape.aaif.io/) | Finding projects across the agent ecosystem | A listing isn't an endorsement or a test result |
| [Momentum report](https://aaif.io/blog/agentic-ai-momentum-report) and [live dashboard](https://insights.linuxfoundation.org/report/agentic-ai-momentum) | Activity, health and contributor concentration for 116 open source projects, grouped into five layers | It counts about 9,200 unpatched vulnerabilities by June 2026, 2.6 times the December 2025 figure. Automated scanning also grew over that time, and the report doesn't say how much of the rise that explains |
| [Open Source and the Future of AI](https://www.linuxfoundation.org/research/AI-exec-forum-2026?hsLang=en) | Questions that leaders raised at a February 2026 forum on identity, privacy and regulated industries | A summary of a discussion, not a technical standard |
| [Technical Committee](https://github.com/aaif/technical-committee) and [project proposals](https://github.com/aaif/project-proposals) | How projects are proposed, reviewed and admitted | Judge each project's health separately |

## Amazon Web Services

The design and security guidance applies on any platform. The AgentCore pages describe AWS's own service.

| Source | Open it for | Helps with |
| --- | --- | --- |
| [Agentic AI patterns](https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-patterns/agent-patterns.html) | A vocabulary for agent building blocks: perceive, reason and act | Purpose, action, execution |
| [System design and security](https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-security/best-practices-system-design.html) | Advice to use ordinary code unless AI is needed, scope each agent, manage shared memory and isolate sessions | Purpose, grounding, execution, trust |
| [Agentic AI and actions](https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture-generative-ai/agentic-ai-and-actions-ai-that-acts.html) | Choosing controls by what a tool can do: read-only access, or permission to change things | Action, trust |
| [AgentCore Runtime](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agents-tools-runtime.html) | What a hosted runtime handles: isolated sessions, identity, tracing and scaling | Action, execution, assurance |
| [AgentCore harness](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness.html) | An example of a harness set up by configuration, where you declare the model, tools, skills and instructions | Guidance, action, execution |
| [AgentOps on AgentCore](https://aws.amazon.com/blogs/machine-learning/agentops-operationalize-agentic-ai-at-scale-with-amazon-bedrock-agentcore/) | A lifecycle view of governance, build, evaluation and monitoring (June 2026) | Execution, assurance, trust |
| [Evaluating agents at Amazon](https://aws.amazon.com/blogs/machine-learning/evaluating-ai-agents-real-world-lessons-from-building-agentic-systems-at-amazon/) | Scoring the final answer, the agent's components and the underlying model separately (February 2026) | Assurance |
| [Debugging with AgentCore Observability](https://aws.amazon.com/blogs/machine-learning/debugging-production-agents-with-amazon-bedrock-agentcore-observability/) | Moving from a dashboard alert to the trace step that failed (June 2026) | Execution, assurance |

## Anthropic

These are engineering lessons from one company's models and tools. Several are unusually specific about what went wrong.

| Source | Open it for | Helps with |
| --- | --- | --- |
| [Building effective agents](https://www.anthropic.com/research/building-effective-agents) | Routing, parallel work, orchestrator and evaluator patterns, with advice on when to skip them | Purpose, guidance, execution |
| [Effective context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) | Deciding what the model sees on each turn (September 2025) | Guidance, grounding, execution |
| [Writing tools for agents](https://www.anthropic.com/research/writing-tools-for-agents) | Naming, grouping and testing tools, and keeping their responses short (September 2025) | Action, assurance |
| [Harnesses for long-running agents](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) | Progress files and small steps that let a new session pick up the work (November 2025) | Guidance, grounding, execution |
| [Harness design for long-running apps](https://www.anthropic.com/research/harness-design-long-running-apps) | A planner, a generator and an evaluator, and why agents grade their own work too kindly (March 2026) | Guidance, execution, assurance |
| [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) | Building a test suite, choosing graders and reading transcripts (January 2026) | Assurance |
| [Infrastructure noise in evals](https://www.anthropic.com/research/infrastructure-noise) | Evidence that memory and CPU limits alone can move a benchmark score (February 2026) | Intelligence, execution, assurance |
| [Trustworthy agents in practice](https://www.anthropic.com/research/trustworthy-agents) | Oversight across four parts of an agent: model, harness, tools and environment | Trust |

## OpenAI

OpenAI's documentation changes often. Three of these pages (the latest model guide and both pages on evals) have changed since our August check.

| Source | Open it for | Helps with |
| --- | --- | --- |
| [A practical guide to building agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) | Which work suits an agent, one agent or several, layered guardrails and human intervention | Purpose, guidance, action, trust |
| [Latest model guide](https://developers.openai.com/api/docs/guides/latest-model) | Moving to the newest model, which was GPT-6.3 Astra when we checked, with advice to run your evals first | Intelligence, assurance |
| [Skills](https://developers.openai.com/api/docs/guides/tools-skills) | Uploading, versioning and attaching skills in the Responses API | Guidance |
| [Orchestration and handoffs](https://developers.openai.com/api/docs/guides/agents/orchestration) | Whether a specialist takes over the conversation or a manager stays in charge | Execution |
| [Compaction](https://developers.openai.com/api/docs/guides/compaction) | Shrinking a long conversation while keeping what the next turn needs | Grounding, execution |
| [Evaluate agent workflows](https://developers.openai.com/api/docs/guides/agent-evals) | Finding where a trace went wrong and testing before and after a change | Assurance |
| [Migrate from OpenAI Evals](https://developers.openai.com/api/docs/guides/evals) | Rebuilding tests in Promptfoo now that the hosted product has closed | Assurance |
| [Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) | Designing tests around your own task, and checking automated scores against people | Purpose, assurance |

## Google

Google covers three kinds of material here: an open framework, a managed cloud platform and controlled research.

| Source | Open it for | Helps with |
| --- | --- | --- |
| [Architecture guides](https://docs.cloud.google.com/architecture/agentic-ai-overview?hl=en) | Choosing a design pattern and components, with reference architectures for several industries and data setups | Purpose, grounding, execution |
| [Agent Development Kit](https://adk.dev/) | An open framework that mixes agents, fixed workflow code and human approval | Guidance, action, execution, assurance |
| [Scale your agents](https://docs.cloud.google.com/gemini/platform/scale) | Google's managed runtime, sessions, memory and evaluation, now called the Gemini platform | Grounding, execution, assurance |
| [Set up agent monitoring](https://docs.cloud.google.com/gemini/platform/scale/runtime/monitoring) | Built-in metrics, custom metrics and alerts for deployed agents | Execution, assurance |
| [Agents CLI evaluation](https://google.github.io/agents-cli/guide/evaluation/) | A run, read, fix and compare loop. Google suggests expecting 5 to 10 or more rounds | Assurance |
| [Announcing A2A](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/) | The original reasons for the protocol (April 2025) | Action, execution |
| [The science of scaling agents](https://research.google/blog/towards-a-science-of-scaling-agent-systems-when-and-why-agent-systems-work/) | When extra agents help. Agents working without a coordinator amplified errors 17.2 times, against 4.4 with one (January 2026) | Purpose, execution, assurance |
| [ReasoningBank](https://www.research.google/blog/reasoningbank-enabling-agents-to-learn-from-experience/) | An ICLR paper on memory that keeps lessons from failed runs as well as successful ones (April 2026) | Grounding, assurance |

## Microsoft

Microsoft treats an agent as one part of a larger workload, and it keeps evaluating a model separate from testing the whole system.

| Source | Open it for | Helps with |
| --- | --- | --- |
| [Agents hub](https://learn.microsoft.com/en-us/agents/) | A map of Microsoft's agent products, concepts and adoption guides | Orientation |
| [Agent archetype framework](https://learn.microsoft.com/en-us/agents/agent-archetypes/) | Describing an agent by category, capability and component before picking a product | Purpose |
| [Agent orchestration patterns](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns) | Sequential, concurrent, group chat, handoff and magentic designs, and when to avoid each | Purpose, execution |
| [Microsoft Agent Framework](https://learn.microsoft.com/en-us/agent-framework/overview/) | A framework for .NET and Python, with Go in preview, covering agents, workflows and middleware | Guidance, action, execution |
| [Search and tool-use architectures](https://learn.microsoft.com/en-us/agents/architecture/search-tool-use-architectures) | Telling agents, skills and tools apart when you design a system | Guidance, grounding, action |
| [RAG design and evaluation](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-solution-design-and-evaluation-guide) | A series on retrieval, from test queries and chunking to search and scoring | Grounding, assurance |
| [AI workload documentation](https://learn.microsoft.com/en-us/azure/well-architected/ai/) | Application, data, platform and operations decisions in one place | All seven |
| [Test and evaluate AI workloads](https://learn.microsoft.com/en-us/azure/well-architected/ai/test) | Why evaluating a model and testing a system need different datasets | Assurance |
| [Responsible AI in workloads](https://learn.microsoft.com/en-us/azure/well-architected/ai/responsible-ai) | Audit trails, role-based access, circuit breakers and human checkpoints | Action, assurance, trust |
| [Agent evaluations with azd](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/azure-developer-cli-evaluation) | Running evaluations from the command line and blocking a build on the result. In preview, not recommended for production | Assurance |

## Research papers and benchmarks

Benchmarks go stale quickly, and a score describes one combination of model, harness, tools and budget. Use them to design your own test.

| Paper | Open it for | Status | Helps with |
| --- | --- | --- | --- |
| [Retrieval-augmented generation](https://arxiv.org/abs/2005.11401) | The original method for combining a model with a searchable store of documents | NeurIPS 2020 | Grounding |
| [ReAct](https://arxiv.org/abs/2210.03629) | Mixing reasoning steps with actions and what they return | ICLR 2023 | Action, execution |
| [Toolformer](https://arxiv.org/abs/2302.04761) | How a model can learn when to call an outside tool | [NeurIPS 2023](https://proceedings.neurips.cc/paper_files/paper/2023/hash/d842425e4bf79ba039352da0f658a906-Abstract-Conference.html) | Intelligence, action |
| [Lost in the Middle](https://arxiv.org/abs/2307.03172) | Evidence that where information sits in a long input matters | [TACL 2024](https://aclanthology.org/2024.tacl-1.9/) | Grounding |
| [MemGPT](https://arxiv.org/abs/2310.08560) | Managing memory in tiers, the way an operating system does | Preprint | Grounding, execution |
| [AgentBench](https://arxiv.org/abs/2308.03688) | Eight environments, and common failures in long-term reasoning and following instructions | ICLR 2024 | Intelligence, assurance |
| [SWE-bench](https://arxiv.org/abs/2310.06770) | Coding agents tested on real GitHub issues | ICLR 2024 | Action, assurance |
| [OSWorld](https://arxiv.org/abs/2404.07972) | 369 computer tasks graded by checking the finished state | [NeurIPS 2024](https://proceedings.neurips.cc/paper_files/paper/2024/hash/5d413e48f84dc61244b6be550f1cd8f5-Abstract-Datasets_and_Benchmarks_Track.html) | Action, assurance |
| [τ-bench](https://arxiv.org/abs/2406.12045) | Customer service agents that must follow a policy and succeed repeatedly | [ICLR 2025](https://proceedings.iclr.cc/paper_files/paper/2025/file/1b126cc38b8638e07bef37e7b2bb72bf-Paper-Conference.pdf) | Purpose, guidance, assurance |
| [Harness-Bench](https://arxiv.org/abs/2605.27922) | Completion, process, efficiency and failures compared across harnesses, over 5,194 runs | 2026 preprint, revised October | Execution, assurance |
| [The Scaffold Effect](https://arxiv.org/abs/2607.22585) | Two models in three harnesses on 50 tasks, with the failures typical of each harness | Accepted at an [ICML 2026 workshop](https://dl4c.github.io/poster-sessions/) | Execution, assurance |

The last two test the idea behind this library, that you should compare configured systems instead of model names. Both are recent and one is only seven pages long, so let them shape your tests and don't treat the question as settled.

## O'Reilly Radar

These articles are good for explaining an idea to colleagues. They're opinion from working practitioners, and several first appeared on the author's own blog or newsletter.

| Article | Open it for | Author and date | Helps with |
| --- | --- | --- | --- |
| [A year of building with LLMs, part I](https://www.oreilly.com/radar/what-we-learned-from-a-year-of-building-with-llms-part-i/) | Prompting, retrieval, workflows and evaluation | Eugene Yan and five others, May 2024 | Guidance, grounding, assurance |
| [Part II, operations](https://www.oreilly.com/radar/what-we-learned-from-a-year-of-building-with-llms-part-ii/) | Data, models, product and people | Same authors, May 2024 | Execution, assurance |
| [Part III, strategy](https://www.oreilly.com/radar/what-we-learned-from-a-year-of-building-with-llms-part-iii-strategy/) | The case for investing in the system before the model | Same authors, June 2024 | Purpose, intelligence |
| [Software architecture in an AI world](https://www.oreilly.com/radar/software-architecture-in-an-ai-world/) | What AI changes for architects and what it leaves alone | Mike Loukides, July 2024 | Action, execution |
| [Beyond prompt-and-pray](https://www.oreilly.com/radar/beyond-prompt-and-pray/) | Moving business rules out of prompts and into code | Hugo Bowne-Anderson and Alan Nichol, January 2025 | Guidance, execution, trust |
| [Escaping POC purgatory](https://www.oreilly.com/radar/escaping-poc-purgatory-evaluation-driven-development-for-ai-systems/) | Using evaluation to get past the demo | Hugo Bowne-Anderson and Stefan Krawczyk, April 2025 | Assurance |
| [The missing layer in agentic AI](https://www.oreilly.com/radar/the-missing-layer-in-agentic-ai/) | A fixed checkpoint between the model's decision and a costly action | Artur Huk, March 2026 | Execution, trust |
| [The agent stack bet](https://www.oreilly.com/radar/the-agent-stack-bet/) | Agent identity, shared context and persistence as platform problems | Addy Osmani, May 2026 | Grounding, execution, trust |
| [The AI agents stack, 2026 edition](https://www.oreilly.com/radar/the-ai-agents-stack-2026-edition/) | A six-layer map of current products. It isn't a neutral comparison | Paolo Perrone, June 2026 | Orientation |
| [Long-running agents](https://www.oreilly.com/radar/long-running-agents/) | Persistence, recovery and verification over days of work | Addy Osmani, June 2026 | Grounding, execution |
| [Agent memory](https://www.oreilly.com/radar/agent-memory/) | Seven kinds of memory explained. The worked examples use an Oracle product | Angie Jones, June 2026 | Grounding |
| [The new software lifecycle](https://www.oreilly.com/radar/the-new-software-lifecycle/) | How a Google paper he cowrote sees agents changing each phase of the work | Addy Osmani, July 2026 | Guidance, assurance |
| [Stop overengineering your agent harness](https://www.oreilly.com/radar/stop-overengineering-your-agent-harness/) | Sizing a harness by how many actions and how much context the job needs | Hugo Bowne-Anderson, July 2026 | Purpose, execution |

## Independent risk and monitoring frameworks

Vendor guidance explains how to build on a platform. These help you decide who's responsible, and keep your records portable.

| Source | Open it for | Helps with |
| --- | --- | --- |
| [NIST AI risk framework, version 1.0](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) | Four ongoing functions: govern, map, measure and manage | Purpose, assurance, trust |
| [NIST Generative AI Profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence) | The same framework applied to risks specific to generative AI (July 2024) | Trust |
| [NIST draft version 2.0](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.2400-101.ipd.pdf) | What may replace version 1.0. A public draft, open for comments | Trust |
| [OpenTelemetry conventions](https://opentelemetry.io/docs/specs/semconv/) | Standard names for traces, metrics and logs. The generative AI part now has [its own repository](https://github.com/open-telemetry/semantic-conventions-genai) | Execution, assurance |

## Reading paths by job

- To write skills and other guidance, read the [Agent Skills specification](https://agentskills.io/specification), [OpenAI's Skills page](https://developers.openai.com/api/docs/guides/tools-skills), [AGENTS.md](https://agents.md/), [context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) and [writing tools](https://www.anthropic.com/research/writing-tools-for-agents), in that order.
- To run agents in production, start with the [AWS patterns](https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-patterns/agent-patterns.html) and [Google's architecture guides](https://docs.cloud.google.com/architecture/agentic-ai-overview?hl=en). Then read [Microsoft on AI workloads](https://learn.microsoft.com/en-us/azure/well-architected/ai/), [long-running harnesses](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) and [OpenAI on orchestration](https://developers.openai.com/api/docs/guides/agents/orchestration).
- To set up evaluation, read [Anthropic on evals](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), [OpenAI on agent workflows](https://developers.openai.com/api/docs/guides/agent-evals), [Amazon's lessons](https://aws.amazon.com/blogs/machine-learning/evaluating-ai-agents-real-world-lessons-from-building-agentic-systems-at-amazon/) and [Google's evaluation loop](https://google.github.io/agents-cli/guide/evaluation/). For benchmarks, compare [τ-bench](https://arxiv.org/abs/2406.12045), [SWE-bench](https://arxiv.org/abs/2310.06770) and [Harness-Bench](https://arxiv.org/abs/2605.27922).

## Related guides

- [Controlled variation](/guides/controlled-variation-agent-nondeterminism), on deciding which steps an agent may do differently each time
- [Skills in the performance system](/guides/skills-in-the-agentic-performance-system), which explains the labels used in these tables
- [Short guide to AI evals](/guides/ai-evals-short-guide), for building your first test set
