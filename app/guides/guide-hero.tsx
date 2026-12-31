import type { ReactNode } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export type GuideCover = { src: string; alt: string };

export type GuideTrustReceiptContent = {
  sourceClass: string;
  lastVerified: string;
  interactionMode: string;
  effects: string;
  outcome: string;
};

/** The navy opening panel: eyebrow, title, deck, optional actions and cover art. */
export function GuideHero({
  actions,
  children,
  className = "",
  cover,
  eyebrow,
  title,
}: {
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
  cover?: GuideCover;
  eyebrow: string;
  title: string;
}) {
  return (
    <header className={`guide-hero prose-guide-hero ${cover ? "guide-hero-with-cover" : ""} ${className}`.trim()}>
      <div className="guide-hero-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {children ? <div className="prose-guide-deck">{children}</div> : null}
        {actions ? <div className="guide-hero-actions">{actions}</div> : null}
      </div>
      {cover ? (
        // Covers are small static SVGs, so the image optimizer has nothing to do.
        // eslint-disable-next-line @next/next/no-img-element
        <img alt={cover.alt} className="guide-hero-cover" height={480} src={`${basePath}${cover.src}`} width={480} />
      ) : null}
    </header>
  );
}

/** Answers the reader's first trust questions before the body begins. */
export function GuideTrustReceipt({ receipt }: { receipt: GuideTrustReceiptContent }) {
  return (
    <section aria-label="Guide trust receipt" className="guide-trust-receipt">
      <dl>
        <div>
          <dt>Source</dt>
          <dd>{receipt.sourceClass}</dd>
        </div>
        <div>
          <dt>Last verified</dt>
          <dd>{receipt.lastVerified}</dd>
        </div>
        <div>
          <dt>Reading mode</dt>
          <dd>{receipt.interactionMode}</dd>
        </div>
        <div className="guide-trust-receipt-effects">
          <dt>Linked workflow effects</dt>
          <dd>{receipt.effects}</dd>
        </div>
        <div>
          <dt>Outcome</dt>
          <dd>{receipt.outcome}</dd>
        </div>
      </dl>
    </section>
  );
}
