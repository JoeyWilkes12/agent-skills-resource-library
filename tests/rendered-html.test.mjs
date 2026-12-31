import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";

async function renderPath(pathname) {
  const relativePath = pathname === "/" ? "../out/index.html" : `../out${pathname}/index.html`;
  try {
    const html = await readFile(new URL(relativePath, import.meta.url), "utf8");
    return new Response(html, {
      status: 200,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  } catch (error) {
    if (error?.code === "ENOENT") return new Response("Not found", { status: 404 });
    throw error;
  }
}

async function render() {
  return renderPath("/");
}

async function guideHtmlFiles(directory = new URL("../out/guides/", import.meta.url)) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const url = new URL(`${entry.name}${entry.isDirectory() ? "/" : ""}`, directory);
    if (entry.isDirectory()) return guideHtmlFiles(url);
    return entry.name === "index.html" ? [url] : [];
  }));
  return files.flat();
}

const PRIMARY_MENU =
  /href="\/"[^>]*>Guides<\/a><a[^>]+href="\/library"[^>]*>Resource library<\/a><a[^>]+href="\/about"[^>]*>About<\/a>/;

test("server-renders the guides as the home page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Agent Skills Resource Library<\/title>/i);
  assert.match(html, /<meta name="description" content="Original guides for building/);
  assert.match(html, /<link rel="canonical" href="http:\/\/localhost:3000\/"\/>/);
  assert.match(html, /Extensive guidance for(?:<!-- -->|\s|&nbsp;)+.*AI agent skills.*\./);
  assert.match(html, /troubleshoot/i);
  assert.doesNotMatch(html, /resources\.csv|Download all resources/);
  assert.match(html, /<h2 id="guides-heading">Guides for building skills that hold up\.<\/h2>/);
  assert.match(html, /Search the guides/);
  assert.match(html, /<div class="header-menu">/);
  assert.match(html, /aria-label="Open primary navigation"/);
  assert.match(html, PRIMARY_MENU);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("server-renders the resource library as the second page", async () => {
  const response = await renderPath("/library");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<title>Resource library \| Agent Skills Resource Library<\/title>/i);
  assert.match(html, /<h1>Resource library<\/h1>/);
  assert.match(html, /<h2 id="library-heading">All resources<\/h2>/);
  assert.match(html, /id="library"/);
  assert.match(html, PRIMARY_MENU);
  assert.match(html, /<a[^>]+href="\/data\/resources\.csv"[^>]*>Download all resources \(CSV\)/);
  assert.match(html, /href="\/guides\/resource-ratings"/);
  assert.doesNotMatch(html, /href="\/data\/resource-ratings\.md"/);
  assert.match(html, /aria-label="Filter resources"/);
});

test("the home page forwards old library links and leaves guide searches alone", async () => {
  const html = await (await render()).text();
  const [, script] = html.match(/<script>(\(function\(\)\{function forward.*?)<\/script>/s);
  const open = (search, hash = "") => {
    const page = { destination: null, listeners: {} };
    page.location = { search, hash, replace: (url) => { page.destination = url; } };
    const listen = (type, listener) => { page.listeners[type] = listener; };
    new Function("location", "addEventListener", script)(page.location, listen);
    return page;
  };
  const visit = (search, hash) => open(search, hash).destination;

  assert.equal(visit("", "#library"), "/library/");
  assert.equal(visit("?q=evals&topic=security"), "/library/?q=evals&topic=security");
  for (const parameter of ["sort", "intent", "resource_type", "publisher", "level"]) {
    assert.equal(visit(`?${parameter}=x`), `/library/?${parameter}=x`);
  }
  assert.equal(visit(""), null);
  assert.equal(visit("?q=security"), null);
  assert.equal(visit("", "#guides"), null);

  // The home page may already be open when someone follows an old #library link.
  const page = open("");
  page.location.hash = "#library";
  page.listeners.hashchange();
  assert.equal(page.destination, "/library/");
});

test("server-renders the About page and its QR code", async () => {
  const response = await renderPath("/about");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /About the library/);
  assert.match(html, /Take the library with you/);
  assert.match(html, /qr\/agent-skills-resource-library\.svg/);
  assert.match(html, /<h2 id="changelog-heading">Changelog<\/h2>/);
  assert.match(html, /Every resource added to the CSV gets its own entry/);
  assert.match(html, /“Aura skills” resource/);
  assert.match(html, /Keep a Changelog 1\.1\.0/);
});

test("renders rating methodology as a guide with the complete assessment ledger", async () => {
  const response = await renderPath("/guides/resource-ratings");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<h1>How this library rates resources<\/h1>/);
  assert.match(html, /class="guide-trust-receipt"/);
  assert.match(html, /October 10, 2026/);
  assert.match(html, /The rating is an editorial judgment/);
  assert.match(html, /href="\/data\/resource-ratings\.json"/);
  assert.doesNotMatch(html, /href="resource-ratings\.json"/);
  for (const id of [
    "what-the-number-means",
    "five-equally-weighted-criteria",
    "how-to-interpret-and-change-a-rating",
    "per-resource-assessment-ledger",
  ]) {
    assert.match(html, new RegExp(`id="${id}"`));
    assert.match(html, new RegExp(`href="/guides/resource-ratings#${id}"`));
  }
  const tables = [...html.matchAll(/<table class="spectrum-table">([\s\S]*?)<\/table>/g)];
  assert.equal(tables.length, 2);
  const ledger = tables[1][1];
  assert.equal([...ledger.matchAll(/<th scope="col">/g)].length, 9);
  assert.equal([...ledger.matchAll(/<tbody>([\s\S]*?)<\/tbody>/g)][0][1].match(/<tr>/g).length, 71);
  assert.match(html, /aria-label="Data table beginning with Resource ID"/);
});

test("server-renders the internal when-not-to-use-a-skill guide", async () => {
  const response = await renderPath("/guides/when-not-to-use-a-skill");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /When not to use a skill/);
  assert.match(html, /Agent-assisted requests/);
  assert.match(html, /Primary documentation is often the safer shortcut/);
  assert.match(html, /<figure class="guide-figure/);
  const picture = html.search(/<img[^>]+src="\/guides\/shai-hulud-worm-ai-software-engineering-risks\.jpg"/);
  assert.ok(picture > 0 && picture < html.indexOf('id="six-questions"'), "the worm picture belongs right after the introduction");
  assert.match(html, /alt="Shai-Hulud worm and AI software engineering risks:/);
  assert.match(html, /Skills are not npm packages, but/);
  assert.match(html, /href="https:\/\/content\.govdelivery\.com\/accounts\/USDHSCISA\/bulletins\/3f408db"/);
});

test("server-renders the Markdown-powered skill sophistication guide", async () => {
  const response = await renderPath("/guides/spectrum-of-skill-sophistication");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<h1>How much rigor a skill needs<\/h1>/);
  assert.match(html, /What a fast first draft is good for/);
  assert.match(html, /a decision with serious consequences for anyone/);
  assert.match(html, /Rigor should match the promise/);
  assert.match(html, /guides\/spectrum-of-skill-sophistication\.jpeg/);
  assert.match(html, /id="professional-use-creates-more-handoffs"/);
});

test("server-renders the new agentic performance guides", async () => {
  const performanceResponse = await renderPath("/guides/skills-in-the-agentic-performance-system");
  assert.equal(performanceResponse.status, 200);
  const performanceHtml = await performanceResponse.text();
  assert.match(performanceHtml, /Skills in the agentic performance system/);
  assert.match(performanceHtml, /The seven levers of agentic performance/);
  assert.match(performanceHtml, /Discover → select → load → execute → verify/);

  const sourceLibraryResponse = await renderPath("/guides/agentic-performance-source-library");
  assert.equal(sourceLibraryResponse.status, 200);
  const sourceLibraryHtml = await sourceLibraryResponse.text();
  assert.match(sourceLibraryHtml, /Agentic performance source library/);
  assert.match(sourceLibraryHtml, /A twelve-resource starting shelf/);
  assert.match(sourceLibraryHtml, /Agentic AI Foundation and the Linux Foundation/);
  assert.match(sourceLibraryHtml, /class="guide-resource-link"/);
  assert.match(sourceLibraryHtml, /guide-resource-link-icon/);
  assert.match(sourceLibraryHtml, /target="_blank"/);
});

test("server-renders the controlled variation guide", async () => {
  const response = await renderPath(
    "/guides/controlled-variation-agent-nondeterminism",
  );
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<h1>Decide where your agent is allowed to vary<\/h1>/);
  assert.match(html, /Put each rule where it can hold/);
  assert.match(html, /Escalation when the agent meets prohibited data/);
  assert.match(html, /a validation step that blocks the run or a required approval/);
  assert.doesNotMatch(html, /last_verified|status: Published/);
});

