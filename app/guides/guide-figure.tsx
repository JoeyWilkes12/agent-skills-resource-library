import type { ReactNode } from "react";
import { GuideResourceLink } from "./guide-resource-link";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Adds the deployment prefix to a site path that does not have it yet. */
function siteHref(href: string) {
  const needsPrefix = href.startsWith("/") && !href.startsWith("//") && !href.startsWith(`${basePath}/`);
  return needsPrefix ? `${basePath}${href}` : href;
}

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
              Source: <GuideResourceLink href={siteHref(source.href)}>{source.label}</GuideResourceLink>
            </span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
