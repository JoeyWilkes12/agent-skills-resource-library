function ReferenceLinkIcon() {
  return (
    <svg aria-hidden="true" className="guide-resource-link-icon" viewBox="0 0 16 16">
      <path
        d="M5 11 11 5M6 5h5v5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Adds the deployment prefix to a site path that does not have it yet. */
function siteHref(href: string) {
  const isSitePath = href.startsWith("/") && !href.startsWith("//");
  return isSitePath && !href.startsWith(`${basePath}/`) ? `${basePath}${href}` : href;
}

export function GuideResourceLink({
  children,
  href,
}: {
  children: string;
  href: string;
}) {
  const label = children.trim();
  if (!label) throw new Error("GuideResourceLink requires descriptive link text.");
  const isExternal = /^https?:\/\//i.test(href);
  const lastWordStart = label.lastIndexOf(" ") + 1;

  return (
    <a
      className="guide-resource-link"
      href={siteHref(href)}
      rel={isExternal ? "noreferrer" : undefined}
      target={isExternal ? "_blank" : undefined}
    >
      {label.slice(0, lastWordStart)}
      <span className="guide-resource-link-end">
        {label.slice(lastWordStart)}
        <ReferenceLinkIcon />
      </span>
    </a>
  );
}
