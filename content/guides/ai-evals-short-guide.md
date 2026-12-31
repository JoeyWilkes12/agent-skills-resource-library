# AI evals: read your traces first

*Read 20 to 50 of your app's outputs, note what goes wrong, and turn those failures into checks. You don't need to install anything to start.*

An AI eval checks whether your app does its job on realistic inputs. To find out what to check, read what the app has produced so far.

## Start with half an hour of reading

Hamel Husain and Shreya Shankar teach a course on evals. Their FAQ describes [a minimum setup](https://hamel.dev/blog/posts/evals-faq/#q-whats-a-minimum-viable-evaluation-setup):

- Read 20 to 50 outputs by hand, for about 30 minutes, whenever you make a significant change.
- Give one person who knows your users the final say on what counts as good.
- Use a notebook to go through the outputs and record what went wrong.

If your app records traces, read those. A trace is the full run from the user's request to the reply, including every tool call, so you can see whether the app did what it said it did. If you have no users yet, write realistic requests yourself and run them through the app.

## Worked example: an agent that cancels orders

Suppose your app cancels orders for customers, and your first session turns up these three failures. The scenario and the first two checks come from [the FAQ](https://hamel.dev/blog/posts/evals-faq/#q-what-are-llm-evals). The traces and the third check are made up for this guide.

1. The customer asks to cancel a desk lamp, and the agent cancels a different order. Add a code check that the order ID sent to the cancel tool matches the order the customer named.
2. The cancel tool returns an error, and the agent says the order is canceled. Add a code check that the agent confirms only after the tool succeeds and the order status changes.
3. The order has already shipped. The agent refuses and doesn't mention returns. Have a person check that the reply says what the customer can do next.

Write the two code checks first. The FAQ says a check with one rule may need [only a few examples](https://hamel.dev/blog/posts/evals-faq/#q-how-many-examples-do-i-need-for-an-eval) that should pass and a few that should fail.

An LLM judge could take over the third check later, but the FAQ suggests labeling 100 to 200 examples of a failure for that, so wait until this one keeps coming back.

Save the three requests as test cases. After your next change to a prompt, model or tool, rerun the checks and read another 20 to 50 outputs.

## Turn what you read into checks

The same loop works for other products.

1. Read a varied sample of traces and note what went wrong in your own words. Once you have plenty to choose from, the FAQ suggests a pool of about 100, with at least the first 30 read by you before an agent suggests failures.
2. Group the notes into named failures, and write down what an acceptable answer looks like.
3. Use code for rules with a definite answer, such as a missing field or a citation that was never retrieved.
4. Use an LLM judge when the rule needs interpretation, such as tone. Test the judge on human labels it hasn't seen. Husain and Shankar's [validation skill](https://github.com/ai-evals-course/evals-skills/blob/80d5f7b0127c7572ed9e9339937adbfd7240ffeb/skills/validate-evaluator/SKILL.md) asks for about 100 labeled traces per failure and a judge that agrees with people on more than 90% of passes and more than 90% of failures. Both must be above 80% before you use it, measured on traces you held back.
5. Fix the failures that keep coming back, rerun the checks, and add new real cases.

![An isometric workshop. A person at a desk reads a stack of recorded runs and marks one failure, then the marked notes are sorted into three failure trays. The track forks at a sign asking whether code can check it: one branch goes through a measuring gate, the other to a robot judge whose verdicts are compared with human labels. Both branches meet at a repair bench with new cases, and an arrow leads back to the fork.](/guides/visuals/trace-to-check.webp "Only the judge has an extra step, because its verdicts need checking against people's.")

## Pick a starting skill

Husain and Shankar also publish [nine evals skills](https://github.com/ai-evals-course/evals-skills) that teach a coding agent to work this way. Their [article about the skills](https://hamel.dev/blog/posts/evals-skills/) warns against ready-made metrics and full automation before you've looked at your data. Read the security section below before you install any of them.

The `evals-start` skill looks at your situation and loads the skill that fits. You can also choose for yourself.

```diagram
{
  "kind": "decision",
  "title": "Which evals skill to run first",
  "questions": [
    { "question": "Do you already have an eval pipeline?", "exit": { "when": "Yes", "outcome": "eval-audit, to find out whether you can trust it" } },
    { "question": "Do you have traces from your app?", "exit": { "when": "No", "outcome": "generate-synthetic-data, then error-discovery" } },
    { "question": "Do you know how the app fails?", "exit": { "when": "No", "outcome": "error-discovery, to review traces and name the failures", "tone": "accent" } },
    { "question": "Can code check that failure?", "exit": { "when": "Yes", "outcome": "write-code-eval" } }
  ],
  "otherwise": { "outcome": "write-judge-prompt, then validate-evaluator", "tone": "neutral" },
  "caption": "Adapted from the routing table in evals-start; the order of the questions is ours. Two skills sit outside this path: evaluate-rag for retrieval systems, and build-review-interface for other labeling work.",
  "source": { "label": "evals-start routing table", "href": "https://github.com/ai-evals-course/evals-skills/blob/80d5f7b0127c7572ed9e9339937adbfd7240ffeb/skills/evals-start/SKILL.md" }
}
```

For a dataset of more than 50 records, [the error-discovery skill](https://github.com/ai-evals-course/evals-skills/blob/80d5f7b0127c7572ed9e9339937adbfd7240ffeb/skills/error-discovery/SKILL.md) starts you with 15 to 25 of them.

## What the security review found

This library reviewed all nine skills at [commit 80d5f7b](https://github.com/ai-evals-course/evals-skills/tree/80d5f7b0127c7572ed9e9339937adbfd7240ffeb) on **September 30, 2026** (October 1 UTC). A local Codex agent read the instructions and found nothing malicious. On December 24, 2026 that was still the newest commit on the main branch.

The scores don't separate the skills, but `error-discovery` needs a fix the others don't. In static checks, SkillSpector **v2.12.0** scored eight of them 0 out of 100 and `evaluate-rag` 7, all LOW. A manual read marked the one MEDIUM match in `evaluate-rag` as a false positive. All 27 third-party audits on skills.sh say PASS.

Two things need fixing before you use them:

- The `npx skills` install commands name no version. Review and pin the installer and the skill source before you run them. This is the real concern behind the **55/HIGH** score for the whole repository. The rest of that score comes from README text the scanner misread.
- `error-discovery` tells the agent to render Markdown from your traces but says nothing about sanitizing it, although `build-review-interface` does. Ask the agent to escape trace content and to keep the review server on your own machine. The scan of this skill was also partial, because the scanner couldn't resolve some of what it refers to.

The review didn't run the skills or check their dependencies, including the browser libraries that `error-discovery` suggests loading from a CDN. The registry audits are dated September 1 or September 24–25, and nothing ties them to this exact commit. A PASS doesn't prove that a skill is safe.

The [review notes](/data/security-reviews/evals-skills/2026-09-30/review-notes.md) list every score and finding and how it was judged. The [registry appendix](/data/security-reviews/evals-skills/2026-09-30/skills-sh-report.md) links all nine listings and all 27 audits.

## Sources and related guides

- [Husain and Shankar's evals FAQ](https://hamel.dev/blog/posts/evals-faq/), modified November 28, 2026, for the setup, the order example and the sample sizes
- [Husain and Shankar's article](https://hamel.dev/blog/posts/evals-skills/), with install instructions and a starting prompt
- [evals-skills on GitHub](https://github.com/ai-evals-course/evals-skills), the current source
- [Pre-install skill checklist](/guides/so-you-found-a-skill-checklist), for approving any third-party skill
- [skills.sh security check](/guides/vercel-skills-sh-security-check), on reading the registry's audits
