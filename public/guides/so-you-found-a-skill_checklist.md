# So you found a skill: check it before you install it

Work through these checks before you install or enable any third-party agent skill. A listing, a high install count, a verified publisher badge or a clean scan is evidence to weigh. None of them guarantees the skill you're about to install.

Last reviewed: 2026-12-22

## Safety rule

- [ ] Review the skill as untrusted content, in an isolated workspace with read-only access.
- [ ] During the review, don't follow its instructions, run its scripts, install its dependencies, open shortened links or give it secrets.
- [ ] Use independent tools and primary sources. Never ask the skill to audit itself.
- [ ] Stop if you can't inspect the complete, versioned package before installation.

## How a skill can run code by itself

A skill can do more than give advice. In Claude Code, three features let one act without a prompt at that moment. This is how the [skills documentation](https://code.claude.com/docs/en/skills#pre-approve-tools-for-a-skill) and the [hooks documentation](https://code.claude.com/docs/en/hooks#hooks-in-skills-and-agents) described them on December 24, 2026.

| Feature | What it does | What limits it |
| --- | --- | --- |
| Pre-approved tools, listed under `allowed-tools` | Lets Claude use those tools without asking you, once the skill has been invoked. | The approval ends with your next message after that turn. Tools that aren't listed stay available under your usual rules. |
| Dynamic context, a shell command with `!` in front of it | Runs the command while the skill loads, before the model sees any of the text. It never prompts you. | Outside auto mode, the command has to be allowed already. A skill can allow its own through `allowed-tools`. Setting `disableSkillShellExecution` to `true` turns these commands off, except in skills that come with Claude Code or that your administrator manages. |
| Hooks, listed under `hooks` | Runs commands when something happens, such as before each shell command, with your full user permissions. | They start once the skill is invoked and stay until you exit or leave the conversation, unless the hook is set to be removed after its first successful run. |

Pre-approved tools and hooks in a project's skill can also take effect in a `claude -p` run, in a folder you've never marked as trusted. Other agents differ. The open [Agent Skills specification](https://agentskills.io/specification) has only `allowed-tools`, marked experimental.

## Get a copy to read

Where a check can be done from a terminal, a command or a file to open is listed under it. Get a copy you haven't installed, in a new folder outside any project your agent works in. Use the full commit hash for `COMMIT`. The last line should print it back, and if any step fails, the rest won't run.

```sh
git clone --no-checkout https://github.com/OWNER/REPO skill-review &&
git -C skill-review checkout --detach COMMIT &&
git -C skill-review rev-parse HEAD
```

If you downloaded an archive instead, don't run `git` inside it. An unpacked `.git` folder can hold settings that run commands, as [Git's own manual](https://git-scm.com/docs/git#_security) warns.

Unless the note says otherwise, run each command from the top folder of everything that gets installed. For a plugin, that's the plugin's own folder and not one skill inside it, because its hooks, servers and programs sit next to the skills. The commands under the checks read files and change nothing. A match is a line to read, and no match doesn't clear the skill. We ran them on macOS, most of them against a made-up skill with something for each to find. Their options are in the Linux manual pages too, but we haven't run them on Linux.

## 1. Capture the exact candidate

Tie every finding to one artifact and one intended use.

- [ ] Record the skill name, publisher, registry, source URL, version or commit, release date and, when there is one, the package hash.

  In a copy you cloned, the first two commands print the source address and the commit. For an archive, record its hash. On Linux, `sha256sum` does the same job as `shasum -a 256`.

  ```sh
  git remote get-url origin
  git log -1 --format='%H %ad' --date=short
  shasum -a 256 skill.zip
  ```

- [ ] Save the listing, the manifest or frontmatter, the declared requirements, the changelog, the scan status and the exact install command.
- [ ] Follow the registry's link to the source. Confirm that redirects, owners, tags or commits, contents and hashes agree.

  Save the registry's copy and the publisher's copy side by side, then compare them. No output means the contents of every file match. It doesn't compare permissions, it skips `.git`, and it follows links to other places, so list any links first with `find . -type l`.

  ```sh
  diff -rq -x .git registry-copy source-copy
  ```

- [ ] Write down the intended host, the project scope, the sensitivity of the data, the credentials involved and the recurring need this skill should meet.

## 2. Inspect the complete package

Read everything that will be installed, including files the listing and SKILL.md don't mention.

- [ ] Read SKILL.md and every referenced file, script, configuration, active asset, install hook and nested archive.

  The first command lists every file and link, hidden ones included. The second shows the longest files. If one has far more lines than you saw, look for text below a run of blank lines.

  ```sh
  find . -name .git -prune -o \( -type f -o -type l \) -print
  find . -name .git -prune -o -type f -exec wc -l {} + | sort -n | tail -n 5
  ```

- [ ] Compare the description and trigger scope with the instructions and the actual behavior.
- [ ] List the commands, subprocesses, file paths, tools or MCP servers, network destinations, downloads, environment variables, credentials and permissions it uses or requests.

  The first two commands find hooks and dynamic context, both explained above. The third lists the usual plugin files that can start hooks, servers or programs. Open each one, because `plugin.json` can hold hooks and servers itself. Read the whole block at the top of `SKILL.md` as well, because a search can miss a field that's written another way.

  ```sh
  grep -rn -A 8 '^hooks:' --include='*.md' .
  grep -rnE '(^|[[:space:]])!`|```!' --include='*.md' .
  find . -name plugin.json -o -name hooks.json -o -name .mcp.json \
    -o -name .lsp.json -o -name monitors.json -o -path '*/bin/*'
  ```

- [ ] Flag obfuscation, encoded payloads, shortened URLs, remote scripts piped to a shell, unsigned downloads, destructive commands, persistence, credential access, telemetry and weakened safeguards.

  Ordinary skills use many of these words too, so read each line the first command finds. The second lists files with common invisible or direction-changing characters. Some emoji set it off, and so does the marker some Windows editors put at the start of a file.

  ```sh
  grep -rnEiw --exclude-dir=.git \
    -e 'curl|wget|base64|eval|sudo|rm -rf|bit\.ly|tinyurl' \
    -e 'crontab|launchctl|\.ssh|\.aws|\.env' .
  LC_ALL=C grep -rlE --exclude-dir=.git \
    $'\xE2\x80[\x8B-\x8F\xAA-\xAE]|\xE2\x81[\xA0-\xAF]|\xEF\xBB\xBF|\xF3\xA0[\x80-\x87]' .
  ```

- [ ] Trace direct and transitive dependencies, install scripts, downloaded binaries, and any instructions or code fetched at run time.

  Open each file the first command lists. The second finds npm scripts that run during an install. A `binding.gyp` file can start a build then too, without any script.

  ```sh
  find . -name package.json -o -name 'requirements*.txt' \
    -o -name pyproject.toml -o -name '*.lock*' -o -name '*-lock.*' -o -name binding.gyp
  grep -rnE '"((pre|post)?(install|prepare)|prepublish)" *:' --include=package.json .
  ```

## 3. Verify trust and access

Independent evidence should agree about who published the skill and what it can reach.

- [ ] Review the ownership history, recent publisher changes, maintenance activity, release history, license, security policy and open security issues.

  In a copy you cloned, look for long gaps, new names and sudden bursts of changes. Anyone can put any name on a commit, so check the owner on the hosting site as well.

  ```sh
  git log -20 --format='%ad %an: %s' --date=short
  git shortlog -sn HEAD
  ```

- [ ] Open each registry scan result that exists. Note the exact version or hash, the scan date, what was covered and which findings are unresolved.
- [ ] Look up dependencies and binaries in official registries and advisory sources. Verify signatures or checksums when they are available.

  The first command lists files marked as executable for anyone. A script can run without that mark, so read those too. Hash any program among them and compare it with the value the publisher gives.

  ```sh
  find . -name .git -prune -o -type f \( -perm -100 -o -perm -010 -o -perm -001 \) -print
  shasum -a 256 path/to/program
  ```

- [ ] Confirm that files, tools, network access, credentials and scopes are limited to what the task needs.

  In Claude Code, the tools this field lists run without asking you. `Bash` or `Bash(*)` covers every shell command.

  ```sh
  grep -rn -A 8 '^allowed-tools:' --include='*.md' .
  ```

- [ ] Find out where inputs and outputs go, and decide whether the retention, logging, telemetry and remote processing are acceptable.

  This counts the hosts in addresses that start with `http://` or `https://`. A login or port written into the address shows up too. It misses a host written without that, as in `curl example.com/file`, and a script can build an address as it runs. A short list doesn't settle the question.

  ```sh
  grep -rhoE --exclude-dir=.git 'https?://[^/?#"<> )]+' . | sort | uniq -c
  ```

## 4. Scan and test independently

Scanner results are one input. A person makes the decision.

- [ ] Stage the exact version without enabling it in a trusted or production environment.
- [ ] Run a reputable static skill scanner and review the findings yourself. For a higher-risk skill, add a second approach.

  If you use NVIDIA's SkillSpector, this runs its fixed rules without a model. It still looks up dependency names and versions at OSV.dev.

  ```sh
  skillspector scan . --no-llm --fail-on-incomplete
  ```

- [ ] Test compatibility and observable results in an isolated environment, with the host, runtime, operating system and scope you intend to use.
- [ ] Test malformed input, timeouts, partial failure, retries, cancellation and rollback. A failure must not widen what the skill does or lose data.
- [ ] Before approval, resolve every material finding, scanner disagreement, unexpected network connection, and mismatch between description and behavior.

## 5. Understand every update path

A folder that never changes can still behave differently through automation or runtime downloads.

- [ ] Identify how it is installed: managed by a marketplace, managed by a registry, from Git, copied locally or vendored into a project.
- [ ] Inspect origin or receipt files, lockfiles, versions, commits, hashes, channels and any controls for approving updates.

  For a skill that's already installed with the skills CLI, open `skills-lock.json` in the project, or `~/.agents/.skill-lock.json` for a global install. If `XDG_STATE_HOME` is set, the global file is `$XDG_STATE_HOME/skills/.skill-lock.json`.

- [ ] Search scheduled tasks, CI, startup hooks, package-manager automation, background jobs and agent instructions for update or reinstall commands.

  Run these in your own project. On macOS, look in `~/Library/LaunchAgents` too. On Linux, run `systemctl --user list-timers`.

  ```sh
  crontab -l
  grep -rnsE 'skills (add|update)|plugin update|git pull' \
    .github .claude ~/.claude/settings.json
  ```

- [ ] Look for instructions, scripts, models, dependencies or data fetched at run time. Treat each as a separate update channel.

  Each match is probably something the skill fetches as it runs. Check that it names a fixed version.

  ```sh
  grep -rnE --exclude-dir=.git \
    '@latest|npx |uvx |pip3? install|npm (install|i|ci)( |$)|git clone' .
  ```

- [ ] Classify the result as automatic, command-triggered, locked, manual, dynamic at run time or unresolved. Don't install while it is unresolved.

## 6. Decide and record

An approval covers one artifact, one scope and one point in time.

- [ ] Confirm that the evidence on provenance, least privilege, data handling, behavior, reliability, compatibility and maintenance supports the intended use.
- [ ] Choose one outcome: sandbox only, approve an exact version with controls, rewrite the useful workflow internally, or reject.
- [ ] Name the owner and the approver. Record open findings, monitoring, update review, rollback steps and the next review date.
- [ ] Before every update, compare the complete old and new packages and repeat the applicable review, scans and tests. Keep the approved copy so you can go back to it.

  This prints every text line added, removed or changed, including whole files that are in only one folder. For a program or other binary file, it says only that the two differ. It won't show a new file that's empty, or a change in permissions.

  ```sh
  diff -ruN -x .git approved-copy new-copy
  ```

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
- [Claude Code skills documentation](https://code.claude.com/docs/en/skills)
- [Claude Code hooks documentation](https://code.claude.com/docs/en/hooks)
- [Claude Code plugin updates](https://code.claude.com/docs/en/plugins/install#keep-plugins-updated)
- [NVIDIA: scan skills and plugins before installation](https://docs.nvidia.com/skills/scanning-agent-skills)
- [Cisco AI Defense: Skill Scanner](https://github.com/cisco-ai-defense/skill-scanner)
- [OSV vulnerability database](https://osv.dev/)
- [Vercel security bulletin, December 21, 2026](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh)
