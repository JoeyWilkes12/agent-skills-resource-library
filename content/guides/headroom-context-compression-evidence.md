---
publisher: Resource Library
source: https://github.com/headroomlabs-ai/headroom
last_verified: 2026-12-22
---

# Headroom cuts tokens, but doesn't reliably cut the bill

*Two benchmarks of older versions found that Claude Code cost 44% and 48% more with Headroom. Small tests of today's default setting haven't shown a dependable saving. This guide also covers our September 2026 security scan.*

[Headroom](https://github.com/headroomlabs-ai/headroom) is open source software that shortens what an AI agent reads, such as logs and search results, before the text reaches the model. Its publisher advertises 20% fewer tokens for coding agents and 60–95% fewer for JSON.

It does shrink bulky, repetitive data, but smaller payloads haven't led to dependably smaller bills:

- With the setting Headroom used by default until July 2026, Claude Code cost 44% and 48% more in the two largest tests of it. Two smaller tests on Claude found a 32% increase and no detectable change.
- With today's default, three small tests on Claude found costs about level. One of them first measured a 12% saving, which was gone when the test was repeated a month later.
- On OpenAI's Codex, older versions came out 12.5% cheaper in one test and about 55% more expensive in another.

To know what it would cost you, run a [trial on your own tasks](#run-a-trial-that-measures-the-bill).

If you do try it, use version 0.43.0 or later, which includes [fixes for two vulnerabilities](#two-published-vulnerabilities-both-fixed) in earlier releases.

## What Headroom does

Headroom comes as a Python and TypeScript library, a local proxy, a wrapper for coding agents and an MCP server. It [looks at each piece of content](https://github.com/headroomlabs-ai/headroom/blob/66f426171bab32692cf93d2b656a8e4be9004186/README.md) and picks a compressor for JSON, logs, code or prose. A feature called Compress-Cache-Retrieve (CCR) keeps the originals on your machine, so the agent can fetch a detail it turns out to need.

Compression runs locally. The shortened request still goes to your model provider. Headroom also sends its publisher an [anonymous usage report](https://github.com/headroomlabs-ai/headroom#telemetry) by default, covering things like compression ratios and model names. Setting `HEADROOM_BEACON=off` stops it.

## What shrinks, and by how much

One tester ran [four kinds of data](https://miyagadget.page/en/blog/2026/06/03/headroom-ai-context-compression-benchmark-en/) through Headroom 0.22.3 in June 2026.

```diagram
{
  "kind": "bars",
  "title": "The saving depended on the type of data",
  "measure": "Tokens removed from each sample by Headroom 0.22.3",
  "bars": [
    { "label": "Python code", "value": 79.8, "display": "79.8%", "tone": "accent" },
    { "label": "JSON response", "value": 59.2, "display": "59.2%" },
    { "label": "Server logs", "value": 31, "display": "31.0%" },
    { "label": "Documentation", "value": 0, "display": "0%" }
  ],
  "caption": "The samples were made up for the test, and the code sample was only 877 tokens long. A constructed debugging conversation with logs, JSON and code in it came out 47.5% shorter.",
  "source": { "label": "Miya-Gadget, June 2026", "href": "https://miyagadget.page/en/blog/2026/06/03/headroom-ai-context-compression-benchmark-en/" }
}
```

That test checked whether certain keywords survived, which doesn't show that an agent could still finish a task. The tester also couldn't get the proxy to accept connections, so nothing was tested from end to end.

Results depend on the version, too. The publisher's [own benchmarks](https://github.com/headroomlabs-ai/headroom/blob/66f426171bab32692cf93d2b656a8e4be9004186/docs/content/docs/benchmarks.mdx) for 0.37.0 show JSON search results shrinking by 48–49% and logs by 53–54%. Code and documentation swapped places: Python source didn't shrink at all, and documentation shrank by 92%.

Everyday use looked different again. The publisher collected [usage data](https://headroomlabs-ai.github.io/headroom/benchmarks/) from more than 50,000 proxy sessions in spring 2026, mostly on version 0.5.17. The median reduction was 4.8% and the mean was 11.3%. The publisher puts the low median down to short exchanges, which leave little to compress.

An [independent agent test](https://github.com/shreyassks/headroom-benchmarks) is more favorable. It ran 50 prepared cases, 106 model calls in all, with a LangGraph agent and the MiniMax-M3 model. Input shrank by 44.15%, and the calculated cost at list price fell by 37.05%. The author warns that the provider's prompt cache affects some of the repository's figures. The cases also aren't coding work.

A [Codex test by Ritza](https://github.com/ritza-co/headroom-benchmark) did three runs each way on two tasks. Headroom made no difference on the small task and used about 25% fewer tokens on the larger one. Cached tokens were left out of the count, so it doesn't show what the runs cost.

## What whole coding tasks cost

These tests ran a coding agent on complete tasks, with and without Headroom. The results depend on a proxy setting called the mode. Token mode may rewrite earlier turns of the conversation. Cache mode leaves them alone and compresses only what's new.

Token mode was the default [up to version 0.30.0](https://github.com/headroomlabs-ai/headroom/blob/v0.30.0/headroom/cli/proxy.py#L1020-L1023). [Version 0.31.0](https://github.com/headroomlabs-ai/headroom/blob/v0.31.0/headroom/cli/proxy.py#L1036-L1040), released on July 9, 2026, switched to cache mode, which is [still the default](https://docs.headroomlabs.ai/docs/proxy).

### Token mode, the default until July 2026

| Test | Cost with Headroom | Tasks solved | Setup |
| --- | --- | --- | --- |
| [PointFive paper](https://arxiv.org/abs/2607.12161) | 48.4% higher (95% interval: 42.3 to 55.0) | No difference detected | Claude Code, three Claude models, 103 tasks, version 0.27.0 |
| [Dasein benchmark](https://github.com/daseinlabs/code-compression-bench) | 44% higher in total, 42% higher per solved task | 58, against 57 without | Claude Code, Sonnet 4.6, 100 SWE-bench Verified tasks, one run |
| [Marmelab test](https://marmelab.com/blog/2026/08/27/which-agent-based-plugin-should-you-use-in-2026) | 32% higher ($2.76 against $2.09) | Not reported | Claude agents changing a CRM app, one task, three runs |
| [Barker's test](https://brandonbarker.me/writing/headroom-fewer-tokens-bigger-bill) | No detectable change. The average fell by $0.37 a task, but more tasks cost more than cost less | 5 of 25, against 4 without | Claude, 25 coding tasks picked to favor Headroom |
| [PointFive on Codex](https://arxiv.org/html/2607.12161v5) | 12.5% lower, estimated from token counts | 39 of 40 both ways | Codex, GPT-5.6 Luna at low effort, 40 tasks |
| [Sleev study](https://sleev.ai/performance) | About 55% higher per session ($166.25 against $107.29) | Matched the baseline's 61% | Codex, GPT-5.6 Sol, 113 tasks in batches of six, one run |

The Codex saving came with a delay: those runs took more than three times as long. Sleev doesn't name the mode, but its runs ended on July 2, before the default changed. It ran the baseline four times and each rival tool (Headroom, RTK and Context Mode) once.

PointFive, Dasein and Sleev have a commercial interest. Dasein and Sleev make competing products. The paper's authors work for PointFive, which sells cost-management software. They say they didn't develop Headroom, and that no vendor checked their setup. The paper is a preprint.

### Cache mode, today's default

| Test | Cost with Headroom | Tasks solved | Setup |
| --- | --- | --- | --- |
| [Barker](https://brandonbarker.me/writing/headroom-fewer-tokens-bigger-bill), July 2026 | $0.73 a task lower on average, within run-to-run noise | 4 of 25 both ways | The same 25 tasks as above |
| [Marmelab](https://marmelab.com/blog/2026/08/27/which-agent-based-plugin-should-you-use-in-2026), August 2026 | 4% lower ($2.00 against $2.09), which the authors call noise | Not reported | The same single task, three runs |
| [Skilllab](https://github.com/headroomlabs-ai/headroom/issues/4260), October 2026 | 12% lower (90% range: 7 to 17) | 32 of 36 runs both ways | Claude Code, Haiku 5.5, 12 tasks, three runs each |
| [Skilllab rerun](https://github.com/mekala540/skilllab/tree/main/docs/results/2026-11-21-caveman-voice), November 2026 | 1% higher (90% range: 6.4 lower to 9.1 higher) | 35 of 36 runs, against 34 without | The same 12 tasks, newer Claude Code |

These come from a developer's blog, a web agency and the author of an open source testing tool. All three used Claude, so we have no cache-mode result for Codex. Skilllab ran version 0.41.0. The other two don't name a version.

Marmelab found that cache mode compressed nothing in its setup. Skilllab's October saving came mostly from Headroom holding back tool definitions until the agent needed them. In November it held back none, and the saving was gone. The author suspects that newer versions of Claude Code already do this themselves, but hasn't confirmed it.

### How RTK did in three of these tests

RTK filters the output of shell commands. Headroom sits closer to the model and can reach more of what the agent reads. RTK also had mixed results:

- In Dasein's run it cost 13% more and solved 54 tasks.
- In PointFive's Claude Code runs it cost 2.7% less, a result the authors call suggestive.
- In Sleev's run it cost less than the baseline, but the solve rate fell to 58%.

JetBrains ran its own [RTK benchmark](/guides/jetbrains-rtk-token-benchmark) and measured a 7.6% higher median cost at low reasoning effort, about the same cost at high effort, and no detectable change in quality. RTK's own counter reported large savings during the run that cost more. We found no JetBrains test of Headroom as of December 22, 2026. Its results for [Caveman](/guides/jetbrains-caveman-token-benchmark) (8.5% fewer output tokens when switched on for every response) and [Ponytail](/guides/jetbrains-ponytail-code-benchmark) (10.3% lower median cost) come from tools that change how the agent writes, so they don't predict anything about Headroom.

## Why fewer tokens didn't lower the bill

On each turn, the model usually has to read the whole conversation again. Providers keep a cached copy of the part that hasn't changed and charge much less to read it back.

```diagram
{
  "kind": "share",
  "title": "Caching was about 80% of the bill in PointFive's runs",
  "whole": "Cost of 2,848 billed Claude Code runs, with and without compression tools",
  "parts": [
    { "label": "Writing to the cache", "value": 44.3, "display": "44.3%", "tone": "accent" },
    { "label": "Reading from the cache", "value": 35.4, "display": "35.4%" },
    { "label": "Text the model writes", "value": 10.4, "display": "10.4%" },
    { "label": "Input that isn't cached", "value": 1.3, "display": "1.3%" },
    { "label": "Not explained", "value": 8.7, "display": "8.7%" }
  ],
  "caption": "The authors rebuilt each bill from token counts and couldn't account for 8.7% of the total. Shares add up to 100.1% because of rounding.",
  "source": { "label": "PointFive paper, section 6.2", "href": "https://arxiv.org/html/2607.12161v5" }
}
```

At the Sonnet 4.6 prices [Dasein used](https://github.com/daseinlabs/code-compression-bench), a million tokens cost $3.75 to write to the cache and $0.30 to read back. If a tool edits an earlier part of the conversation, the cached copy no longer matches and you pay the higher price for that text again.

![Token mode: one early turn of a conversation has been trimmed, so every turn after it has shifted out of its slot in the cached copy and must be written again at $3.75, shown as a tall stack of coins. Cache mode: the earlier turns still sit in their slots and are read back at $0.30, shown as two coins, while a vise squeezes only the newest turn.](/guides/visuals/headroom-cache.webp "Token mode may rewrite earlier turns. Cache mode leaves them alone, so it removes less and reads more back at the lower price.")

Dasein and Barker both saw this in token mode. Dasein's Headroom runs read 11.3 cached tokens for every one written, compared with 41.6 without it, and total input rose by 6%. In Barker's test, token mode cut prompt tokens by 39% but broke the cache 123 times, against 14 in cache mode. He puts the compression savings at $15.41 and the lost cache discount at $16.37.

Cache mode avoids most of those breaks, but it also removes less. Headroom's documentation says [overall reductions are much lower](https://docs.headroomlabs.ai/docs/proxy) in that mode.

The PointFive paper doesn't settle on a cause. Headroom's own counter showed no compression in its runs on either agent, and the authors couldn't see what the proxy was doing inside.

## Three things share the name

Before you read any security result, check which Headroom it's about.

```diagram
{
  "kind": "compare",
  "title": "Which evidence belongs to which Headroom",
  "columns": [
    {
      "label": "Headroom package",
      "note": "The software that compresses text",
      "tone": "accent",
      "items": [
        "Measured in the cost tests above",
        "Scanned by us on September 25, 2026",
        "Not covered by any skills.sh audit"
      ]
    },
    {
      "label": "Official skill",
      "note": "Instructions for using the package",
      "items": [
        "On skills.sh since November 4, 2026",
        "Passes three outside audits",
        "Not scanned by us"
      ]
    },
    {
      "label": "Community skill",
      "note": "Another author, and no package needed",
      "items": [
        "On skills.sh since August 7, 2026",
        "Passes two outside audits, with a warning from Snyk",
        "Scanned by us on September 25, 2026"
      ]
    }
  ],
  "caption": "A pass for either skill says nothing about the package, who published it, its dependencies or how it behaves when it runs."
}
```

## What the September scan found

On September 25, 2026 we ran NVIDIA SkillSpector v2.12.0 over selected parts of [Headroom's repository](https://github.com/headroomlabs-ai/headroom/tree/66f426171bab32692cf93d2b656a8e4be9004186) at commit `66f4261` (version 0.39.0), and over the [community skill](https://github.com/romangalaxys10-spec/headroom-skill/tree/118466d7737ebc42806c331e44bd251b5222d59b) at commit `118466d`. All scans used `--no-llm`, so they relied on static analysis, with no AI model reviewing the code. We didn't install or run either one. Headroom has had several releases since, and we haven't scanned them.

A score shows where to look first. A high one doesn't mean the code is malicious, and a low one doesn't mean it's safe. The scanner also skipped some files in every folder.

| What was scanned | Score and scanner band | Files inspected | Finding to review |
| --- | --- | --- | --- |
| Official README | 48, medium caution | 1 of 1 | The documentation covers optional model selection, keychain use and remote setup commands |
| Official compression transforms | 50, medium caution | 33 of 39 | `torch.load` [opens a model file](https://github.com/headroomlabs-ai/headroom/blob/66f426171bab32692cf93d2b656a8e4be9004186/headroom/transforms/kompress_compressor.py#L811), so it matters where that file came from |
| Official MCP registration | 95, critical scanner band | 7 of 10 | Registration changes your [Codex config](https://github.com/headroomlabs-ai/headroom/blob/66f426171bab32692cf93d2b656a8e4be9004186/headroom/mcp_registry/codex.py#L1-L10) and [Claude config](https://github.com/headroomlabs-ai/headroom/blob/66f426171bab32692cf93d2b656a8e4be9004186/headroom/mcp_registry/claude.py#L1-L10), and its `uvx` package [isn't pinned](https://github.com/headroomlabs-ai/headroom/blob/66f426171bab32692cf93d2b656a8e4be9004186/headroom/mcp_registry/server_json.py#L65-L70) to a version |
| Official proxy | 100, critical scanner band | 105 of 119 | Several places that handle config, routing and deletion need a manual review. The score includes false positives from defensive code |
| Community `headroom` skill | 100, critical scanner band | 20 of 21 | Its instructions [add to global guidance](https://github.com/romangalaxys10-spec/headroom-skill/blob/118466d7737ebc42806c331e44bd251b5222d59b/docs/integrations.md#L39-L48) for Claude and [for Codex](https://github.com/romangalaxys10-spec/headroom-skill/blob/118466d7737ebc42806c331e44bd251b5222d59b/docs/integrations.md#L98-L112), and [delete the local cache](https://github.com/romangalaxys10-spec/headroom-skill/blob/118466d7737ebc42806c331e44bd251b5222d59b/docs/reversible-ccr.md#L57-L67) |

The [full findings file](/data/security-reviews/headroom/2026-09-25/skillspector-summary.json) lists every rule, severity and location, along with what the scan covered.

### What we concluded from reading the code

- The MCP score mostly reflects something Headroom documents: it can change settings for your whole agent. One match flagged code that copies environment variables. That code starts the Claude command line tool with a separate config folder, and the match alone doesn't show credentials being sent anywhere.
- The unpinned `uvx` package is a real supply-chain question, because you may get a different version on each install. It was [still unpinned](https://github.com/headroomlabs-ai/headroom/blob/main/headroom/mcp_registry/server_json.py) on December 22, 2026.
- For the model file, version 0.46.0 downloads a [fixed revision](https://github.com/headroomlabs-ai/headroom/blob/v0.46.0/headroom/onnx_runtime.py#L68-L128) of each model on a built-in list, which includes this one. Models that aren't on the list still aren't pinned.
- Two matches looked worse than they were. The address `169.254.169.254` appears in comments about [blocking DNS rebinding](https://github.com/headroomlabs-ai/headroom/blob/66f426171bab32692cf93d2b656a8e4be9004186/headroom/proxy/upstream_guard.py#L75-L90), and a `compile(..., "exec")` call [checks syntax](https://github.com/headroomlabs-ai/headroom/blob/66f426171bab32692cf93d2b656a8e4be9004186/headroom/transforms/code_compressor.py#L2285-L2295) without running the code.
- The community skill documents its global edits and cache deletion. Read those instructions before you install it.

We also searched the scanned files for prompt injection patterns based on OWASP's guidance. No file contained a direct "ignore previous instructions" or "system override" command, and the matches that looked like API keys were variable names and examples. A search like this can't catch every indirect, encoded or multi-turn attack. OWASP's [prevention cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html) recommends giving tools the least access they need.

## Two published vulnerabilities, both fixed

Headroom's publisher has [disclosed two](https://github.com/headroomlabs-ai/headroom/security/advisories) security problems.

- Rated high, published August 27, 2026: a malicious web page could [send model requests](https://github.com/headroomlabs-ai/headroom/security/advisories/GHSA-h46j-26q3-rggf) through a running proxy, using the OpenAI key from the proxy's environment. Fixed in 0.35.0.
- Rated moderate, published November 9, 2026: the `headroom_read` tool could [read files outside](https://github.com/headroomlabs-ai/headroom/security/advisories/GHSA-8g49-pg6g-xgrf) the project folder. The tool is off by default, so only people who had turned it on were affected. Fixed in 0.43.0.

The second problem was present in the version we scanned, in a folder our scan didn't cover.

## What the skills.sh audits cover

When we checked on September 25, 2026, the official skill's address said the skill was unavailable, and its three audit pages returned 404. The repository we scanned had no `SKILL.md`, so there was no official skill to audit.

skills.sh now lists an [official Headroom skill](https://skills.sh/headroomlabs-ai/headroom/headroom), first seen on November 4, 2026. The separate [community skill](https://skills.sh/romangalaxys10-spec/headroom-skill/headroom) says it began in another community repository and works without Headroom's software.

| Reviewer | Official skill, checked December 22 | Community skill, recorded September 25 |
| --- | --- | --- |
| Gen Agent Trust Hub | [Pass, SAFE](https://skills.sh/headroomlabs-ai/headroom/headroom/security/agent-trust-hub), dated November 4. Notes that the skill has no safeguards described for untrusted data | [Pass, SAFE](https://skills.sh/romangalaxys10-spec/headroom-skill/headroom/security/agent-trust-hub). Notes that outside tool data could carry indirect prompt injection |
| Socket | [Pass, December 21](https://skills.sh/headroomlabs-ai/headroom/headroom/security/socket) | [Pass, no alerts](https://skills.sh/romangalaxys10-spec/headroom-skill/headroom/security/socket). Its package URL names commit `118466d` |
| Snyk | [Pass, LOW](https://skills.sh/headroomlabs-ai/headroom/headroom/security/snyk), dated November 4, with no issues | [Warn, MEDIUM](https://skills.sh/romangalaxys10-spec/headroom-skill/headroom/security/snyk), with one issue (W011): third-party text passes through SmartCrusher and then to the model |

All three community audits are dated August 7, 2026. The repository's latest commit at our review was `118466d`, from June 17, 2026. Only Socket's page names the commit it checked. Because Snyk warns, our recorded status for the community skill is **manual review required**. The [registry snapshot](/data/security-reviews/headroom/2026-09-25/skills-sh-registry-summary.json) has the full September record.

## Run a trial that measures the bill

1. Before you install Headroom or wrap an agent with it, confirm that the package comes from its publisher and review the exact version you'll use. A skills.sh pass doesn't cover either. Check what it will change in your global agent settings, and where CCR stores the originals.
2. Pin the Headroom version, agent, model, provider and mode.
3. Estimate how much of your agent's context is JSON, logs, code or prose that Headroom would actually receive. If that share is small, stop there.
4. Run the same representative tasks several times, with and without Headroom. Record whether each task succeeded, plus uncached input, cache writes, cache reads, output tokens, turns, time and the total bill from your provider.
5. Look into the failures. Check for lost details, extra retrieval calls, cache rewrites and added steps.
6. Compare the cost per solved task, and check that the difference is bigger than the spread between repeat runs of the same setup. Don't use Headroom's own savings counter for this. In [Barker's token-mode run](https://brandonbarker.me/writing/headroom-fewer-tokens-bigger-bill) it overstated the saving about 1.9 times.
7. Treat everything the agent reads through Headroom as untrusted data. Keep tool permissions narrow, and have a person check actions with serious consequences.

Report the result with its limits, for example: "This setup lowered cost per solved task by X% across these repeated tasks, with no quality loss we could detect."

## Sources and related guides

We didn't rerun any of the outside benchmarks. They used different versions, tasks, models and scoring, so don't combine their percentages.

- [Headroom's repository](https://github.com/headroomlabs-ai/headroom) and [current documentation](https://docs.headroomlabs.ai/docs/limitations), which lists what it doesn't compress
- [Token Reduction Is Not Cost Reduction](https://arxiv.org/abs/2607.12161), by Sarel Weinberger and Amir Hozez of PointFive
- [Dasein's method and data](https://github.com/daseinlabs/code-compression-bench)
- [Combined skills.sh audit results](https://skills.sh/audits)
- [Our RTK guide](/guides/jetbrains-rtk-token-benchmark), on a similar gap between a tool's counter and the bill
