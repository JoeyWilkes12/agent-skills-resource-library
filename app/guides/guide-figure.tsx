import type { ReactNode } from "react";
import { GuideResourceLink } from "./guide-resource-link";

/** Frames an image or diagram with a caption and, when external, its source. */
export function GuideFigure({
  caption,
  children,
  className = "",
  source,
}: {
  caption?: string;
  children: ReactNode;
  className?: string;
  source?: { label: string; href: string };
}) {
  return (
    <figure className={`guide-figure ${className}`.trim()}>
      {children}
      {caption || source ? (
        <figcaption>
          {caption}
          {source ? (
            <span className="guide-figure-source">
              Source: <GuideResourceLink href={source.href}>{source.label}</GuideResourceLink>
            </span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
