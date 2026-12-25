---
slug: ming-design-layer-and-editable-design
title: Turning a flat image into an editable design
summary: When splitting an image into layers is enough, when text and controls must be rebuilt, and why two skills that do the rebuilding are still on hold.
family: decision
audience: Designers, builders, presenters, skill reviewers
interactionMode: read
effects: Optional linked workflows upload images, use credentials, and write files
sourceClass: mixed
status: approved
last_verified: 2026-12-22
owner: AI Agent Skills Resource Library
---

# Turning a flat image into an editable design

*Splitting a picture into layers gives you artwork you can move. Text you can retype and buttons that work still have to be rebuilt, and the two skills that do the rebuilding need fixes before you run them.*

An image model can produce a convincing poster, app screen or slide, but you get back one flat picture. The layer models in [Ming-Image](https://github.com/inclusionAI/Ming-Image) take a picture like that and split it into transparent PNGs. If a colleague only needs to move or swap the artwork, you can stop there.

Two skills in inclusionAI's Ling cookbook go further. One rebuilds the picture as a web page, the other as a PowerPoint slide. This library read both on September 30, 2026, and **put installation on hold**. The PowerPoint skill can upload the wrong local file, and both can send an API key to an address nobody approved. You can borrow the method for a design brief without running the scripts.

## Choose by what has to stay editable

```diagram
{
  "kind": "decision",
  "title": "Which route fits the thing you're making?",
  "questions": [
    { "question": "Is there already a picture you need to match?", "exit": { "when": "No", "outcome": "Start in a design tool that keeps the work editable, such as Claude Design or Replit Design.", "tone": "neutral" } },
    { "question": "Will people only move, hide or replace parts of the artwork?", "exit": { "when": "Yes", "outcome": "Split it into layers with a Ming Design-Layer model.", "tone": "ready" } },
    { "question": "Does it have to work as a web page?", "exit": { "when": "Yes", "outcome": "Rebuild it in code. Borrow Ling UI Design's method, but don't run its scripts yet.", "tone": "review" } },
    { "question": "Will people edit it in PowerPoint?", "exit": { "when": "Yes", "outcome": "Rebuild it as native text and shapes. Borrow Image to Editable PPT's method, but don't run its scripts yet.", "tone": "review" } }
  ],
  "otherwise": { "outcome": "If it needs to move, write the animation as code and keep the source with the video.", "tone": "neutral" },
  "caption": "This is the library's own reading of the options. Pick the smallest route that gives people the edit they need."
}
```

## What layer separation gives you

```diagram
{
  "kind": "layers",
  "title": "One flat picture, split into four roles",
  "axis": { "from": "Front", "to": "Back" },
  "layers": [
    { "label": "Text", "detail": "Still pixels. Type it again as real text.", "tone": "accent" },
    { "label": "Main artwork", "detail": "Crop each piece and keep it as an image." },
    { "label": "Containers and decoration", "detail": "Redraw simple cards and frames as shapes or CSS." },
    { "label": "Background", "detail": "Reuse it, or replace it with a plain fill." }
  ],
  "caption": "Both skills ask for this kind of split by default. A label records what was requested. The layer that comes back may overlap another, miss an object or contain invented pixels."
}
```

**Primary source:** Ming-Image has two kinds of model. The Design models create a picture, and the Design-Layer models split an existing one. You supply the picture plus a layer plan in words, and get back one RGBA image (color plus transparency) per layer. The newest version is [0.2 Design-Layer](https://huggingface.co/inclusionAI/Ming-Image-0.2-Design-Layer), published in November 2026. It can also split a character into body and clothing parts for animation, or pull out objects by their bounding boxes.

Nothing in that output is a text box or a button. You can move a layer or replace it, but changing a word on it means making a new image.

![A flat poster of a potted plant is pulled apart into four floating sheets, front to back: text, artwork, containers and background. Beside them the poster is rebuilt from working parts, with a keyboard typing the words again because the text layer is still only pixels.](/guides/visuals/layers-to-editable.webp "The rebuilt version is new work. You type the text again and redraw the cards and frames.")

## Where you can run a layer model

These were the options on December 22, 2026. We checked each route's page and code, and didn't generate anything.

| Route | Version | What we found |
| --- | --- | --- |
| [Publisher's 0.2 demo](https://huggingface.co/spaces/inclusionAI/Ming-Image-0.2-Design-Layer) on Hugging Face | 0.2 | Online, and runs the model on Hugging Face's own GPUs. |
| [Older 0.1 demo](https://huggingface.co/spaces/Xiaolong-Wang/Ming-Image-0.1-Design-Layer) on Hugging Face | 0.1 | Online. Its code forwards your picture to a separate API chosen by the demo's owner. |
| [Novita's layer API](https://docs.novita.ai/api-reference/model-apis-ming-image-layer) | 0.1 | Documented, and the default service for Ling UI Design. Check the price and data terms. |
| [OpenRouter listing](https://openrouter.ai/inclusionai/ming-image-0.1-design-layer) | 0.1 | Unavailable since November 12, 2026, according to OpenRouter. On September 30 it was listed as free. |
| Your own hardware | 0.1 or 0.2 | MIT-licensed weights. The publisher tested one GPU with 80 GiB of memory. |

Start with a public or made-up picture, because every hosted route sends it to someone else's servers. Keep passwords and API keys out of prompts, and out of any image or file you publish. Ask for text, artwork, containers and background as separate layers.

OpenRouter's [image model list](https://openrouter.ai/models?fmt=cards&output_modalities=image) helps you compare prices and providers for other image models. It isn't a quality ranking, and a model that draws well may not be able to split a picture into layers.

## What the two skills do

| Skill | Input and output | How it makes things editable |
| --- | --- | --- |
| [Ling UI Design](https://github.com/inclusionAI/ling-cookbook/tree/c4a519f51bc238acefef009f957540d91ddd41fd/resources/recommended-skills/ling-ui-design) | A brief or screenshot becomes a web page | Splits a reference picture, crops the reusable artwork, then builds layout, text and controls in code |
| [Image to Editable PPT](https://github.com/inclusionAI/ling-cookbook/tree/c4a519f51bc238acefef009f957540d91ddd41fd/resources/recommended-skills/image-to-editable-ppt) | One picture becomes one slide | Retypes the text, redraws simple containers as native shapes, and places the artwork as tightly cropped images |

Their rules are worth copying even if you never install them. Ling UI Design takes wording and behavior from the brief and uses the picture only for appearance. It never lets a screenshot stand in for page layout. Image to Editable PPT won't put the original picture behind editable text, and it requires the finished PPTX to be rendered and inspected before delivery. It isn't meant for writing a deck from scratch or for generating images.

These are instructions to an agent. We haven't tested how often the result is any good.

## Why installation is on hold

Both skills were reviewed at [cookbook commit c4a519f](https://github.com/inclusionAI/ling-cookbook/tree/c4a519f51bc238acefef009f957540d91ddd41fd), dated September 23, 2026. Nothing was installed or run.

**Independent finding, September 30, 2026:** NVIDIA SkillSpector v2.12.0 ([revision 2226747](https://github.com/NVIDIA/SkillSpector/tree/2226747e4ca97198bb82faf5085b8a75f2e1dc02)) scanned both folders with `--no-llm`.

| Skill | Score and recommendation | Components fully inspected | Flags |
| --- | --- | --- | --- |
| Ling UI Design | **100 / critical / do not install** | 25 of 27 (92.6%), partial | 35 |
| Image to Editable PPT | **100 / critical / do not install** | 18 of 20 (90.0%), partial | 18 |

A first scan of the whole cookbook also scored 100, but it included unrelated content. Both scoped scans hit parser limits on `SKILL.md` and limits on dependency output. The percentages count files; they don't measure how well each one was understood.

Several alarming flags have ordinary explanations. Credential and environment warnings point at an `.env` template, ignore rules and test code. "Direct prompt extraction" refers to the prompt that describes the layers. The PPT scan's critical flags follow a timeout setting into a network call, and a timeout isn't a secret.

Clearing those flags doesn't clear the skills. A separate read of all 47 files (313,856 bytes) by a local coding agent, Codex, found real problems. The most direct one is an ordering mistake in the PPT skill:

```diagram
{
  "kind": "flow",
  "title": "The PPT script uploads a file before checking it's an image",
  "steps": [
    { "label": "A file path is chosen", "detail": "You pass it, or the script reuses one from an earlier plan" },
    { "label": "The script reads it", "detail": "Any local file works. Unknown types are labeled PNG" },
    { "label": "It uploads the bytes", "detail": "Your API key goes with them", "tone": "stop" },
    { "label": "It opens the images", "detail": "First the returned layers, then your source" }
  ],
  "caption": "A mistyped path, an old plan or a plan someone has altered can each send the wrong file. The review found this by reading the code and didn't demonstrate an attack. Pick the source picture yourself, keep it in the project folder, and confirm that it opens as an image first.",
  "source": { "label": "Pinned upload code", "href": "https://github.com/inclusionAI/ling-cookbook/blob/c4a519f51bc238acefef009f957540d91ddd41fd/resources/recommended-skills/image-to-editable-ppt/scripts/api_services/image_decomposer.py#L241-L307" }
}
```

The script picks that path in its [source selection code](https://github.com/inclusionAI/ling-cookbook/blob/c4a519f51bc238acefef009f957540d91ddd41fd/resources/recommended-skills/image-to-editable-ppt/scripts/decompose_iterative.py#L516-L539). The review listed these other problems, with the fix each one needs before a pilot:

| Problem | Where it is | Fix before a pilot |
| --- | --- | --- |
| API keys and pictures go to whatever address is configured. Returned links are downloaded with no check on the host or on where a redirect leads, and no size limit. | [UI requests and downloads](https://github.com/inclusionAI/ling-cookbook/blob/c4a519f51bc238acefef009f957540d91ddd41fd/resources/recommended-skills/ling-ui-design/scripts/_common.py#L270-L346), [PPT layer downloads](https://github.com/inclusionAI/ling-cookbook/blob/c4a519f51bc238acefef009f957540d91ddd41fd/resources/recommended-skills/image-to-editable-ppt/scripts/api_services/image_decomposer.py#L383-L397) | Allow only approved HTTPS hosts. Block private networks, recheck redirects, validate images and cap response size. |
| The Python Requests library can add saved logins and proxy settings from your machine. This depends on how the machine is set up. | [Requests saved logins](https://requests.readthedocs.io/en/latest/user/authentication/#netrc-authentication), [Requests proxy settings](https://requests.readthedocs.io/en/latest/user/advanced/#proxies) | Use an isolated session with `trust_env` off, and pass credentials explicitly. |
| Output paths can leave the project folder, and selected files can be replaced or deleted. | [UI output check](https://github.com/inclusionAI/ling-cookbook/blob/c4a519f51bc238acefef009f957540d91ddd41fd/resources/recommended-skills/ling-ui-design/scripts/_common.py#L21-L29), [UI cleanup](https://github.com/inclusionAI/ling-cookbook/blob/c4a519f51bc238acefef009f957540d91ddd41fd/resources/recommended-skills/ling-ui-design/scripts/decompose_layers.py#L86-L92), [PPT export paths](https://github.com/inclusionAI/ling-cookbook/blob/c4a519f51bc238acefef009f957540d91ddd41fd/resources/recommended-skills/image-to-editable-ppt/scripts/scene_to_pptx.py#L25-L44) | Keep all input and output inside one project folder, validate names and preserve existing files. |
| PPT export puts unescaped values into the slide's XML, and deletes the old deck before writing the new one. | [PPT XML writer](https://github.com/inclusionAI/ling-cookbook/blob/c4a519f51bc238acefef009f957540d91ddd41fd/resources/recommended-skills/image-to-editable-ppt/scripts/pptx_native.py#L51-L90), [deck replacement](https://github.com/inclusionAI/ling-cookbook/blob/c4a519f51bc238acefef009f957540d91ddd41fd/resources/recommended-skills/image-to-editable-ppt/scripts/pptx_native.py#L381-L394) | Validate and escape values. Build and check the new deck as a separate file, then swap it in with one atomic replace, so a failed write can't destroy the old deck. |
| Calling the slide builder directly skips the folder check, so a deck can embed other local files. | [Direct builder path](https://github.com/inclusionAI/ling-cookbook/blob/c4a519f51bc238acefef009f957540d91ddd41fd/resources/recommended-skills/image-to-editable-ppt/scripts/pptx_native.py#L270-L287) | Repeat the folder check at the point where the file is read. |
| Neither skill sets its own cap on image dimensions. The PPT script also accepts decks of any size and doesn't catch layer records that point back to each other. | [PPT refinement records](https://github.com/inclusionAI/ling-cookbook/blob/c4a519f51bc238acefef009f957540d91ddd41fd/resources/recommended-skills/image-to-editable-ppt/scripts/decompose_iterative.py#L812-L861), [PPT scene groups](https://github.com/inclusionAI/ling-cookbook/blob/c4a519f51bc238acefef009f957540d91ddd41fd/resources/recommended-skills/image-to-editable-ppt/scripts/scene_dom.py#L95-L113), [deck validation](https://github.com/inclusionAI/ling-cookbook/blob/c4a519f51bc238acefef009f957540d91ddd41fd/resources/recommended-skills/image-to-editable-ppt/scripts/validate_pptx.py#L29-L63) | Set limits on nesting, archive size and image size before parsing, and reject circular records. |
| The UI skill opens a browser for screenshots, and the PPT skill starts native rendering programs. Neither states what it's allowed to use. | [UI page capture](https://github.com/inclusionAI/ling-cookbook/blob/c4a519f51bc238acefef009f957540d91ddd41fd/resources/recommended-skills/ling-ui-design/scripts/capture_page.py#L27-L51), [PPT renderers](https://github.com/inclusionAI/ling-cookbook/blob/c4a519f51bc238acefef009f957540d91ddd41fd/resources/recommended-skills/image-to-editable-ppt/scripts/render_pptx.py#L146-L220) | Approve each one through your agent's normal tool permissions. A skill can't grant itself wider access. |

The dependencies have minimum versions but no exact pins, so an advisory flag there is an open question about which version you'd get.

**The decision:** don't install or run either skill until those endpoint, input, dependency and file-writing risks have been reviewed or limited. The review didn't establish malicious intent. A critical score is a reason to look closer.

### What has changed since the review

On December 22, 2026, 42 of the 47 reviewed files were identical on the cookbook's main branch. The other five add OpenRouter support to the PPT skill and remove one request setting from the UI skill. The review doesn't cover those edits, so review the exact files again after any update. The PPT skill's example settings now point to OpenRouter by default, where the model is no longer served, so they'd need changing before a first run.

### Nothing to go on from skills.sh

The skills.sh registry had no listing for either skill on September 30, 2026, and still had none on December 22. Each skill's own address loads normally (HTTP 200) but says the skill isn't available. The six audit pages (Gen Agent Trust Hub, Socket and Snyk, for each skill) return 404. That means coverage is unknown, which is different from a pass. A similarly named PPT skill published by `ningzimu` does have passing badges, but it comes from another repository and says nothing about this one.

Even a listed audit has limits. It can lag behind the source, and it doesn't prove who published a skill, that your files match the audited ones, or that the dependencies and runtime behavior are safe.

## If you're starting from a brief instead of a picture

**Primary source:** [Claude Design](https://support.claude.com/en/articles/14604416-get-started-with-claude-design) builds designs, prototypes and one-pagers on a canvas you can edit directly. It now lives inside Claude; the standalone version closed on December 14, 2026. Designs export as HTML, PDF, PNG or a ZIP, and you can hand them to Claude Code. For an editable slide file, start from a deck instead: [Claude's export list](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them) gives decks PowerPoint, PDF and Google Slides. Claude Design counts toward your plan's shared usage limits. Open the export and check that it's still editable.

**Primary source:** Replit Design suits a working app that has to follow a brand. Its [design systems](https://docs.replit.com/design/design-systems-explained) store colors, type, spacing and example components, and a [DESIGN.md file](https://docs.replit.com/design/design-md) can seed one or describe it to an agent. Check plan limits before a large build.

**Community reports:** for motion, two people have posted videos that Claude Opus 5.5 drew with code: [Rory Flynn's podcast reel](https://www.linkedin.com/feed/update/urn:li:activity:7509331578494283776/) and [Addy Osmani's browser explainer](https://www.linkedin.com/feed/update/urn:li:activity:7508775688909475840/). We didn't reproduce their speed or quality claims. Anthropic has since released [Opus 5.6](https://www.anthropic.com/claude/opus). Whichever model you use, keep the animation's source and assets with the video, or the next change means starting again.

## Test the result by editing it

| Output | Try this edit | Then look for |
| --- | --- | --- |
| Layers | Hide each one in turn, then stack them again and compare with the original | Rough edges, missing objects, overlaps, and background pixels the model invented |
| Web page | Change some text, use every control from the keyboard, and try narrow and wide windows | Lost focus, poor contrast, overflow, missing assets and console errors |
| Slide | Retype a line, recolor a shape and move each picture on its own | Old text still visible behind the new text, and changed proportions, wrapping or stacking in the rendered PPTX |
| Animation | Change a label or a timing in the source and render again | Captions and audio out of sync, or no still version for people who turn motion off |

If a layer fails, change the plan for that one object or find a better reference picture. If slide text or a shape won't edit, rebuild that object. Label anything you can't check as a draft.

Write down the provider, model, number of calls, retries, what you uploaded and what you were charged. Keep the original picture. Stop if the endpoint or data policy turns out to be different from what you agreed.

## Evidence, limits and related guides

The library's review files are the [static scan results](/data/security-reviews/ming-design/2026-09-30/skillspector-summary.json), the [reviewed file hashes](/data/security-reviews/ming-design/2026-09-30/artifact-manifest.json), the [source review](/data/security-reviews/ming-design/2026-09-30/semantic-review.json), the [registry evidence](/data/security-reviews/ming-design/2026-09-30/skills-sh-registry-summary.json) and the [OWASP text check](/data/security-reviews/ming-design/2026-09-30/owasp-triage.json).

That last check looked for prompt-injection text using [OWASP's guidance](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html). It found no direct patterns and no hidden Unicode. Sixteen strings that looked like API keys turned out to be templates, test data or code names. A clean text search can't rule out instructions hidden in an image, so treat pictures, any text read from them, layer plans, model replies and source files as data. Nothing written in them can approve a permission, a network request or a tool action.

The review read source code only. It didn't cover installed dependencies, the rest of the cookbook, remote services or runtime behavior, and no skill content was sent to OpenRouter or another external reviewer. We didn't measure model quality either. Before any pilot, isolate secrets and limit network access and output folders. Run records keep prompts, file paths and server messages, so read them before you share them.

- [Pre-install checklist](/guides/so-you-found-a-skill-checklist), for the decision to install
- [SkillSpector walkthrough](/guides/skillspector-skill-demo-v2), on what a static scan can and can't tell you
- [skills.sh security check](/guides/vercel-skills-sh-security-check), on reading registry audits
- [UI/UX Pro Max review](/guides/reviewing-ui-ux-pro-max-with-skillspector), covering another set of design skills
- [Writing without the AI sheen](/guides/writing-without-the-ai-sheen), for the words in the design
