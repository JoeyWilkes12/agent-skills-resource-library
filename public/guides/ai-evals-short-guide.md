# AI evals: read your traces first

*Nine open-source skills teach a coding agent to run evals the way Hamel Husain and Shreya Shankar do. Start with the one that matches what you already have.*

An AI eval checks whether your app does its job on realistic inputs. Hamel Husain and Shreya Shankar, who teach a course on the subject, publish [nine evals skills](https://github.com/ai-evals-course/evals-skills) for coding agents. Their [article about the skills](https://hamel.dev/blog/posts/evals-skills/) warns against ready-made metrics and full automation before you've looked at your data.

Begin by reading traces, which are the recorded runs of your app from input to answer. Write checks after that, for the failures you found.

This library reviewed all nine skills on September 30, 2026 and found no malicious instructions. Fix two gaps before you use them: the install command isn't pinned to a version, and `error-discovery` doesn't tell the agent to sanitize the traces it displays.

## Pick a starting skill

The `evals-start` skill looks at your situation and loads the skill that fits. You can also choose for yourself.

**Which evals skill to run first**

Take the questions in order and stop at the first answer that matches.

| Question | Answer | Run |
|---|---|---|
| Do you already have an eval pipeline? | Yes | eval-audit, to find out whether you can trust it |
| Do you have traces from your app? | No | generate-synthetic-data, then error-discovery |
| Do you know how the app fails? | No | error-discovery, to review traces and name the failures |
| Can code check that failure? | Yes | write-code-eval |
| Can code check that failure? | No | write-judge-prompt, then validate-evaluator |

Adapted from the routing table in evals-start; the order of the questions is ours. Two skills sit outside this path: evaluate-rag for retrieval systems, and build-review-interface for other labeling work. Source: [evals-start routing table](https://github.com/ai-evals-course/evals-skills/blob/80d5f7b0127c7572ed9e9339937adbfd7240ffeb/skills/evals-start/SKILL.md).

## Turn what you read into checks

1. Read a varied sample of traces and note what went wrong in your own words. For a dataset of more than 50 records, [the error-discovery skill](https://github.com/ai-evals-course/evals-skills/blob/80d5f7b0127c7572ed9e9339937adbfd7240ffeb/skills/error-discovery/SKILL.md) starts you with 15 to 25.
2. Group the notes into named failures, and write down what an acceptable answer looks like.
3. Use code for rules with a definite answer, such as a missing field or a citation that was never retrieved.
4. Use an LLM judge when the rule needs interpretation, such as tone. Test the judge on human labels it hasn't seen. [The validation skill](https://github.com/ai-evals-course/evals-skills/blob/80d5f7b0127c7572ed9e9339937adbfd7240ffeb/skills/validate-evaluator/SKILL.md) asks for about 100 labeled traces per failure and a judge that agrees with people on more than 90% of passes and more than 90% of failures. Both must be above 80% before you use it, measured on traces you held back.
5. Fix the failures that keep coming back, rerun the checks, and add new real cases.

## What the security review found

The review covered [commit 80d5f7b](https://github.com/ai-evals-course/evals-skills/tree/80d5f7b0127c7572ed9e9339937adbfd7240ffeb) on **September 30, 2026** (October 1 UTC). On December 22, 2026 that was still the newest commit on the main branch. SkillSpector **v2.12.0** ran its static checks only. Its scores are out of 100, and all nine are LOW. The last three columns are third-party audits published on skills.sh. The [registry appendix](https://joeywilkes12.github.io/agent-skills-resource-library/data/security-reviews/evals-skills/2026-09-30/skills-sh-report.md) links all 27.

| Skill | Use | SkillSpector | Trust Hub | Socket | Snyk |
|---|---|---:|---|---|---|
| [evals-start](https://skills.sh/ai-evals-course/evals-skills/evals-start) | Choose the next step | 0 | PASS | PASS | PASS |
| [eval-audit](https://skills.sh/ai-evals-course/evals-skills/eval-audit) | Inspect existing evals | 0 | PASS | PASS | PASS |
| [error-discovery](https://skills.sh/ai-evals-course/evals-skills/error-discovery) | Find failure categories | 0 | PASS | PASS | PASS |
| [build-review-interface](https://skills.sh/ai-evals-course/evals-skills/build-review-interface) | Review and label traces | 0 | PASS | PASS | PASS |
| [generate-synthetic-data](https://skills.sh/ai-evals-course/evals-skills/generate-synthetic-data) | Broaden test inputs | 0 | PASS | PASS | PASS |
| [write-code-eval](https://skills.sh/ai-evals-course/evals-skills/write-code-eval) | Check objective requirements | 0 | PASS | PASS | PASS |
| [write-judge-prompt](https://skills.sh/ai-evals-course/evals-skills/write-judge-prompt) | Judge subjective criteria | 0 | PASS | PASS | PASS |
| [validate-evaluator](https://skills.sh/ai-evals-course/evals-skills/validate-evaluator) | Compare judges with humans | 0 | PASS | PASS | PASS |
| [evaluate-rag](https://skills.sh/ai-evals-course/evals-skills/evaluate-rag) | Check retrieval and grounding | 7 | PASS | PASS | PASS |

Four results need explaining:

- The scan of the whole repository scored **55/HIGH**. Part of that comes from README text the scanner misread. The rest is a real concern: the `npx skills` install commands name no version. Review and pin the installer and the skill source before you run them.
- `error-discovery` tells the agent to render Markdown from your traces but says nothing about sanitizing it, although `build-review-interface` does. Ask the agent to escape trace content and to keep the review server on your own machine.
- The scan of `error-discovery` is also partial. The scanner couldn't resolve references to Python's server module and to files the skill creates later.
- `evaluate-rag` scored 7 for one MEDIUM match, in advice about checking whether answers are grounded. A manual read marked it as a false positive.

## What the review didn't cover

A local Codex agent read the instructions and found nothing malicious. The review didn't run the skills or check their dependencies, including the browser libraries that `error-discovery` suggests loading from a CDN. The registry audits are dated September 1 or September 24–25, and nothing ties them to this exact commit. A PASS doesn't prove that a skill is safe. The [review notes](https://joeywilkes12.github.io/agent-skills-resource-library/data/security-reviews/evals-skills/2026-09-30/review-notes.md) list every finding and how it was judged.

## Sources and related guides

- [Husain and Shankar's article](https://hamel.dev/blog/posts/evals-skills/), with install instructions and a starting prompt
- [evals-skills on GitHub](https://github.com/ai-evals-course/evals-skills), the current source
- [Pre-install skill checklist](https://joeywilkes12.github.io/agent-skills-resource-library/guides/so-you-found-a-skill-checklist), for approving any third-party skill
- [skills.sh security check](https://joeywilkes12.github.io/agent-skills-resource-library/guides/vercel-skills-sh-security-check), on reading the registry's audits
