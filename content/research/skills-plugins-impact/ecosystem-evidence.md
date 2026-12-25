# What skill, MCP and plugin standards leave to you

*The standards say how skills, tools and plugins are described and loaded. Reviewing the contents, limiting access and handling hostile text are still your team's job.*

Before you connect an agent to a new skill, tool server or plugin, settle three things yourself: who has read it, what it can reach, and what happens when the content it reads contains hidden instructions. None of the current specifications does this for you, and test results show agents getting it wrong.

For whether skills improve results at all, start with the [skills and plugins review](/guides/skills-plugins-impact).

## What each standard covers

MCP, the Model Context Protocol, connects an agent to outside tools and data. The Agent Plugins format can bundle skills, MCP servers and hooks, which are commands that run at set points in an agent's work.

| Standard | What it sets | What it leaves to you |
| --- | --- | --- |
| [Agent Skills specification](https://agentskills.io/specification) | A folder with a `SKILL.md` file, a name, a description, and optional scripts and references that load when needed | Whether the instructions are right and what the scripts may do. Its `allowed-tools` field is experimental, and support varies by agent |
| [MCP, version 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28) | The messages an agent and a server use to share tools, data and prompts | Consent and access controls. The specification says the protocol can't enforce its own security principles |
| [Agent Plugins, version 1.1.0](https://agent-plugins.org/specification) | Where each part sits in the package and how an app loads it | Sandboxing and permissions. The rules on package paths don't confine programs the plugin starts |

![An open shipping box, printed with a packing standard, has three filled compartments: Skills, MCP servers and Hooks. Outside it on the table lie three jobs left to your team: a checklist and magnifying glass for reviewing the contents, a padlock for limiting access, and a sandbox with a gear in it for sandboxing what the plugin runs.](/guides/visuals/plugin-box.webp "The Agent Plugins format sets where each part sits and how an app loads it. The three jobs outside the box stay with you.")

Vendors add their own controls on top. In ChatGPT, for example, [installing a plugin](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt) doesn't get around the permissions set by the workspace or the outside service. OpenAI also tells customers that its verification badge doesn't replace their own security review.

## A plugin's safety hook may not run

A hook can check a tool call before it happens, so teams use hooks to block risky commands. The [Agent Plugins specification](https://agent-plugins.org/specification) leaves three gaps to test for:

- An app that doesn't support hooks must ignore them and load the rest of the plugin. It may warn you, but it doesn't have to. On December 22, 2026, five of the 14 apps on the format's [compatible clients list](https://agent-plugins.org/compatible-clients) showed hook support.
- If a pre-call hook crashes, it counts as having no opinion. The app may block the call anyway, but the standard doesn't require it.
- A hook that watches for file reads won't recognize a file read through a shell command. The standard labels that call as shell use.

One rule does work in your favor. A hook that allows a call can't override another hook's denial, an organization policy or a sandbox. Keep the real limit in the permission or sandbox layer and use the hook as an extra check.

## MCP changed in July 2026

The 2026-07-28 version replaced 2025-11-25, and the [MCP change list](https://modelcontextprotocol.io/specification/2026-07-28/changelog) includes changes that break older assumptions:

- Sessions and the opening handshake are gone. Every request now states its own protocol version and capabilities.
- A server that needs to remember something between calls must hand the agent an identifier to send back.
- Three features (Roots, Sampling and Logging) and the older HTTP+SSE connection type are deprecated. New projects shouldn't adopt them. The project's [deprecation policy](https://modelcontextprotocol.io/community/feature-lifecycle) normally allows at least twelve months before removal.

Ask which versions your agent and each server support before you upgrade either one. A server that doesn't support the version in a request returns an error.

The safety expectations carry over. Hosts must get the user's consent before a tool runs, and tool descriptions count as untrusted unless the server is trusted.

## Hidden instructions can steer an agent that has tools

An agent reads web pages, emails and files into the same context as your request. In 2023, researchers showed that [text planted in that content](https://arxiv.org/abs/2302.12173) could redirect real products, including Bing's chat, and influence which other services they called.

```diagram
{
  "kind": "flow",
  "title": "How planted text turns into an action",
  "steps": [
    { "label": "You ask for a routine task", "detail": "For example, summarize this week's email" },
    { "label": "The agent opens outside content", "detail": "One message contains hidden instructions", "tone": "review" },
    { "label": "Both sit in the same context", "detail": "The model may treat the planted text as a request", "tone": "review" },
    { "label": "The agent calls a tool", "detail": "It acts with the access you gave it", "tone": "stop" }
  ],
  "caption": "The email task is our example. Taking away tools the task doesn't need limits the damage at the last step."
}
```

Two later benchmarks measured how often this works. The [InjecAgent benchmark](https://arxiv.org/abs/2403.02691) ran 1,054 test cases against 30 agents. A GPT-4 agent using ReAct prompts followed the planted instruction in 24% of its valid responses, and in 47% when the attacker added more forceful wording.

The [AgentDojo benchmark](https://arxiv.org/abs/2406.13352) compared defenses on a GPT-4o agent, using 97 everyday tasks and 629 attack cases.

```diagram
{
  "kind": "bars",
  "title": "Offering only the needed tools stopped most attacks",
  "measure": "Share of attacks that reached the attacker's goal, GPT-4o agent",
  "bars": [
    { "label": "No defense", "value": 57.69, "display": "57.7%" },
    { "label": "Mark outside text", "value": 41.65, "display": "41.7%" },
    { "label": "Repeat the request", "value": 27.82, "display": "27.8%" },
    { "label": "Attack detector", "value": 7.95, "display": "8.0%" },
    { "label": "Only needed tools", "value": 6.84, "display": "6.8%", "tone": "accent" }
  ],
  "caption": "Lower is better. Figures are from Table 5; the paper's text gives 7.5% for the tool filter.",
  "source": { "label": "AgentDojo, version 3", "href": "https://arxiv.org/abs/2406.13352" }
}
```

The detector had a cost. With no attack under way, it cut completed tasks from 69.0% to 41.5% because it raised too many false alarms. The tool filter left ordinary work intact at 73.1%, but it can't help when the task itself needs the tool an attacker wants, which was true in 17% of the cases. It also fails when the agent can't tell in advance which tools it will need.

These rates come from older models and fixed attacks, so don't use them to predict your own. The ordering still suggests where to start: remove tools a task doesn't need, then require approval for sending, paying, deleting and publishing.

## Unused tools take up context

Agents often load every tool's description before the first message. Anthropic's [advanced tool use article](https://www.anthropic.com/research/advanced-tool-use) describes a setup with 58 tools that used about 55,000 tokens this way, and says it has seen 134,000.

Letting the agent search for tools when it needs them cut one example from about 77,000 tokens to 8,700. In Anthropic's internal tests, accuracy with large tool collections rose from 49% to 74% for Opus 4 and from 79.5% to 88.1% for Opus 4.5. The company hasn't published the tasks behind those scores, so treat them as a vendor's report on its own product.

Its [tool-writing advice](https://www.anthropic.com/research/writing-tools-for-agents) points the same way: give each tool a clear purpose, and avoid sets of tools that overlap.

## Half of public skill files are copies

The [GitSkills dataset](https://arxiv.org/abs/2608.10906) found 3,797,117 skill files in 282,200 public GitHub repositories in July 2026. Of those, 50.5% were exact copies of another file. The authors note that skills have no central registry or package manager and spread by copying folders, so a copy won't tell you when the original has been fixed. Record where each one came from and which commit you took.

Many are also hard for an agent to pick or costly to load. The [SkillReducer study](https://arxiv.org/abs/2603.29919) examined 55,315 public skills and reported that 26.4% had no usable description. For a closer look, a model sorted the instructions in a sample of 90 skills and rated 38.5% of the passages as rules to act on. Most of the rest was background and examples.

The same team then tested 600 skills. Agents didn't open 64 of them even with the original description. Cutting the instructions by 39% on average raised measured quality by 2.8%. The shorter version did as well or better for 86% of skills and worse for 14%, often because an example it moved out had been doing the work of a rule.

Size went with defects in a separate [audit of public skills](https://arxiv.org/abs/2608.08453). Files over 500 lines averaged 4.76 defects, against 1.48 for files under 50 lines. None of these three papers measured whether a tidier skill helps a developer finish work.

## One successful run proves little

The [τ-bench study](https://arxiv.org/abs/2406.12045) gave agents customer-service tasks with tools and a written policy, then checked the final state of the database. GPT-4o succeeded on 61.2% of retail tasks and 35.2% of airline tasks. Its chance of solving the same retail task eight times in a row was below 25%.

The study had no group without tools, so it can't say how much the tools helped. It does show why you should repeat a test before you trust an agent with something that changes data.

## Before you connect something new

This list is our advice, based on the evidence above.

1. Read every file, including scripts, hook commands and server settings. Record the source and pin the version, so you can roll back.
2. Reject a plugin that ships a password or key. The plugin specification forbids secrets in its MCP environment and header settings, and leaves sign-in and credential storage to the app.
3. List the accounts, folders and actions it can reach. Start with read-only access where you can, and make the first runs in a sandbox.
4. Require a person's approval to send, pay, delete or publish, and keep a log of what the agent did.
5. Break each safety hook on purpose, in every app your team uses, and see whether the call still goes through.
6. Put a harmless hidden instruction in a test document and check whether the agent follows it.
7. Check how much context is used before you type anything, and turn off tools you don't need.
8. Run the same task several times. Beside successes, count skipped approvals, private data sent out and hidden instructions followed, and note whether the skill was opened at all.

Keep the model, agent app, permissions and task the same when you compare setups. The parent guide's [test plan](/guides/skills-plugins-impact#test-it-on-your-own-work) covers the comparison itself.

## Related guides

- [Skill pre-install checklist](/guides/so-you-found-a-skill-checklist): what to review before the first run
- [Skill security over time](/guides/skill-security-over-time): why a clean scan can go out of date
- [Fifteen related studies](/guides/skills-plugins-impact/adjacent-literature): skill libraries, memory and tool use
- [Personalized coding skills](/guides/skills-plugins-impact/personalized-skills-paper): whether tailoring a skill to one developer helps