test("server-renders the Skills and plugins research guide with supporting HTML notes", async () => {
  const synthesisResponse = await renderPath("/guides/skills-plugins-impact");
  assert.equal(synthesisResponse.status, 200);
  const synthesisHtml = await synthesisResponse.text();
  assert.match(synthesisHtml, /<h1>What the research says about agent skills and plugins<\/h1>/);
  assert.match(synthesisHtml, /Agents left to find their own keep much less of that gain/);
  assert.match(synthesisHtml, /A personalized skill did no better than a shared one/);
  assert.match(synthesisHtml, /Personalized skill/);
  assert.match(synthesisHtml, /Supporting notes and related guides/);
  assert.match(
    synthesisHtml,
    /href="\/guides\/skills-plugins-impact\/personalized-skills-paper"/,
  );
  assert.match(
    synthesisHtml,
    /href="\/guides\/skills-plugins-impact\/adjacent-literature"/,
  );
  assert.match(
    synthesisHtml,
    /href="\/guides\/skills-plugins-impact\/ecosystem-evidence"/,
  );

  const focalResponse = await renderPath(
    "/guides/skills-plugins-impact/personalized-skills-paper",
  );
  assert.equal(focalResponse.status, 200);
  const focalHtml = await focalResponse.text();
  assert.match(focalHtml, /Personalized coding skills: results from 13 developers/);
  assert.match(focalHtml, /class="prose-guide-code"/);
  assert.match(focalHtml, /Back to the research synthesis/);

  const adjacentResponse = await renderPath(
    "/guides/skills-plugins-impact/adjacent-literature",
  );
  assert.equal(adjacentResponse.status, 200);
  const adjacentHtml = await adjacentResponse.text();
  assert.match(adjacentHtml, /Fifteen studies on agent skills, memory and tool use/);
  assert.match(adjacentHtml, /data-guide-table-viewport="true"/);
  assert.match(adjacentHtml, /aria-label="Data table beginning with Source"/);
  assert.equal(
    [...adjacentHtml.matchAll(/<th scope="col">/g)].length,
    5,
    "the Evidence Matrix should expose all five column headers",
  );
  const evidenceMatrixBody = adjacentHtml.match(
    /<table class="spectrum-table">[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/,
  )?.[1];
  assert.ok(evidenceMatrixBody, "expected the Evidence Matrix body to render");
  assert.equal(
    [...evidenceMatrixBody.matchAll(/<tr>/g)].length,
    15,
    "the Evidence Matrix should render all fifteen evidence rows",
  );

  const ecosystemResponse = await renderPath(
    "/guides/skills-plugins-impact/ecosystem-evidence",
  );
  assert.equal(ecosystemResponse.status, 200);
  assert.match(await ecosystemResponse.text(), /What skill, MCP and plugin standards leave to you/);
});

test("server-renders the enterprise presenter-readiness guide", async () => {
  const response = await renderPath(
    "/guides/enterprise-agent-skills-presenter-readiness",
  );
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<h1>Questions to expect when you teach agent skills at work<\/h1>/);
  assert.match(html, /What a prepared answer sounds like/);
  assert.match(html, /What each role will press you on/);
  assert.match(html, /Rehearse this before the session/);
  assert.match(html, /Keep passwords, keys and account identities out of the skill/);
  assert.doesNotMatch(html, /setlocale|last_verified|status: Published/);
});

