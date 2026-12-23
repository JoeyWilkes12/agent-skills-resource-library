# A skill review covers one version on one day

*The files, the programs they download and the pages they read can all change after you approve a skill. Pin what you reviewed, write down what you checked, and decide again when something moves.*

In July 2026, a family of skills began collecting installs on skills.sh while its files were exact copies of a real project's skills. Six days later the publisher added malicious setup instructions under the same names. Zenity Labs, which [traced the campaign](https://labs.zenity.io/post/attackers-target-agents-via-the-skill-supply-chain), says the listings showed more than 1.7 million installs before they were removed on August 2. That counter adds up installs across skills, so it doesn't tell you how many people were affected.

Reading those files on July 5 would have turned up nothing wrong. Checking the publisher might have: the GitHub organization was a look-alike of the real project's, created three days earlier.

Treat an approval as a statement about one set of files, read on one date, for one use. This applies to any skill you didn't write, and most of all to skills that run scripts, download programs or read remote pages.

```diagram
{
  "kind": "flow",
  "title": "The listing earned trust before the files changed",
  "steps": [
    { "stat": "July 5", "label": "Clean copies listed", "detail": "The first installs appear on skills.sh" },
    { "stat": "July 6", "label": "Repository changes", "detail": "A loader is added outside the skill files", "tone": "review" },
    { "stat": "July 11", "label": "Skill files change", "detail": "Setup steps now tell agents to fetch and run code", "tone": "stop" },
    { "stat": "August 2", "label": "Listings removed", "detail": "Copies may remain on machines and in other directories" }
  ],
  "caption": "The harmful command sat in a second file that agents opened only when they needed setup steps. A reviewer who read SKILL.md alone would have missed it. Dates are UTC.",
  "source": { "label": "Zenity Labs timeline", "href": "https://labs.zenity.io/post/attackers-target-agents-via-the-skill-supply-chain" }
}
```

## What a pinned commit doesn't hold still

Pinning a commit fixes the files in the skill folder. The rest of what the agent runs, reads and can reach may keep moving.

```diagram
{
  "kind": "layers",
  "title": "Only the first layer is fixed by a commit",
  "axis": { "from": "Fixed by the pin", "to": "Can change without a new commit" },
  "layers": [
    { "label": "Skill files", "detail": "Instructions, scripts and references at the commit you reviewed", "tone": "ready" },
    { "label": "Downloaded programs and packages", "detail": "Can change unless each one is checked against a digest you recorded" },
    { "label": "Remote pages and services", "detail": "Whatever the server returns on the day" },
    { "label": "The agent, its tools and its credentials", "detail": "A new connector widens what the same instructions can reach" },
    { "label": "Hooks, settings and saved memory", "detail": "Left by earlier runs, often outside the skill folder" }
  ],
  "caption": "A skill that reads a page at run time can behave differently tomorrow with every local file unchanged."
}
```

What you know about a version can change too. When someone publishes a vulnerability in the one you pinned, its files haven't moved, but you still have to patch, replace or retire it.

## Pin the exact files you reviewed

Choose a commit with a history you can read, behavior you want and evidence that matches its files. Age settles nothing: an old commit may carry known defects, and a new one may contain the fix. Install totals don't help either, because they don't say which commit people installed.

Record the full 40-character commit and a SHA-256 hash for every file, including scripts, references, manifests and lockfiles. Keep your own copy, so you can compare against it later and go back to it.

Whether the pin holds also depends on your tools:

