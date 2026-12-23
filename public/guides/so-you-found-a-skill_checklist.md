# So you found a skill: check it before you install it

Work through these checks before you install or enable any third-party agent skill. A listing, a high install count, a verified publisher badge or a clean scan is evidence to weigh. None of them guarantees the skill you're about to install.

Last reviewed: 2026-12-22

## Safety rule

- [ ] Review the skill as untrusted content, in an isolated workspace with read-only access.
- [ ] During the review, don't follow its instructions, run its scripts, install its dependencies, open shortened links or give it secrets.
- [ ] Use independent tools and primary sources. Never ask the skill to audit itself.
- [ ] Stop if you can't inspect the complete, versioned package before installation.

## 1. Capture the exact candidate

Tie every finding to one artifact and one intended use.

- [ ] Record the skill name, publisher, registry, source URL, version or commit, release date and, when there is one, the package hash.
- [ ] Save the listing, the manifest or frontmatter, the declared requirements, the changelog, the scan status and the exact install command.
- [ ] Follow the registry's link to the source. Confirm that redirects, owners, tags or commits, contents and hashes agree.
- [ ] Write down the intended host, the project scope, the sensitivity of the data, the credentials involved and the recurring need this skill should meet.

## 2. Inspect the complete package

Read everything that will be installed, including files the listing and SKILL.md don't mention.

- [ ] Read SKILL.md and every referenced file, script, configuration, active asset, install hook and nested archive.
- [ ] Compare the description and trigger scope with the instructions and the actual behavior.
- [ ] List the commands, subprocesses, file paths, tools or MCP servers, network destinations, downloads, environment variables, credentials and permissions it uses or requests.
- [ ] Flag obfuscation, encoded payloads, shortened URLs, remote scripts piped to a shell, unsigned downloads, destructive commands, persistence, credential access, telemetry and weakened safeguards.
- [ ] Trace direct and transitive dependencies, install scripts, downloaded binaries, and any instructions or code fetched at run time.

## 3. Verify trust and access

Independent evidence should agree about who published the skill and what it can reach.

- [ ] Review the ownership history, recent publisher changes, maintenance activity, release history, license, security policy and open security issues.
- [ ] Open each registry scan result that exists. Note the exact version or hash, the scan date, what was covered and which findings are unresolved.
- [ ] Look up dependencies and binaries in official registries and advisory sources. Verify signatures or checksums when they are available.
- [ ] Confirm that files, tools, network access, credentials and scopes are limited to what the task needs.
- [ ] Find out where inputs and outputs go, and decide whether the retention, logging, telemetry and remote processing are acceptable.

## 4. Scan and test independently

Scanner results are one input. A person makes the decision.

- [ ] Stage the exact version without enabling it in a trusted or production environment.
- [ ] Run a reputable static skill scanner and review the findings yourself. For a higher-risk skill, add a second approach.
- [ ] Test compatibility and observable results in an isolated environment, with the host, runtime, operating system and scope you intend to use.
- [ ] Test malformed input, timeouts, partial failure, retries, cancellation and rollback. A failure must not widen what the skill does or lose data.
- [ ] Before approval, resolve every material finding, scanner disagreement, unexpected network connection, and mismatch between description and behavior.

## 5. Understand every update path

A folder that never changes can still behave differently through automation or runtime downloads.

- [ ] Identify how it is installed: managed by a marketplace, managed by a registry, from Git, copied locally or vendored into a project.
- [ ] Inspect origin or receipt files, lockfiles, versions, commits, hashes, channels and any controls for approving updates.
- [ ] Search scheduled tasks, CI, startup hooks, package-manager automation, background jobs and agent instructions for update or reinstall commands.
- [ ] Look for instructions, scripts, models, dependencies or data fetched at run time. Treat each as a separate update channel.
- [ ] Classify the result as automatic, command-triggered, locked, manual, dynamic at run time or unresolved. Don't install while it is unresolved.

## 6. Decide and record

An approval covers one artifact, one scope and one point in time.

- [ ] Confirm that the evidence on provenance, least privilege, data handling, behavior, reliability, compatibility and maintenance supports the intended use.
- [ ] Choose one outcome: sandbox only, approve an exact version with controls, rewrite the useful workflow internally, or reject.
- [ ] Name the owner and the approver. Record open findings, monitoring, update review, rollback steps and the next review date.
- [ ] Before every update, compare the complete old and new packages and repeat the applicable review, scans and tests. Keep the approved copy so you can go back to it.

## Higher-risk use

If the skill can reach sensitive data, money, production systems, messaging, identity or destructive tools, require a named human approver, organizational policy checks, stronger isolation and more than one review method.

## Decision outcomes

- **Sandbox only:** Use low-value data, least privilege and monitoring, with no production credentials.
- **Approve with controls:** Approve one version or hash with a restricted scope, a named owner, update review, monitoring and rollback.
- **Rewrite internally:** Keep the useful workflow when the third party's provenance, permissions or maintenance fall short.
- **Reject:** Stop for unresolved provenance, hidden behavior, excess privilege, risky data handling, material findings, no rollback or unknown update behavior.

## Evidence record

```text
Skill and publisher:
Registry and source URLs:
Approved version, commit, and hash:
Intended host, scope, and purpose:
Files, scripts, dependencies, and binaries reviewed:
Permissions, credentials, and data handling:
Network destinations and runtime fetches:
Scanner names, versions, dates, and results:
Reliability and compatibility evidence:
Update classification and evidence:
Controls, monitoring, and rollback:
Open findings:
Decision, approver, owner, and review date:
```

## Primary references

- [Agent Skills specification](https://agentskills.io/specification)
- [OpenClaw skills documentation](https://docs.openclaw.ai/tools/skills)
- [ClawHub quickstart](https://github.com/openclaw/clawhub/blob/main/docs/quickstart.md)
- [skills CLI command reference](https://github.com/vercel-labs/skills/blob/main/docs/commands.md)
- [Claude Code plugin updates](https://code.claude.com/docs/en/plugins/install#keep-plugins-updated)
- [NVIDIA: scan skills and plugins before installation](https://docs.nvidia.com/skills/scanning-agent-skills)
- [Cisco AI Defense: Skill Scanner](https://github.com/cisco-ai-defense/skill-scanner)
- [OSV vulnerability database](https://osv.dev/)
- [Vercel security bulletin, December 21, 2026](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh)