test("server-renders the Guides index and its published entries", async () => {
  const response = await renderPath("/guides");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<link rel="canonical" href="http:\/\/localhost:3000\/"\/>/);
  assert.match(html, /Guides for building skills that hold up/);
  assert.match(html, /role="search"/);
  assert.match(html, /Search the guides/);
  assert.match(
    html,
    /Search titles, summaries, and selected headings and topics from every/,
  );
  assert.match(html, /Article body text is not indexed/);
  assert.match(html, /27 guides/);
  assert.match(html, /href="\/guides\/langfuse-cli-beta-security-review"/);
  assert.match(html, /href="\/guides\/resource-ratings"/);
  assert.match(html, /href="\/guides\/headroom-context-compression-evidence"/);
  assert.match(html, /href="\/guides\/spectrum-of-skill-sophistication"/);
  assert.match(html, /How much rigor a skill needs/);
  assert.match(html, /More guides from the library/);
  assert.match(html, /href="\/guides\/enterprise-agent-skills-presenter-readiness"/);
  assert.match(html, /href="\/guides\/skills-in-the-agentic-performance-system"/);
  assert.match(html, /href="\/guides\/controlled-variation-agent-nondeterminism"/);
  assert.match(html, /href="\/guides\/agentic-performance-source-library"/);
  assert.match(html, /href="\/guides\/skills-plugins-impact"/);
  assert.match(html, /href="\/guides\/writing-without-the-ai-sheen"/);
  assert.match(html, /href="\/guides\/when-not-to-use-a-skill"/);
  assert.match(html, /href="\/guides\/so-you-found-a-skill-checklist"/);
  assert.match(html, /href="\/guides\/skillspector-enterprise-training"/);
  assert.match(html, /href="\/guides\/skillspector-skill-demo"/);
  assert.match(html, /href="\/guides\/skillspector-skill-demo-v2"/);
  assert.match(html, /href="\/guides\/vercel-skills-sh-security-check"/);
  assert.match(html, /href="\/guides\/microsoft-skillopt-third-party-snapshot"/);
  assert.match(html, /href="\/guides\/matt-pocock-skills-skillspector-review"/);
  assert.match(
    html,
    /href="\/guides\/anthropics-complete-guide-for-building-skills-for-claude"/,
  );
  assert.match(html, /Anthropic’s Complete Guide For Building Skills For Claude \[VERBATIM\]/);

  const guidesList = html.match(/<section class="guides-list"[\s\S]*?<\/section>/)?.[0];
  assert.ok(guidesList, "expected the More guides list to render");
  const listedGuideHrefs = [...guidesList.matchAll(/href="([^"]+)"/g)].map(
    ([, href]) => href,
  );
  assert.equal(
    listedGuideHrefs.at(-1),
    "/guides/anthropics-complete-guide-for-building-skills-for-claude",
  );
});

