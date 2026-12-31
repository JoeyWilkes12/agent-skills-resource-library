import type { Metadata } from "next";
import { SiteHeader } from "../../site-header";
import { GuideDiagram } from "../guide-diagram";
import { GuideHero, GuideTrustReceipt } from "../guide-hero";
import { GuideReadingLayout } from "../guide-reading-layout";
import { GuideResourceLink } from "../guide-resource-link";
import styles from "./page.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/anthropics-complete-guide-for-building-skills-for-claude`;
const sourceUrl =
  "https://resources.anthropic.com/hubfs/The-Complete-Guide-to-Building-Skill-for-Claude.pdf";
const title = "Anthropic’s Complete Guide For Building Skills For Claude [VERBATIM]";
const description =
  "Anthropic’s own 33-page PDF on planning, writing, testing and sharing skills. You’re reading the publisher’s original, with nothing changed.";

const contents = [
  { id: "about-this-edition", label: "About this verbatim edition" },
  { id: "read-the-guide", label: "Read the original guide" },
  { id: "chapter-map", label: "Find the part you need" },
  { id: "changes-since-january", label: "What to check against current docs" },
  { id: "source-and-attribution", label: "Source and attribution" },
];

const chapters = [
  { name: "Introduction", page: 3, pages: "page 3", note: "who the guide is for, and Anthropic’s own two reading paths" },
  { name: "Fundamentals", page: 4, pages: "pages 4–6", note: "what a skill folder holds, and how skills work alongside MCP servers" },
  { name: "Planning and design", page: 7, pages: "pages 7–13", note: "use cases, file structure, the description field and the instructions" },
  { name: "Testing and iteration", page: 14, pages: "pages 14–17", note: "three kinds of test, and the skill-creator skill" },
  { name: "Distribution and sharing", page: 18, pages: "pages 18–20", note: "uploading, sharing across an organization and using the API" },
  { name: "Patterns and troubleshooting", page: 21, pages: "pages 21–27", note: "five workflow patterns, then fixes for common failures from page 25" },
  { name: "Resources and references", page: 28, pages: "pages 28–32", note: "official links, a checklist, the frontmatter fields and example skills" },
];

