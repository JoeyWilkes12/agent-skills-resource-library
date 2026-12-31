import { SiteHeader } from "../site-header";
import { GuidesSearch } from "./guides-search";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** The home page. It also answers at /guides, the guides' first address. */
export function GuidesHome() {
  return (
    <main>
      <SiteHeader currentSection="guides" variant="site" />

      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <h1>
            Extensive guidance for <span className="hero-title-accent">AI agent skills</span>.
          </h1>
          <p className="hero-intro">
            Learn what skills are, build reliable workflows, troubleshoot what
            breaks, and evaluate whether they actually improve results.
          </p>
          <a
            className="hero-download-link"
            href={`${basePath}/data/resources.csv`}
            download="agent-skills-resource-library.csv"
          >
            Download all resources (CSV) <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-artifact" aria-hidden="true">
          <span>SKILL</span>
          <strong>.md</strong>
        </div>
      </section>

      <section className="guides-index" id="guides" aria-labelledby="guides-heading">
        <div className="section-heading">
          <h2 id="guides-heading">Guides for building skills that hold up.</h2>
          <p>
            Guides and editorial write-ups from the library on the decisions,
            trade-offs, and engineering work behind dependable agent skills.
          </p>
        </div>

        <GuidesSearch basePath={basePath} />
      </section>

      <section className="guides-promo" aria-labelledby="library-promo-heading">
        <div>
          <h2 id="library-promo-heading">Browse the resource library.</h2>
          <p>
            The guides unpack the judgment behind agent skills. The library
            collects the documentation, courses, articles, and tools to read
            alongside them.
          </p>
        </div>
        <a className="guides-promo-link" href={`${basePath}/library`}>
          Open the library <span aria-hidden="true">→</span>
        </a>
      </section>

      <footer>
        <p>Agent Skills Resource Library</p>
        <p>
          Resource links lead to their original publishers. Verify third-party
          skills before installing or running them.
        </p>
      </footer>
    </main>
  );
}