test("keeps the Langfuse pilot decision tied to its scoped evidence and limits", async () => {
  const response = await renderPath("/guides/langfuse-cli-beta-security-review");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Langfuse CLI beta: security review/);
  const receipt = html.match(/<section\b[^>]*aria-label="Guide trust receipt"[\s\S]*?<\/section>/)?.[0];
  assert.ok(receipt, "readers must see the review's trust receipt before evaluating findings");
  assert.match(receipt, /October 16, 2026/);
  assert.match(receipt, /Review and change settings/);
  assert.match(receipt, /Organization opt-out affects all users and projects/);
  assert.match(receipt, /writes files and contacts Langfuse/);

  for (const finding of ["LF-SEC-01", "LF-SEC-02", "LF-SEC-03", "LF-SEC-04", "LF-SEC-05"]) {
    assert.ok(html.includes(finding), `${finding} must remain available to the adoption decision`);
  }
  assert.match(html, /AI Data Use for Product\/Service Improvement/);
  assert.match(html, /Org Settings/);
  assert.match(html, /General/);
  assert.match(html, /src="\/guides\/langfuse-ai-data-use-setting\.png"/);
  assert.match(html, /30\.8%/);
  assert.match(html, /OSV/);
  assert.match(html, /(?:not a comprehensive|non-comprehensive)/i);
  assert.match(html, /href="\/guides\/langfuse-cli-beta-security-review\/detailed-review"/);
  assert.doesNotMatch(html, /href="\/[^"]*\.md(?:[?#][^"]*)?"/, "reading links must open an HTML page instead of the raw Markdown source");
  assert.match(html, /href="\/data\/security-reviews\/langfuse-cli\/2026-10-16\/cli-static-summary\.json"/);
  assert.match(html, /href="\/data\/security-reviews\/langfuse-cli\/2026-10-16\/privacy-review\.json"/);
});

test("offers the complete Langfuse review as HTML with a separate Markdown download", async () => {
  const response = await renderPath("/guides/langfuse-cli-beta-security-review/detailed-review");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Langfuse CLI beta: local manual security review/);
  for (const finding of ["LF-SEC-01", "LF-SEC-02", "LF-SEC-03", "LF-SEC-04", "LF-SEC-05"]) {
    assert.ok(html.includes(finding), `${finding} must remain readable in the detailed HTML review`);
  }
  assert.match(html, /a stale base URL can shadow the intended host/);
  assert.match(html, /no secret scan or gitignore filtering/);
  assert.match(html, /not project identity or independently trusted content/);
  assert.match(html, /push dry-run is authenticated and networked/);
  assert.match(html, /force replacement and bulk operations are consequential/);
  assert.match(html, /Verified defenses in the reviewed code/);
  assert.match(html, /Static finding adjudication/);
  assert.match(html, /Review coverage and exclusions/);
  assert.match(html, /OSV/);
  assert.match(html, /No claim of a comprehensive audit is warranted/);
  assert.match(html, /No runtime tests, sandbox adversarial filesystem tests/);

  const download = html.match(/<a\b[^>]*\bdownload="cli-security-review\.md"[^>]*>[\s\S]*?<\/a>/)?.[0];
  assert.ok(download, "the HTML review must offer an explicit Markdown download");
  assert.match(download, /href="\/data\/security-reviews\/langfuse-cli\/2026-10-16\/cli-security-review\.md"/);
  assert.match(download, /Download Markdown/);
  assert.match(html, /<a\b[^>]*href="\/guides\/langfuse-cli-beta-security-review"[^>]*>[\s\S]*?Back to the security review<\/a>/);
});