export const metadata: Metadata = {
  title: `${title} | Agent Skills Resource Library`,
  description,
  openGraph: { title, description, images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

export default function AnthropicCompleteGuidePage() {
  return (
    <main className="guide-page">
      <SiteHeader currentSection="guides" />

      <article className="guide-article prose-guide prose-guide-with-receipt">
        <GuideHero
          actions={
            <a href={sourceUrl} rel="noreferrer" target="_blank">
              Read the original source{" "}<span aria-hidden="true">↗</span>
            </a>
          }
          cover={{
            src: "/guides/covers/anthropics-complete-guide-for-building-skills-for-claude.svg",
            alt: "Paper-cut illustration: an open booklet with a mint bookmark is mounted on a dark board by four green corners",
          }}
          eyebrow="Anthropic · Publisher guide · Verbatim"
          title={title}
        >
          <p>{description}</p>
        </GuideHero>

        <GuideTrustReceipt
          receipt={{
            sourceClass: "Anthropic’s original PDF from January 2026, verbatim",
            lastVerified: "December 22, 2026",
            interactionMode: "Read the publisher’s document",
            effects: "Reading only; the viewer loads the PDF from Anthropic’s site",
            outcome: "Read the original and find the part you need",
          }}
        />

        <GuideReadingLayout
          className="prose-guide-reading-layout"
          contents={contents}
          numbered={false}
          path={path}
        >
          <div className="prose-guide-reading">
            <section className="prose-guide-section" id="about-this-edition">
              <h2>Anthropic&apos;s work, presented without edits</h2>
              <p>
                <strong>Verbatim</strong> here means that you see the file
                Anthropic publishes, loaded from Anthropic&apos;s own site. The
                words, examples, illustrations and branding inside it belong to
                Anthropic.
              </p>
              <p>
                This library wrote everything outside the viewer: this
                introduction, the reading routes, the chapter notes and the list
                of things to check. If our description of the PDF ever differs
                from the PDF itself, trust the PDF.
              </p>
            </section>

            <section className="prose-guide-section" id="read-the-guide">
              <h2>Read the original guide</h2>
              <p>
                If the viewer stays blank or shows a single page, open{" "}
                <GuideResourceLink href={sourceUrl}>Anthropic’s PDF</GuideResourceLink>{" "}
                in its own tab.
              </p>
              <iframe
                className={styles.viewer}
                loading="lazy"
                src={sourceUrl}
                title="Anthropic’s Complete Guide to Building Skills for Claude PDF"
              />
            </section>

            <section className="prose-guide-section" id="chapter-map">
              <h2>Find the part you need</h2>
              <p>
                You don&apos;t have to read all 33 pages in order. Anthropic
                suggests{" "}
                <GuideResourceLink href={`${sourceUrl}#page=3`}>two reading paths</GuideResourceLink>{" "}
                on page 3, one for standalone skills and one for skills that
                support an MCP server. The routes below start from the job in
                front of you instead.
              </p>

              <GuideDiagram
                spec={{
                  kind: "compare",
                  title: "Three routes through the PDF",
                  columns: [
                    {
                      label: "Write a first skill",
                      note: "Pages 4–13, then page 30",
                      tone: "accent",
                      items: [
                        "What goes in the folder",
                        "Two or three concrete use cases",
                        "The name and description",
                        "A checklist before you upload",
                      ],
                    },
                    {
                      label: "Test a skill",
                      note: "Pages 14–17",
                      items: [
                        "Does it load for the right requests?",
                        "Is its output correct?",
                        "Does it beat working without it?",
                      ],
                    },
                    {
                      label: "Fix a skill",
                      note: "Pages 25–27",
                      items: [
                        "It won’t upload",
                        "It never loads, or loads too often",
                        "MCP calls fail",
                        "Claude ignores its instructions",
                      ],
                    },
                  ],
                  caption: "This library chose these routes; they aren’t part of Anthropic’s guide. Page numbers refer to the PDF.",
                }}
              />

              <h3>Every chapter</h3>
              <p>Each link opens the PDF at that page in browsers that support it.</p>
              <ul className="spectrum-list">
                {chapters.map((chapter) => (
                  <li key={chapter.name}>
                    <GuideResourceLink href={`${sourceUrl}#page=${chapter.page}`}>
                      {chapter.name}
                    </GuideResourceLink>
                    , {chapter.pages}: {chapter.note}
                  </li>
                ))}
              </ul>
            </section>

            <section className="prose-guide-section" id="changes-since-january">
              <h2>What to check against current docs</h2>
              <p>
                The PDF dates from January 2026. On December 22, 2026 this library
                found two places where Anthropic&apos;s newer documentation says
                more or something different:
              </p>
              <ul className="spectrum-list">
                <li>
                  Page 5 says skills work the same way across Claude.ai, Claude
                  Code and the API. The current overview says{" "}
                  <GuideResourceLink href="https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview#cross-surface-availability">
                    custom skills don’t sync
                  </GuideResourceLink>{" "}
                  between them. The Claude Code docs describe one exception:
                  signed-in sessions can{" "}
                  <GuideResourceLink href="https://code.claude.com/docs/en/skills#skills-synced-from-claudeai">
                    load skills you enabled
                  </GuideResourceLink>{" "}
                  in Claude.ai. Skills for the API are always uploaded separately,
                  and they run without network access.
                </li>
                <li>
                  Page 19 gives a Settings menu path for uploading a skill to
                  Claude.ai. Anthropic&apos;s{" "}
                  <GuideResourceLink href="https://support.claude.com/en/articles/12512180-use-skills-in-claude">
                    help center article
                  </GuideResourceLink>{" "}
                  now starts from the Plugins page instead.
                </li>
              </ul>
              <p>
                This wasn&apos;t a line-by-line comparison. Before you rely on
                a setup step or an API detail, check the{" "}
                <GuideResourceLink href="https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview">
                  Agent Skills overview
                </GuideResourceLink>{" "}
                or, for Claude Code, its{" "}
                <GuideResourceLink href="https://code.claude.com/docs/en/skills">
                  skills documentation
                </GuideResourceLink>
                .
              </p>
            </section>

            <section className="prose-guide-section" id="source-and-attribution">
              <h2>Source and attribution</h2>
              <ul className="spectrum-list">
                <li>
                  Publisher: <strong>Anthropic</strong>
                </li>
                <li>
                  Original title: <em>The Complete Guide to Building Skills for Claude</em>
                </li>
                <li>
                  <GuideResourceLink href={sourceUrl}>Original publisher-hosted PDF</GuideResourceLink>
                  , 33 pages
                </li>
              </ul>
              <p>
                This library is not affiliated with or endorsed by Anthropic.
              </p>
              <p>
                Once you have a skill in mind, the{" "}
                <GuideResourceLink href={`${basePath}/guides/when-not-to-use-a-skill`}>
                  when not to use a skill
                </GuideResourceLink>{" "}
                guide helps you decide whether to build it, and the{" "}
                <GuideResourceLink href={`${basePath}/guides/so-you-found-a-skill-checklist`}>
                  pre-install checklist
                </GuideResourceLink>{" "}
                covers skills written by other people.
              </p>
            </section>
          </div>

          <a className="guide-back" href={`${basePath}/#guides`}>
            ← Back to guides
          </a>
        </GuideReadingLayout>
      </article>

      <footer>
        <p>Agent Skills Resource Library</p>
        <p>Original guide published by Anthropic.</p>
      </footer>
    </main>
  );
}
