# Langfuse CLI beta: security review

*This library found no malicious behavior in the code it read. Version 1.3.0-beta.2 can still publish a stray secret or contact the wrong project if it's set up carelessly.*

The 1.3 beta of the [Langfuse CLI](https://langfuse.com/docs/api-and-data-platform/features/cli) can install agent skills from a Langfuse project and publish your own skills to it. On October 16, 2026, this library reviewed one exact package, `@langfuse/cli@1.3.0-beta.2`, by reading its code. The package was never installed or run, and no account or credentials were used.

The review recorded five caveats. Three of them need attention before you give the CLI a project key, because each one turns an ordinary mistake into a leak or a mix-up: a leftover host setting, an extra file in a skill folder, or a lockfile trusted for more than it records.

This was a targeted review by a local coding agent (Codex), not a comprehensive audit, and it had no independent outside audit. Its advice was to hold off installing until you've chosen this exact version and planned a controlled trial. It doesn't clear later releases, or any skill you download through the CLI.

## A newer version has replaced this beta

As of December 22, 2026, the [npm package record](https://registry.npmjs.org/@langfuse%2Fcli) lists 1.6.0 as the latest version, and the skills commands have been in [stable releases](https://github.com/langfuse/langfuse-cli/releases) since November. The `beta` tag has moved to 1.3.0-beta.3. If you install by tag, or without naming a version, you get code this library hasn't read.

**Primary source:** two later changes bear on the findings below. Inside a Git checkout, `skills push` now [leaves out ignored files](https://github.com/langfuse/langfuse-cli/pull/31), and a dry run lists what it included and excluded. The [1.6.0 README](https://github.com/langfuse/langfuse-cli/blob/v1.6.0/README.md) warns that files already tracked by Git are still uploaded, even when an ignore rule matches them. It adds that excluding a file later doesn't take it out of older versions, so replace any secret you've already published. Packages from 1.3.1 onward also carry a [provenance attestation](https://docs.npmjs.com/generating-provenance-statements), a signed record of where and how the package was built. The beta had none.

## Four checks before a trial

```diagram
{
  "kind": "decision",
  "title": "Are you ready to try the reviewed beta?",
  "questions": [
    { "question": "Are you installing exactly 1.3.0-beta.2?", "exit": { "when": "No", "outcome": "This review doesn't cover it. Review the version you'll run.", "tone": "stop" } },
    { "question": "Have you set the full HTTPS host, with no conflicting host variable?", "exit": { "when": "No", "outcome": "Fix the host first. Your key goes to whichever address wins.", "tone": "stop" } },
    { "question": "Does the folder you'd push hold only files you mean to publish?", "exit": { "when": "No", "outcome": "Copy the skill to a clean staging folder and check it there.", "tone": "review" } },
    { "question": "Has someone read each skill you plan to install?", "exit": { "when": "No", "outcome": "Read it before an agent can load it.", "tone": "review" } }
  ],
  "otherwise": { "outcome": "Start with one skill at a numeric version, in a throwaway project.", "tone": "ready" },
  "caption": "The checks come from findings LF-SEC-01 to LF-SEC-03 and the review's advice for a trial. Passing them makes a mistake less likely. It doesn't certify the CLI."
}
```

Installing the CLI and giving it a key are two separate decisions, and each needs its own approval. This review did neither.

Create the key inside the throwaway project, for this trial only. Langfuse [project API keys](https://langfuse.com/docs/administration/rbac#api-keys) reach one project and default to full access, so pick the narrowest permissions that cover the trial. Don't use an organization key, which works in every project the organization has.

After the first install, look at the lockfile and the new files before you let an agent load them.

## The five findings

P2 marks a configuration, disclosure or reproducibility caveat to deal with before use. P3 marks behavior to plan for. None of them is a confirmed remote exploit. The [detailed review](/guides/langfuse-cli-beta-security-review/detailed-review) gives the code location for each one.

### LF-SEC-01 (P2): a leftover host variable can win

The CLI chooses its host in this order: `--host`, `LANGFUSE_BASE_URL`, `LANGFUSE_HOST`, then `https://cloud.langfuse.com`. A file passed with `--env` replaces shell variables only when the names match. Suppose your shell still has `LANGFUSE_BASE_URL` from another project and your env file sets `LANGFUSE_HOST`. The old shell value wins, and your key goes to that address.

![A cabinet with four numbered address slots, fed by a key chute. The key drops past the empty --host slot and is turned into slot 2, LANGFUSE_BASE_URL, which holds an old address card from another project, so it never reaches the right card in slot 3, LANGFUSE_HOST, or the default cloud.langfuse.com in slot 4.](/guides/visuals/langfuse-host.webp "An example with no --host flag. The leftover address in slot 2 matches first, so slot 3 is never used.")

The CLI accepts any self-hosted URL. It doesn't require HTTPS, and it doesn't check that a key belongs to the region or project you had in mind. Set the full HTTPS host yourself and give both variables the same value. Keep secret keys off the command line, where shell history and process lists can expose them.

The CLI reads an env file only when you name one with `--env`. The review found no automatic search for credentials across a project.

### LF-SEC-02 (P2): push uploads every supported text file

`skills push` collects every regular file under the skill folder that has a supported text extension, up to 200 files and 1,000,000 bytes in total. Supported types include documents, configs, JSON and YAML, logs, and scripts such as `.sh`, `.py` and `.js`. If you push one skill and it contains an unsupported file, the push fails. With `--recursive`, the CLI marks that skill as skipped and carries on publishing the others, so check the output for skipped skills.

The beta doesn't scan for secrets, block risky filenames or read `.gitignore`. A token in `notes.txt` or `.settings.json` would be published. A `.env` file does block its own skill, but only because the extension isn't on the list, so don't rely on that as protection. Push from a separate folder that contains only files you've checked.

### LF-SEC-03 (P2): the lockfile doesn't say where a skill came from

```diagram
{
  "kind": "compare",
  "title": "What langfuse-skills.lock.json keeps for each skill",
  "columns": [
    {
      "label": "Recorded",
      "tone": "ready",
      "items": ["Install path", "Skill name", "Selector, such as a label or version", "Numeric version"]
    },
    {
      "label": "Not recorded",
      "tone": "review",
      "items": ["Langfuse host", "Project ID", "File digest", "Publisher signature"]
    }
  ],
  "caption": "If you switch hosts or keys, the same name and version can resolve to a different project's content."
}
```

Running `skills install` with no name restores the locked version numbers. `skills update` follows saved labels, so its result can change when someone moves a label. Skills pinned to a number stay where they are.

The CLI does check each download against a hash, but the hash comes from the same service as the file. That catches corruption. It can't tell you who wrote the skill or whether its instructions are safe to follow. Review lockfile changes in Git, limit who can move labels, and read each skill. The server's own handling of versions, permissions and audit logs can't be judged from the CLI's code.

### LF-SEC-04 (P3): a dry run still goes online

`skills push --dry-run` reads and hashes your local files, then sends authenticated requests for the current `latest` manifest so it can compare them. In the code that was reviewed, it doesn't upload content, move labels or write the lockfile. The host does see the names of the skills you asked about.

### LF-SEC-05 (P3): forced and bulk operations need a checkpoint

Install and update refuse to replace a skill folder with local changes unless you add `--force`. With it, edited or extra files in that folder can be lost. Commands that cover several skills handle them one at a time, so if one fails, the installs or publications before it stay in place. A push with changed content creates a complete new version, and any file you leave out is missing from it. If nothing changed, the CLI keeps the existing version and can still add a label to it.

Save your local work, then check the file list and labels before you run either kind of command. If a trial goes wrong, stop, see which operations succeeded, and restore only the affected files. Only an authorized editor can move a label back. Reverting the lockfile doesn't undo a remote promotion.

## Protections the review confirmed

- The CLI checks each downloaded file's length and SHA-256 hash before writing it. It checks the staged folder again before replacing the old one.
- Skills install under `.agents/skills` by default. Installs must stay inside the project, and their folders can't overlap. `--no-lockfile` allows folders outside the project and stops the check against earlier installs. Folders in the same command still can't overlap.
- A skill must have a root `SKILL.md`. Duplicate paths and paths that lead outside the skill folder are rejected. Files are written with `0644` permissions, which don't allow execution, and nothing is run.
- Push refuses symlinks and anything else that isn't a regular file, and it reads the `SKILL.md` header with YAML aliases disabled. This review didn't test what happens when files change during a push, so don't treat these checks as a sandbox.
- Requests for hosted skills send credentials only to the configured endpoint, refuse redirects and time out. The general API client, the health check and `get-skill` keep the default redirect behavior.
- The review found no hidden telemetry and no code that starts another process. Four places in the code start network requests: to the configured API, the configured skills endpoint, the configured health endpoint and GitHub. One command can send several requests.
- `--curl` prints a command without running it, and hides the authorization unless you add `--show-secrets`.

The GitHub request belongs to `get-skill`, which prints Langfuse's own `SKILL.md` from the main branch. It installs nothing, but the text isn't pinned to a version or checked against a hash. Read it before you pass it to an agent.

## Why the scanner reported 100/CRITICAL

**Independent finding:** NVIDIA [SkillSpector](https://github.com/NVIDIA/SkillSpector) 2.12.0, in static-only mode, returned **100/CRITICAL · DO_NOT_INSTALL** with 143 flags. That is the scanner's raw output and it stays on the record. Reading the flagged code explains the flags without turning the result into a pass.

```diagram
{
  "kind": "share",
  "title": "One pattern produced most of the flags",
  "whole": "143 flags in the October 16, 2026 scan",
  "parts": [
    { "label": "DELETE paths in seven bundled API definitions", "value": 128, "display": "128", "tone": "accent" },
    { "label": "Version ranges for development dependencies", "value": 8, "display": "8", "tone": "neutral" },
    { "label": "Everything else, listed below", "value": 7, "display": "7", "tone": "review" }
  ],
  "caption": "The scanner rated the DELETE matches high severity. They describe API operations the CLI can call, and each one runs only when the user picks that command.",
  "source": { "label": "Static-scan receipt", "href": "/data/security-reviews/langfuse-cli/2026-10-16/cli-static-summary.json" }
}
```

| Rule and severity | Flags | What the code review found |
| --- | --- | --- |
| PE3, high | 2 | Documented examples of `--env .env`. No sign of credential hunting. |
| YR1, high | 1 | Generic handling of API cookie parameters, next to the code that builds the login header. It doesn't read browser cookies. |
| RP1, medium | 1 | A README example with an unpinned `npx` command, which the scanner read as an MCP server. Pin the version anyway. |
| E1, medium | 1 | The address of the API documentation. |
| AS3, medium | 1 | The public GitHub path that `get-skill` reads. |
| SC4, low | 1 | Counted in the receipt; the review doesn't discuss it. |

## What the review leaves open

| Check | Result on October 16, 2026 | Still unknown |
| --- | --- | --- |
| Scanner coverage | **30.8%**: 4 files fully inspected, 9 partially | Bundled code and generated definitions hit parser limits. The AST and taint analyzers didn't apply. |
| Known vulnerabilities | The OSV lookup failed because of sandbox networking | Whether any bundled dependency has a published advisory. |
| Package integrity | SHA-1 and SHA-512 matched; two npm signatures verified | How the package was built. No provenance attestation was found. |
| Source match | The README matched commit `b25734a55a90cdf767d98753279b18b4d1145b94` byte for byte | Whether the executable matches its source. It wasn't rebuilt. |
| Prompt-injection patterns | Seven high-signal OWASP checks, zero matches | Whether injection is absent. Pattern checks can't show that. |

The package has 13 files and 1,181,168 unpacked bytes. It declares no external runtime dependencies and no install scripts, but its bundle contains third-party code. The YAML and Zod libraries inside it were read selectively. Zod can build validation functions at runtime; the review found no path from skill content to a shell.

There were no runtime tests, no hostile filesystem tests, and no tests of Langfuse's servers or permissions. To confirm you have the same package, compare its SHA-256:

```text
55eadceb86b179dcb149cfa738aea8ed5df415a791c65a0f091ab7a3c3e404a7
```

## Turn off AI data use for product improvement

Langfuse has an organization-wide switch that lets it use data from its AI features to improve the product. This library recommends turning it off. **Primary source:** Langfuse's [AI features page](https://langfuse.com/security/ai-features) says that with sharing on, Langfuse and its service providers may keep the inputs, outputs and traces, though not to train models. The setting covers every user and project in the organization, and turning it off leaves the AI features working.

1. Ask an organization admin or owner to open **Settings > Org Settings > General**.
2. Under **AI Features**, turn off **AI Data Use for Product/Service Improvement**.
3. Reload the page and confirm the switch is still off.

![Langfuse AI Features settings showing the separate AI Data Use for Product/Service Improvement switch in the off position.](/guides/langfuse-ai-data-use-setting.png "Screenshot and settings path supplied on October 16, 2026. The upper switch controls the AI features; the lower one controls data sharing. The review changed no account settings.")

The CLI still sends API requests and skill uploads to the Langfuse host you configured, whatever this switch says. An admin or owner can turn it back on later. Read the current data policy before doing that.

## Evidence files and sources

- [Detailed review](/guides/langfuse-cli-beta-security-review/detailed-review), with the original findings and code locations
- [Static-scan receipt](/data/security-reviews/langfuse-cli/2026-10-16/cli-static-summary.json), with the score, flag counts and coverage
- [Privacy review receipt](/data/security-reviews/langfuse-cli/2026-10-16/privacy-review.json), which records that the published review needed no redactions and that the screenshot shows no personal or account identifiers
- [Reviewed npm package](https://registry.npmjs.org/@langfuse/cli/-/cli-1.3.0-beta.2.tgz) (a direct download) and its [README at that commit](https://github.com/langfuse/langfuse-cli/blob/b25734a55a90cdf767d98753279b18b4d1145b94/README.md)
- [Skill Management overview](https://langfuse.com/docs/skill-management/overview) and [Skills API reference](https://api.reference.langfuse.com/#tag/skills), for current behavior
- [OWASP injection guidance](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html), background for the pattern checks
- [Pre-install checklist](/guides/so-you-found-a-skill-checklist), for reviewing each skill you download
- [Skill security over time](/guides/skill-security-over-time), on what to recheck when a skill changes