test("server-renders the downloadable SkillSpector Review v2 guide", async () => {
  const response = await renderPath("/guides/skillspector-skill-demo-v2");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Four checks before an agent installs a skill/);
  assert.match(html, /Edit these lines before you install it/);
  assert.match(html, /OWASP has dropped the phrase list this skill quotes/);
  assert.match(html, /Independent semantic audit/);
  assert.match(html, /Semantic adjudication/);
  assert.match(html, /Targeted second opinion/);
  assert.match(html, /href="\/examples\/skillspector-review-v2\/SKILL\.md"/);
  assert.match(html, /href="\/downloads\/skillspector-review-v2\.zip"/);
  assert.match(html, /download="skillspector-review-v2\.zip"/);
  assert.match(
    html,
    /<a class="guide-resource-link" href="\/guides\/skillspector-skill-demo">v1 anatomy <span class="guide-resource-link-end">guide<svg/,
  );
  assert.doesNotMatch(
    html,
    /<a class="guide-resource-link" href="\/guides\/skillspector-skill-demo"[^>]*target=/,
  );
});

test("guide reading references use the shared visible link treatment", async () => {
  const files = await guideHtmlFiles();
  assert.ok(files.length > 0, "expected rendered guide pages");

  for (const file of files) {
    const html = await readFile(file, "utf8");
    const sourceSections = html.match(/<section\b[^>]*class="[^"]*guide-sources[^"]*"[\s\S]*?<\/section>/g) ?? [];

    for (const section of sourceSections) {
      const anchors = section.match(/<a\b[^>]*>/g) ?? [];
      for (const anchor of anchors) {
        assert.match(
          anchor,
          /class="[^"]*guide-resource-link[^"]*"/,
          `${file.pathname} contains an unstyled source reference: ${anchor}`,
        );
      }
    }
  }
});