- The skills CLI has changed its pin syntax. Current docs put a tag or full commit [after the @ sign](https://github.com/vercel-labs/skills/blob/v1.12.2/docs/commands.md), as in `owner/repo@<commit> --skill <name>`. In v1.7.2, which this library checked in October, [the parser](https://github.com/vercel-labs/skills/blob/v1.7.2/src/source-parser.ts) read `@` as a skill name and took the commit after `#`. Check the version you run, and prefer a commit to a tag, since a tag can be moved.
- Some clients update on their own. Claude Code [updates plugins automatically](https://code.claude.com/docs/en/discover-plugins) from most official Anthropic marketplaces unless you turn that off. Most third-party marketplaces have it off by default.
- `npx skills check` reports upstream updates and local edits, and leaves your files alone.

## Write a receipt for each approved version

A receipt is what lets you say later that something changed. Use one per approved version, and write "unknown" where you don't know. This template is ours to adapt, and no standard requires it.

```text
Skill / canonical origin:
Repository / skill directory:
Full commit / artifact hashes:
Included files / dependencies / remote references:
Audit provider / URL / displayed date and timezone:
Audit revision and scope match: yes / no / unknown
Static scan / raw-artifact semantic review:
Reviewer / review date / material exclusions:
Allowed project, tools, credentials, and network destinations:
Isolated test and observed actions:
Decision: quarantine / approve for stated scope / reject
Prior approved version / rollback location:
Next review date / update triggers:
```

Approve a version only for the project, tools and access named in its receipt. Until you've settled where it came from, everything it contains, its riskiest behavior and any gap in the review, keep it in quarantine: a folder your agent doesn't load skills from.

Note which credentials the skill could reach, never their values. Say whether the reviewer read the whole skill, selected parts or a summary, because a summary can't tell you what it left out.

Published audits belong in the receipt with their limits. If the audit page names no commit, write "unknown" beside revision match. Don't attach its verdict to an older commit, a newer release or a skill with a similar name. The [skills.sh audit guide](/guides/vercel-skills-sh-security-check) explains how to read those pages, and the [skill checklist](/guides/so-you-found-a-skill-checklist) covers a first review.

## Decide again before an update goes live

Compare the new version with the receipt: instructions, scripts, dependencies, URLs, hooks and permissions. Then scan the complete new files again.

```diagram
{
  "kind": "decision",
  "title": "What to do when something changes",
  "questions": [
    { "question": "Is there an advisory, a worse audit verdict, or behavior you didn't expect?", "exit": { "when": "Yes", "outcome": "Stop loading it and investigate", "tone": "stop" } },
    { "question": "Has the owner, an audit verdict, a file, a dependency, a network destination or a permission changed?", "exit": { "when": "No", "outcome": "Keep the approval for the same use and date the check", "tone": "ready" } },
    { "question": "Have you read the full difference and tested it away from real work?", "exit": { "when": "No", "outcome": "Stay on the approved version", "tone": "review" } },
    { "question": "Is its origin, a file, a risky behavior or a gap in the review still unexplained?", "exit": { "when": "Yes", "outcome": "Keep the new version in quarantine", "tone": "stop" } }
  ],
  "otherwise": { "outcome": "Decide on the new version, and write a receipt for the use you approve", "tone": "ready" },
  "caption": "A major change to the agent or its host application counts as a change too, even when the skill is identical."
}
```

Remote pages and advisories change without an update, so check on a schedule too. We suggest monthly for skills in active use and quarterly for occasional, isolated use. Shorten that when misuse would be costly.

Don't let an unattended update stand in for this step. The skills CLI does look up skills.sh audits when it updates a public GitHub skill. But when a script or a coding agent runs it, a medium or high finding [only prints a warning](https://github.com/vercel-labs/skills/releases/tag/v1.12.1), and the `-y` flag passes a critical one. Some settings, a failed request or a restore from a lockfile [skip the lookup](/guides/vercel-skills-sh-security-check#skills-cli) altogether.

## Skills fetched mid-task are hard to pin

Some MCP servers (add-on tools an agent can call) find a skill and load it while the agent is working. Unless the server names the exact commit it loaded, you can't tell whether that's the version you approved.

[Skillselion's MCP server](https://github.com/skillselion/skillselion-mcp) is one example. Its README says it puts a skill's instructions in the agent's context and its bundled files on disk, and can merge the rules of about five matching skills into one digest. An optional setup command registers the server globally and adds a hook that runs at the start of each session. The README also says it sends a scrubbed search query, the matched skill, the candidates it ranked and a random run ID, with an opt-out. We haven't tested those claims, and nothing here is a finding against Skillselion.

The risk comes from the design. Fetched instructions can steer an agent that already holds other tools, so the server needs no email or deployment access of its own to cause harm through yours. OWASP's [MCP security cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html) covers poisoned tools, data leaked through ordinary calls and tools that change after approval. It advises treating every tool response as untrusted, including those from approved servers.

A "read-only" label doesn't settle it. The MCP specification tells clients to [treat tool annotations as untrusted](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) unless the server is trusted, and its maintainers say guarantees have to come from [network controls or sandboxing](https://blog.modelcontextprotocol.io/posts/2026-03-16-tool-annotations/).

The [Skillselion directory](https://skillselion.com/) is still useful for finding candidates without the loader. It passes along third-party audit verdicts, runs no scan of its own and says those signals are no safety guarantee. Its [methodology page](https://skillselion.com/research/methodology) adds that installs are cumulative events, that one bundle install counts every skill in it, and that its own "Verified-Safe" and trust-score fields are empty.

## Test in isolation and keep a way back

![A magnifying glass over one pinned card, with a thread running through later versions and back to the first.](/guides/skill-security-over-time.png "A receipt and a saved copy let you return to the version you reviewed.")

Test a quarantined version in a throwaway project with narrow file access, restricted network access, no valuable credentials and automatic hooks turned off. Record the tools it used, the destinations it contacted and anything you approved along the way. Leave secrets and private content out of these records. A good result doesn't tell you what the agent did to get there.

If an approved skill starts behaving differently:

1. Stop it loading automatically and take it out of sensitive work.
2. Keep the files and the relevant logs for the investigation, under the same rule about secrets.
3. Check saved memory, hooks, settings and generated scripts for instructions you didn't approve, then start a fresh session.
4. Go back to the earlier version only after checking that the incident didn't reach it, a shared dependency or your credentials.
5. Decide separately whether to revoke and replace credentials. Restoring files doesn't recall data that has already left.

## Ten weeks changed two verdicts on one listing

Impeccable is a popular design skill. We recorded its [skills.sh listing](https://www.skills.sh/pbakaus/impeccable/impeccable), `pbakaus/impeccable/impeccable`, on October 9, 2026 in Denver, and opened the same pages again on December 22. Times are as displayed. The pages give no timezone, and in October they already read October 10.

| Provider | October record | December 22 reading |
| --- | --- | --- |
| [Gen](https://www.skills.sh/pbakaus/impeccable/impeccable/security/agent-trust-hub) Agent Trust Hub | PASS / SAFE, Oct 10, 01:34 AM. Described binary downloads and execution, exposure to indirect prompt injection, and persistent detector hooks. | Pass / SAFE, Dec 22, 09:58 PM. Still lists remote code execution, external downloads and command execution. |
| [Socket](https://www.skills.sh/pbakaus/impeccable/impeccable/security/socket) | WARN / one LOW anomaly, Oct 10, 01:35 AM. Flagged `scripts/modern-screenshot.umd.js` for loading remote DOM and CSS resources and accepting caller-provided Web Workers. | Pass, Dec 22, 09:58 PM. No alert shown. |
| [Snyk](https://www.skills.sh/pbakaus/impeccable/impeccable/security/snyk) | PASS / LOW, Oct 10, 01:33 AM. No issues detected. | Warn / MEDIUM, Dec 22, 09:57 PM. Two issues: exposure to third-party content, and changes to system services. |

Displayed installs went from 322.5K to 506.6K over the same period, and the author published [31 skill releases](https://github.com/pbakaus/impeccable/releases), from v4.5.2 to v4.13.20. Neither set of audits names a commit, so we can't say which release either describes. Socket shows a package snapshot instead: `6bfbdc7f53f3a0817f9ac74401a9e3c7b27ef02527081555b5fa954b9da42a06` in October, and a different one now. That identifier isn't a Git commit, and we never matched the October one to a release.

Three details from October belong in the record:

- Socket gave its anomaly 62% confidence and 50% severity, and said it saw no definitive signs of malware. It showed no finding ID and no fix.
- Gen's report described an engine and its checksum both coming from the author's GitHub. A checksum from the same place shows the download is intact, and says nothing independent about who built it.
- Cached copies of these pages disagreed with the live ones, including a Snyk result from September 15.

## What our October review of Impeccable found

This review describes one version: [release skill-v4.5.2](https://github.com/pbakaus/impeccable/releases/tag/skill-v4.5.2), published October 9 at 09:30 MDT, at [commit d631a88](https://github.com/pbakaus/impeccable/commit/d631a8827f99414d2b6daba4ef08b7f8701751d7) (`d631a8827f99414d2b6daba4ef08b7f8701751d7`), which names engine v0.1.14. We downloaded the 62 files of its Codex variant, `.agents/skills/impeccable`, and checked them against Git's identifiers. We didn't install, load or run any of it. The review finished on October 10.

SkillSpector 2.12.0, a [static scanner from NVIDIA](https://github.com/NVIDIA/skillspector) at commit `5edc347c320bd516f8ff38df200a63831bf92e80`, returned 100 / CRITICAL / DO_NOT_INSTALL. It listed 49 entries (11 HIGH, 38 MEDIUM) with 25 distinct match fingerprints. It read 54 files fully and eight partly, or 87.1% coverage. Several high alerts were about scanner limits or ordinary design wording, so the score doesn't show malicious intent. Seven OWASP example patterns matched nothing, which doesn't show safety. The scan used no language model, ran with network access and subprocesses blocked, and couldn't check for current dependency vulnerabilities.

We then read the instructions, both launchers, selected references and parts of the larger browser code. Three things matter for anyone pinning this version:

- The pin didn't fix the engine. [The launcher](https://github.com/pbakaus/impeccable/blob/d631a8827f99414d2b6daba4ef08b7f8701751d7/.agents/skills/impeccable/scripts/impeccable) could pick an environment override, a neighboring binary or one already in the home folder before the versioned copy. Its probe tested compatibility, and didn't check the version or who built the binary. Only a fresh download was verified: the launcher refused one whose checksum was missing or didn't match, though that checksum came from the same place as the engine.
- Helper output became instructions. [The live workflow](https://github.com/pbakaus/impeccable/blob/d631a8827f99414d2b6daba4ef08b7f8701751d7/.agents/skills/impeccable/reference/live.md) gave text returned by a helper program authority over the agent, and asked for broad permission to run commands. If the helper were compromised, or repeated hostile text from a page, it could steer the agent. Nothing it prints counts as permission: the host's restrictions and your own approvals still decide every action. We didn't find a working exploit.
- It left things behind. [Hooks](https://github.com/pbakaus/impeccable/blob/d631a8827f99414d2b6daba4ef08b7f8701751d7/.agents/skills/impeccable/reference/hooks.md), project settings, injected development scripts and session state affect later runs, and some maintenance examples named a package with no version. Deleting the skill folder doesn't undo them.

The browser code also inserted component markup into the page and fetched stylesheets and fonts for screenshots. We didn't establish whether an attacker could supply that markup, or whether the server validates it. The helper traffic we saw went to localhost, which doesn't prove that nothing leaves the machine. On the other side, the documents prohibit injection in production, require a visible diff and your consent before the development content security policy changes, and explain how to approve and remove hooks. We read those rules and didn't test whether the software enforces them.

We decided to keep that version quarantined until the engine's origin, its enforcement and an isolated test were settled. We didn't review the engine's source, the released binaries, runtime dependencies, other client variants or live behavior. We make no claim of malware and give no approval to install. The [focused review](/guides/impeccable-focused-review.md) and the [evidence receipt with file hashes](/guides/impeccable-review-receipt.json) hold the detail.

Upstream has moved on since. In v4.13.20, [the current launcher](https://github.com/pbakaus/impeccable/blob/skill-v4.13.20/.agents/skills/impeccable/scripts/impeccable) checks each engine it downloads against a checksum list inside the skill. A cached engine that passed before can run again without a new hash, if its size and date still fit the saved record. Neighboring and home-folder binaries must report the expected version. One found on the system path only has to answer the probe, and one named in the `IMPECCABLE_BIN` setting runs unchecked. We read that one script on December 22 and haven't reviewed the release. It would need a receipt of its own.

## Sources and related guides

- [Zenity Labs campaign report](https://labs.zenity.io/post/attackers-target-agents-via-the-skill-supply-chain), with a timeline and indicators of compromise
- [JFrog campaign report](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/), on the December attack through skills.sh, published December 21, 2026 and still being updated
- [skills.sh audit guide](/guides/vercel-skills-sh-security-check), on what the published verdicts can and can't tell you
- [Skill checklist](/guides/so-you-found-a-skill-checklist), for a first review
- [When not to use a skill](/guides/when-not-to-use-a-skill), if the maintenance looks like more than the skill is worth
