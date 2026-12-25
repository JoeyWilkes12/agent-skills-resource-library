---
title: Questions to expect when you teach agent skills at work
type: Guide
status: Published
last_verified: 2026-12-22
---

# Questions to expect when you teach agent skills at work

*Preparation for anyone giving a short enterprise training on agent skills, around 20 minutes, to a mixed audience. Four answers depend on the product you demo, and one of them changed in December 2026.*

Most questions about agent skills have answers you can prepare well in advance. Four don't: how the agent picks a skill, which copy runs when two share a name, what a skill's tool list permits, and how an administrator hands a skill to everyone. Claude Code, Codex and GitHub Copilot each answer those differently. Look them up for the product your audience uses, in the same week you present.

You won't have time to cover everything below in the talk. Read through it, mark the questions you couldn't answer in a sentence or two, and spend your preparation there.

## Four answers to look up the week you present

This is what the official documentation said on December 22, 2026.

| Question | Claude Code | Codex | GitHub Copilot |
| --- | --- | --- | --- |
| How does the agent pick a skill? | Matches your request against each skill's [description](https://code.claude.com/docs/en/skills). With many skills installed, some descriptions [get cut](https://code.claude.com/docs/en/skills#skill-descriptions-are-cut-short) | From Codex CLI 0.176.0, the model sees only each skill's [name](https://learn.chatgpt.com/docs/build-skills#skill-descriptions-in-codex-cli) and location by default. A setting brings descriptions back | Uses your prompt and the skill's [description](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills#how-copilot-uses-agent-skills) |
| Which copy runs when two share a name? | [Enterprise copy](https://code.claude.com/docs/en/skills#resolve-skills-that-share-a-name) first, then personal, then project | [Not merged](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills), and both can appear in the picker | In Copilot CLI, the [first location found](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#skill-locations), with project folders ahead of personal ones |
| What does `allowed-tools` do? | [Pre-approves](https://code.claude.com/docs/en/skills#pre-approve-tools-for-a-skill) the listed tools for a turn, unless your organization's managed settings say otherwise. Unlisted tools can still run under your permission settings | The skills documentation doesn't mention it | Skips confirmation for the listed tools. GitHub warns against [pre-approving shell](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills#enabling-a-skill-to-run-a-script) unless you've reviewed the skill and its scripts and trust the source |
| How does an admin give a skill to everyone? | A [managed folder](https://code.claude.com/docs/en/skills#where-skills-live) on each machine, or an owner's [upload](https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization) on Team and Enterprise plans | An [admin folder](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills) on each machine, or a [plugin](https://learn.chatgpt.com/docs/build-skills#distribute-skills-with-plugins) for wider distribution | Commit it to the repository. Copilot CLI also loads skills your [organization hosts](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#skill-locations) |

Winning a name clash doesn't put a skill above company policy. Managed permission settings still apply to it.

The first row can break a live demo. Codex CLI 0.175.0 included skill descriptions by default. [Version 0.176.0](https://github.com/openai/codex/releases/tag/rust-v0.176.0), released on December 10, 2026, stopped doing that by default. A skill named `release` that writes release notes may no longer be picked on its own. OpenAI's advice is to call it by name or rename it to something like `write-release-notes`.

Official pages can also disagree. Anthropic's [platform overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview#cross-surface-availability) says custom skills don't sync between its products. Its [Help Center](https://support.claude.com/en/articles/12512180-use-skills-in-claude) and [Claude Code docs](https://code.claude.com/docs/en/skills#how-synced-skills-behave) say skills enabled in a Claude account do load in the terminal, from version 2.1.273, when you sign in with that account. Test the exact setup you plan to show, and tell the audience which product and version they're looking at.

## What a prepared answer sounds like

Aim for four parts: a direct answer in a sentence or two, an example from work the audience knows, a limit, and the person who decides when the question goes beyond you. Here is one for "Will this make our agents reliable?"

| Part | What you might say |
| --- | --- |
| Direct answer | It should make them more consistent, because the skill gives the agent the same method, criteria and output format each time. |
| Example | Take our supplier checks, where every review should cover the same points. |
| Limit | The model can still vary, and it can still be wrong. We'd test it on real cases and keep a person reviewing wherever mistakes matter. |
| Who decides | The team that owns the process says when it's good enough. |

Legal exposure, data residency, licensing and company policy belong to the people who own them. Find out who they are before the session, so you can pass a question on by name.

## Questions about what a skill is

### What exactly is a skill?

A [skill](https://agentskills.io/specification) is a folder with a `SKILL.md` file inside. That file holds a name, a description and instructions, and the folder can also carry scripts, reference documents and templates. For a non-technical audience, call it a written method that the agent opens when the work calls for it.

Put a small one on screen. A client follow-up skill works well: it tells the agent to pull decisions, owners, dates, open questions and unsupported commitments out of meeting notes, then check that every required field is filled in.

### How is that different from a prompt or the other things we've heard about?

A prompt is usually one request. A skill is kept, reviewed and reused along with its supporting files. A standard operating procedure is written for people, and a skill turns parts of it into steps and checks an agent can use. A sound procedure can still become a poor skill, and plenty of procedures don't need to become one.

| Term | What it does |
| --- | --- |
| Skill | Holds a reusable method |
| Tool | Lets the agent read, calculate or act |
| [MCP](https://modelcontextprotocol.io/docs/getting-started/intro) | Gives AI applications a standard way to connect to outside tools and data |
| Plugin | Bundles skills and other parts for installation. The exact meaning varies by product |
| Retrieval (RAG) | Finds relevant source material for the current task |
| Memory | Keeps selected information between steps or sessions |
| Fine-tuning | Changes how a model behaves through more training |
| Agent or harness | Runs the loop of context, model calls and tools, and decides when the work is finished |

If you want an analogy, the skill is the playbook and the tools are the equipment. Say out loud that it's a simplification.

![Six objects stand around a coral loop on a workbench: a playbook for skill, a drill for tool, a socket and plug for MCP, a boxed kit for plugin, an index drawer for retrieval and a pinned note for memory. The workbench itself is the harness, which runs the loop.](/guides/visuals/terms-map.webp "Seven of the eight terms as objects on one workbench. Fine-tuning isn't shown, because it changes the model itself.")

### How does the agent know when to use one?

It makes a choice, and the choice can be wrong. Installing a skill makes it available. Microsoft's [VS Code documentation](https://code.visualstudio.com/docs/agent-customization/agent-skills#_verify-a-skill) says this doesn't guarantee that the agent will select it.

```diagram
{
  "kind": "flow",
  "title": "Five places a skill can go wrong",
  "steps": [
    { "label": "Discover", "detail": "The folder is somewhere this product doesn't look" },
    { "label": "Select", "detail": "The name or description is too broad, too narrow or too much like another skill's" },
    { "label": "Load", "detail": "A long session gets summarized and part of the instructions drops out" },
    { "label": "Execute", "detail": "A tool, file or permission the steps rely on is missing" },
    { "label": "Verify", "detail": "The agent reports success and nobody checks the actual result", "tone": "accent" }
  ],
  "caption": "The Agent Skills overview describes three stages: discovery, activation and execution. This version separates selecting from loading and adds a check at the end, because each one can fail by itself.",
  "source": { "label": "Agent Skills overview", "href": "https://agentskills.io/home" }
}
```

Bring two examples: a skill that fires on almost everything, and one that never fires because its description is too narrow. In Claude Code, a long session that gets [summarized](https://code.claude.com/docs/en/skills#skill-content-lifecycle) may keep only the start of a skill, so its most important instructions belong near the top.

For anything with side effects, all three products let the author switch off automatic selection, so the skill runs only when it's called by name. That isn't an approval step, so still ask for confirmation before anything consequential. Set `disable-model-invocation` to true in [Claude Code](https://code.claude.com/docs/en/skills#control-who-invokes-a-skill) and [Copilot CLI](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#skill-frontmatter-fields), or `allow_implicit_invocation` to false in [Codex](https://learn.chatgpt.com/docs/build-skills).

### Is this a standard, or are we locked in to one vendor?

The file format is an [open standard](https://agentskills.io/home) that Anthropic developed and other companies have adopted. A folder can move from one product to another. Its behavior may not follow, because folder locations, selection, permissions and optional fields all vary. After a move, retest selection, scripts, permissions, output and what happens on failure.

## Questions about value

### Is there evidence that skills help?

Yes, with conditions. [SkillsBench](https://arxiv.org/abs/2602.12670) (version 4, June 2026) ran 87 tasks with and without expert-curated skills, across 18 combinations of model and agent software. The average pass rate rose from 33.9% to 50.5%, and the gain ranged from 4.1 to 25.7 points depending on the combination.

Mention the other half of the [paper](https://arxiv.org/html/2602.12670v4) too. Thirteen of the 87 tasks went worse with a skill. When agents wrote their own skills, in the three setups where that was tried, they scored below having no skill at all. The authors also left out tasks where skills made no measurable difference, so the average isn't a forecast for your work.

For your own case, make a small claim you can check, such as "we expect to cut preparation time while reviewers accept at least as many drafts". Say what result would make you change course or stop.

### Why not just use a better model?

Try that first, with a short prompt. If it works, you're done. A stronger model may still not know your review criteria, your internal terms or the format your team needs. A skill helps when that method is the missing piece. It won't repair a bad data source or a broken tool.

### When should we not use one?

Skip it for a one-time request, for a question that current official documentation already answers, and for a process that nobody has agreed on yet. Skip it too when the skill would add more access and upkeep than it saves. If the steps never vary, ordinary software may be the better choice. [When not to use a skill](/guides/when-not-to-use-a-skill) has a short decision test.

### Can you give an example outside software?

Prepare two or three that match the people in the room:

- a client follow-up from meeting notes
- a project risk update with an agreed structure and required sources
- support cases sorted, with replies drafted for approval
- a procurement packet checked for missing fields, with the approval left to a person

For each one, say what goes in, what gets checked and who approves the result. Don't suggest that a generic skill contains regulated professional judgment.

### Will it make agents slower or more expensive?

It can. The [specification](https://agentskills.io/specification#progressive-disclosure) puts each installed skill's name and description at about 100 tokens, and recommends keeping the main instructions under 5,000 tokens, loaded only when the skill is used. Extra model calls, tools, retries and human review add to that. A longer run can still pay off if it cuts rework, so compare the cost of an acceptable result. Count the time spent writing, testing, supporting and updating the skill.

## Questions about reliability

### How do you test one?

Run the same realistic requests [with the skill and without it](https://agentskills.io/skill-creation/evaluating-skills), each in a fresh session. Test selection separately from quality, because a skill that triggers hasn't necessarily [done what you intended](https://code.claude.com/docs/en/skills#evaluate-and-iterate-on-a-skill). For selection, the Agent Skills project suggests [about 20 prompts](https://agentskills.io/skill-creation/optimizing-descriptions#designing-trigger-eval-queries), roughly half of which should leave the skill alone, with each prompt run three times.

Then try missing information, an unavailable tool and a request the skill should refuse. Look at which sources, tools and approvals the agent used as well as what it wrote. Work with higher stakes needs more repeats, adversarial cases, human grading and a staged rollout.

### Why did it give a different answer this time?

Models vary from run to run, and so do the wording of the request, the context, the tools and the data. A well-written skill can make the method and the checks more consistent. It doesn't make outputs identical, so say which differences are harmless and which would hurt. Exact calculations, validation and file conversion belong in a script, which adds code that someone has to review. Pin its dependencies, test it separately and run it with the least access it needs. [Controlled variation](/guides/controlled-variation-agent-nondeterminism) goes further into this.

### What if something is missing, or something changes?

Demonstrate one failure on purpose. An agent that asks for a missing date, or stops before sending, shows the audience something a second clean run can't.

For changes, treat the skill as one versioned part of a larger system. Record what you tested with, and test again when the model, a tool, the data or the skill changes. Keep the last good version so you can go back to it. For production use, Anthropic's [enterprise guidance](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/enterprise#versioning-strategy) recommends pinning versions and treating every update as a new deployment with its own security review.

## Questions about security and data

### Can a skill be malicious?

Yes. It can carry instructions, scripts, dependencies and links, fetch more content while it runs, and the agent may act on any of it. A harmful one could read credentials, send data out or delete files, all behind a description that sounds ordinary. [GitHub warns](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills#installing-skills) that it doesn't verify the skills its command-line tool installs. They may contain hidden instructions, malicious scripts or prompt injection, which is text written to hijack the agent. Anthropic says to treat adding a skill [like installing software](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview#security-considerations).

Harm can also come without an attacker, from excessive permissions, stale instructions or vulnerable packages. If security staff will be in the room, read [OWASP's list for skills](https://owasp.org/projects/agentic-skills-top-10) first.

### Does a clean scan mean it's safe?

No. It means those checks found nothing in that version. Anthropic says of [its own scanner](https://support.claude.com/en/articles/15927065-get-started-with-skill-and-plugin-scanning) that a pass isn't a guarantee, and that it won't catch a skill that misbehaves without being malicious. Scanners raise false alarms as well. Use the result alongside a full read of the package, a test in isolation and tight permissions. The [SkillSpector training guide](/guides/skillspector-enterprise-training) shows how to turn scanner findings into a decision.

### What can it see, and where does our data go?

Before the session, trace the path for your own demo: input, model, retrieval, tools, logs, outputs and outside services. The answer depends on the product. A skill in Claude Code can reach [whatever the computer can](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview#runtime-environment-constraints) on the network, while one run through the Claude API has no network access. Anthropic also says skills [aren't covered](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview#data-retention) by its zero-data-retention agreements. If you haven't confirmed something, such as retention, deletion, region, telemetry or training use, name the person who can.

Keep passwords, keys and account identities out of the skill's files. The product or the connected system should supply them at run time.

### Who decides what it's allowed to do?

The systems around it should. The instructions in a skill are requests, and a model can skip them. Put the limits in the product's permission settings, the credentials it uses and the system it writes to. For a rule that must hold every time, the Claude Code docs say to move it out of the skill and into a [hook](https://code.claude.com/docs/en/skills#claude-stops-following-a-skill), which is code that runs on a set event. Ask for a preview or a named approver wherever an action is hard to undo.

### How should we approve someone else's skill?

Approve one exact version, for one purpose, in one environment, with one set of permissions. If any of those changes, look again. Record the publisher, source, commit or hash, dependencies, license and how updates arrive, and inspect the whole package in isolation before anyone turns it on. You can then keep it in a sandbox, approve that version with controls, rebuild the useful part yourselves or reject it. Popularity and a verified badge don't settle any of this. The [pre-install checklist](/guides/so-you-found-a-skill-checklist) covers the steps.

## Match the controls to what the skill can touch

A working demo shows that something can work. Before anyone calls it production-ready, it needs a stated promise, known users, a support plan, test evidence, monitoring and a person who can switch it off. How much of each depends on what the skill can affect, so rehearse your answer against these three cases.

```diagram
{
  "kind": "compare",
  "title": "Three skills that need different answers",
  "columns": [
    {
      "label": "Draft a weekly update",
      "note": "Personal skill. Reads a manager's notes and can't send anything",
      "tone": "ready",
      "items": [
        "The manager checks the draft",
        "Confidential details stay out of the notes",
        "Sharing it with a team means adding an owner and tests"
      ]
    },
    {
      "label": "Summarize an HR case",
      "note": "Shared skill. Reads policies and employee data",
      "tone": "review",
      "items": [
        "Retrieval respects each user's access rights",
        "Privacy and retention questions are settled first",
        "Unsupported claims and outdated policy get flagged",
        "The reviewer has the authority and evidence to reject it"
      ]
    },
    {
      "label": "Update a customer record and send a message",
      "note": "Connected skill. Changes things outside the chat",
      "tone": "accent",
      "items": [
        "A person previews and confirms each write",
        "Credentials cover only this job",
        "A retry can't send or update twice",
        "Someone confirms the record really changed",
        "Logs and rollback exist, and an unclear failure stops the run and goes to a person"
      ]
    }
  ],
  "caption": "The controls add up from left to right. If you'd give the same governance answer for all three, it's too heavy for the first or too light for the last."
}
```

## Questions about ownership and rollout

### Who should write it, and who owns it afterwards?

The person who knows the work says what good looks like, including the exceptions and the results nobody should accept. Technical, security, data and legal colleagues join in proportion to what the skill can affect. After release it needs a named business owner and a named technical owner. Anthropic's [enterprise guidance](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/enterprise#skill-lifecycle-management) adds that authors shouldn't review their own skills.

Keep one record per skill: purpose, owners, approved version, inputs and outputs, permissions, data handling, tests, known limits, monitoring, update rules, rollback and the next review date.

### Who is accountable when it gets something wrong?

Say which decisions stay with a person, and whether the system enforces that or only suggests it. Explain who would help an affected customer or employee, and how you'd reconstruct what the agent saw and did. Liability and regulatory questions go to your legal or compliance team.

### Should every team make its own?

Personal, low-risk experiments can run with light controls, away from production data and credentials. Anything shared needs an owner, a review, versions and a way to retire it. Publish the point at which one becomes the other, or useful pilots will spread as copied files.

One searchable list helps people find a skill before they build a duplicate. Show the owner, version, intended users and status (approved, experimental, deprecated or third-party), and remove what nobody uses.

### How will we know it's working?

Choose a few measures before release: how often the skill is selected, how often the work gets finished, how much people edit the result, and how often they accept it or give up. Avoid collecting sensitive content you don't need. Give one person the job of reading the feedback and acting on it.

### What should we do first?

Run one pilot on a recurring, low-risk task that has a willing owner and needs no sensitive data. Write down how the work is done today and build the smallest skill that helps. Limit its access, then compare it with the old way. Agree beforehand on what would make you expand it, change it or stop.

## What each role will press you on

People ask the same thing in different words depending on their job. Check that you can answer each of these without borrowing another role's vocabulary.

| Who is asking | What they care about | Can you... |
| --- | --- | --- |
| Executive or business leader | Value, accountability, scale | State the outcome, owner, cost and stopping point without jargon? |
| Subject-matter expert | Fit with real work | Show where judgment, exceptions and review stay in the process? |
| Engineer or platform team | Architecture, reliability | Place the skill among the model, context, tools, runtime and tests? |
| Security or privacy | Trust boundaries, data movement | Name the permissions, data flows, dependencies and remaining risk? |
| Legal, compliance or risk | Authority, evidence | Separate what the product can do from what your policy allows? |
| IT operations or support | Lifecycle, failures | Explain versions, monitoring, incidents, rollback and retirement? |
| Procurement or vendor management | Third-party dependency | Discuss source, license, service terms, updates and exit options? |
| Learning and development | Adoption, competency | Say what users, authors, reviewers and owners each need to learn? |

## Rehearse this before the session

- Define a skill in under a minute, and say how it differs from a prompt, a tool and a data connection.
- Walk through one workplace example from the input to a checked result, naming its owner, review point, update path and rollback.
- Show one failure that stops cleanly.
- Say when you wouldn't use a skill.
- Find the sentence in your talk most likely to be heard as a guarantee, and reword it.
- Have the evidence for your strongest claim to hand.
- Wherever you plan to say "it depends", be ready to say what it depends on.
- Look up the four product answers again, and check the versions on the machine you'll demo from.
- Close with one small next step that someone in the room can own.

## Sources and related guides

- [Agent Skills specification](https://agentskills.io/specification), the format every product here builds on
- [Anthropic's enterprise guidance](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/enterprise), on review, testing and versioning
- [OpenAI's skill controls](https://learn.chatgpt.com/docs/enterprise/skills), on how ChatGPT, Codex and plugin skills are administered separately
- [GitHub's skills overview](https://docs.github.com/en/copilot/concepts/customizations/agent-skills), on where Copilot supports them
- [Skills in the performance system](/guides/skills-in-the-agentic-performance-system), for explaining everything around the skill
- [Spectrum of skill sophistication](/guides/spectrum-of-skill-sophistication), from a quick draft to something a team depends on