test("server-renders the downloadable skills.sh security check guide", async () => {
  const response = await renderPath("/guides/vercel-skills-sh-security-check");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Check a skill(?:<!-- -->)?&#x27;s published security audits/);
  assert.match(html, /Open the reports behind the badges/);
  assert.match(html, /Gen Agent Trust Hub/);
  assert.match(html, /Socket/);
  assert.match(html, /Snyk/);
  assert.match(html, /href="\/examples\/vercel-skills-sh-security-check\/SKILL\.md"/);
  assert.match(html, /href="\/downloads\/vercel-skills-sh-security-check\.zip"/);
  assert.match(html, /download="vercel-skills-sh-security-check\.zip"/);
});

test("server-renders the Matt Pocock skill-by-skill security review", async () => {
  const response = await renderPath(
    "/guides/matt-pocock-skills-skillspector-review",
  );
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Matt Pocock’s 40 skills: start with nine/);
  const picture = html.search(/<img[^>]+src="\/guides\/matt-pocock-skills-skillspector-review\.jpg"/);
  assert.ok(picture > 0 && picture < html.indexOf('id="recommendation"'), "the review picture belongs right after the introduction");
  assert.match(html, /href="https:\/\/github\.com\/mattpocock\/skills"/);
  assert.match(html, /We scanned each of the 40 skill folders/);
  assert.match(html, /All 40 skills, reviewed one by one/);
  assert.match(html, /What changed between September and December/);
  assert.match(html, /Eleven September concerns, rechecked/);
  assert.match(html, /href="\/evidence\/matt-pocock-skills-review-2026-12-07\.json"/);
  assert.match(html, /git-guardrails-claude-code/);
  assert.match(html, /Matt Pocock versus Obra Superpowers/);
  assert.match(html, /SkillSpector 2\.13\.9/);
  assert.match(html, /Registry evidence/);
  assert.match(html, /Suppression policy/);
  assert.match(html, /href="https:\/\/docs\.rhi\.zone\/skills-mattpocock\.html"/);
  assert.match(html, /href="https:\/\/kaizencode\.art\/notepad\/matt-pocock-skills-guide\/"/);
  assert.match(html, /href="https:\/\/github\.com\/mattpocock\/skills\/issues\/247"/);
  assert.match(html, /href="https:\/\/github\.com\/mattpocock\/skills\/issues\/853"/);
  assert.match(html, /href="https:\/\/www\.reddit\.com\/r\/vibecoding\/comments\/1uxvmle\/superpowers_or_mattpocock\/"/);
  assert.equal((html.match(/class="guide-resource-link"/g) ?? []).length >= 5, true);
  assert.equal((html.match(/class="guide-resource-link-icon"/g) ?? []).length >= 5, true);
  assert.match(html, /class="guide-resource-link"[^>]*>Rhi’s running <span class="guide-resource-link-end">review<svg/);
});

test("server-renders the attributed Anthropic verbatim guide", async () => {
  const response = await renderPath(
    "/guides/anthropics-complete-guide-for-building-skills-for-claude",
  );
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Anthropic’s Complete Guide For Building Skills For Claude \[VERBATIM\]/);
  assert.match(html, /Anthropic(?:&apos;|&#x27;|')s work, presented without edits/);
  assert.match(html, /Original publisher-hosted <span class="guide-resource-link-end">PDF</);
  assert.match(
    html,
    /https:\/\/resources\.anthropic\.com\/hubfs\/The-Complete-Guide-to-Building-Skill-for-Claude\.pdf/,
  );
  assert.match(html, /title="Anthropic’s Complete Guide to Building Skills for Claude PDF"/);
});

test("server-renders the writing authenticity guide and review disclosures", async () => {
  const response = await renderPath("/guides/writing-without-the-ai-sheen");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Writing without the AI sheen/);
  assert.match(html, /Four skills, reviewed before installation/);
  assert.match(html, /Most of the 99 comes from reference files the scanner/);
  assert.match(html, /Humanizer Skill by Aboudjem/);
  assert.match(html, /Registry audits: one warning in September, two in December/);
  assert.match(html, /https:\/\/skills\.sh\/angelarose210\/ghostwriter\/voice-apply\/security\/agent-trust-hub/);
  assert.match(html, /Manual review is still required/);
  assert.match(html, /None of them was cleared for installation/);
});

