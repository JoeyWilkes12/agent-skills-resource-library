import { GuideBlocks, type MarkdownGuide } from "./markdown-guide";
import { GuideHero, GuideTrustReceipt, type GuideCover, type GuideTrustReceiptContent } from "./guide-hero";
import { GuideReadingLayout } from "./guide-reading-layout";
import { SiteHeader } from "../site-header";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function MarkdownGuidePage({
  backHref = "/#guides",
  backLabel = "Back to guides",
  cover,
  eyebrow,
  download,
  guide,
  path,
  trustReceipt,
  numbered = true,
}: {
  backHref?: string;
  backLabel?: string;
  cover?: GuideCover;
  eyebrow: string;
  download?: { href: string; filename: string };
  guide: MarkdownGuide;
  path: string;
  trustReceipt?: GuideTrustReceiptContent;
  numbered?: boolean;
}) {
  const articleSections = guide.sections.filter((section) => section.id !== "contents");
  const deckLines = guide.deck
    ?.split(/\\\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <main className="guide-page">
      <SiteHeader currentSection="guides" />

      <article
        className={`guide-article prose-guide${trustReceipt ? " prose-guide-with-receipt" : ""}`}
      >
        <GuideHero
          actions={download ? (
            <a
              className="guide-hero-download"
              href={`${basePath}${download.href}`}
              download={download.filename}
            >
              Download Markdown ↓
            </a>
          ) : null}
          cover={cover}
          eyebrow={eyebrow}
          title={guide.title}
        >
          {deckLines?.length ? deckLines.map((line) => <p key={line}>{line}</p>) : null}
        </GuideHero>

        {trustReceipt ? <GuideTrustReceipt receipt={trustReceipt} /> : null}

        <GuideReadingLayout
          className="prose-guide-reading-layout"
          contents={articleSections.map((section) => ({
            id: section.id,
            label: section.heading,
          }))}
          path={path}
          numbered={numbered}
        >
          <div className="prose-guide-reading">
            {guide.intro.length ? (
              <div className="prose-guide-intro">
                <GuideBlocks
                  anchorPrefix={path}
                  basePath={basePath}
                  blocks={guide.intro}
                />
              </div>
            ) : null}

            {articleSections.map((section) => (
              <section className="prose-guide-section" id={section.id} key={section.id}>
                <h2>{section.heading}</h2>
                <GuideBlocks
                  anchorPrefix={path}
                  basePath={basePath}
                  blocks={section.blocks}
                />
              </section>
            ))}
          </div>

          <a className="guide-back" href={`${basePath}${backHref}`}>
            ← {backLabel}
          </a>
        </GuideReadingLayout>
      </article>
    </main>
  );
}