test("server-renders the pre-install confidence checklist", async () => {
  const response = await renderPath("/guides/so-you-found-a-skill-checklist");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /So you found a skill/);
  assert.match(html, /Will it update automatically/);
  assert.match(html, /Download the Markdown checklist/);
  assert.match(html, /so-you-found-a-skill_checklist\.md/);
  assert.match(html, /id="use-the-checklist"/);
  assert.match(html, /32(?:<!-- -->)? checks/);
  assert.match(html, /Capture the exact candidate/);
  assert.match(html, /Copy the evidence record/);
  assert.match(html, /Last reviewed(?:<!-- -->)? (?:<!-- -->)?December 22, 2026/);
});

test("server-renders the independent Microsoft SkillOpt snapshot", async () => {
  const response = await renderPath("/guides/microsoft-skillopt-third-party-snapshot");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Microsoft SkillOpt: worth a pilot, if you can score the work/);
  assert.match(html, /Pilot-capable, not ready for unattended self-evolution/);
  assert.match(html, /526\.7M/);
  assert.match(html, /independent Resource Library assessment/i);
});

test("server-renders guide covers and data-driven diagrams as readable text", async () => {
  const response = await renderPath("/guides/jetbrains-rtk-token-benchmark");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<img[^>]+class="guide-hero-cover"[^>]*>/);
  assert.match(html, /\/guides\/covers\/jetbrains-rtk-token-benchmark\.svg/);
  for (const kind of ["flow", "bars", "compare"]) {
    assert.match(html, new RegExp(`data-guide-diagram="${kind}"`));
  }
  assert.equal(
    (html.match(/<figcaption/g) ?? []).length,
    (html.match(/data-guide-diagram=/g) ?? []).length,
    "every diagram needs a visible caption",
  );
  assert.doesNotMatch(html, /```|&quot;kind&quot;/);
});

test("every guide cover exists, has useful alt text, and leaves no diagram uncaptioned", async () => {
  for (const file of await guideHtmlFiles()) {
    const html = await readFile(file, "utf8");
    const covers = html.match(/<img[^>]*class="guide-hero-cover"[^>]*>/g) ?? [];
    assert.ok(covers.length <= 1, `${file.pathname} should have at most one cover`);
    for (const cover of covers) {
      const source = cover.match(/src="[^"]*(\/guides\/covers\/[a-z0-9-]+\.svg)"/)?.[1];
      assert.ok(source, `${file.pathname} has a cover outside /guides/covers`);
      await readFile(new URL(`../public${source}`, import.meta.url));
      assert.ok((cover.match(/alt="([^"]*)"/)?.[1] ?? "").length > 40, `${file.pathname} needs descriptive cover alt text`);
    }
    const diagrams = html.match(/<figure class="guide-figure guide-diagram [\s\S]*?<\/figure>/g) ?? [];
    for (const diagram of diagrams) {
      assert.match(diagram, /<figcaption>[\s\S]*\S[\s\S]*<\/figcaption>/, `${file.pathname} has a diagram without a caption`);
    }
  }
});

test("shows the Superpowers skill map right after the introduction, in both themes", async () => {
  const response = await renderPath("/guides/obra-superpowers-skillspector-review");
  assert.equal(response.status, 200);

  const html = await response.text();
  for (const theme of ["light", "dark"]) {
    const map = html.search(new RegExp(`<img[^>]+src="/images/obra-superpowers-skills-overview-${theme}\\.jpg"`));
    assert.ok(map > 0 && map < html.indexOf('id="read-the-findings"'), `the ${theme} map belongs near the top`);
  }
});
