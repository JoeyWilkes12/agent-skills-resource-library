import type { ReactNode } from "react";
import { GuideDiagram } from "./guide-diagram";
import { parseDiagram, type GuideDiagramSpec } from "./guide-diagram-spec";
import { GuideFigure } from "./guide-figure";
import { GuideResourceLink } from "./guide-resource-link";
import { GuideTableViewport } from "./guide-table-viewport";

type GuideBlock =
  | { type: "blockquote"; text: string }
  | { type: "code"; language?: string; text: string }
  | { type: "diagram"; spec: GuideDiagramSpec }
  | { type: "heading"; id: string; level: 3; text: string }
  | { type: "image"; alt: string; caption?: string; source: string }
  | { type: "list"; items: string[] }
  | { type: "ordered-list"; items: string[]; start: number }
  | { type: "paragraph"; text: string }
  | { type: "table"; headers: string[]; rows: string[][] };

type GuideSection = {
  heading: string;
  id: string;
  blocks: GuideBlock[];
};

export type MarkdownGuide = {
  deck?: string;
  intro: GuideBlock[];
  sections: GuideSection[];
  title: string;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function tableCells(line: string) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function isTableDivider(line: string) {
  return /^\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?$/.test(line);
}

/** Matches a standalone image with an optional quoted caption. */
const IMAGE_LINE = /^!\[([^\]]*)\]\(([^()"]+?)(?:\s+"([^"]+)")?\)$/;

function isBlockStart(line: string, nextLine?: string) {
  return (
    /^#{1,3}\s+/.test(line) ||
    /^```/.test(line) ||
    IMAGE_LINE.test(line) ||
    /^-\s+/.test(line) ||
    /^\d+\.\s+/.test(line) ||
    /^>\s?/.test(line) ||
    (line.includes("|") && Boolean(nextLine && isTableDivider(nextLine)))
  );
}

function parseFrontmatter(source: string) {
  if (!source.startsWith("---\n")) return source;

  const end = source.indexOf("\n---\n", 4);
  return end === -1 ? source : source.slice(end + 5);
}

function asDeck(text: string) {
  const match = text.match(/^\*([\s\S]+)\*$/);
  return match?.[1];
}

export function parseMarkdownGuide(source: string): MarkdownGuide {
  const lines = parseFrontmatter(source).replace(/\r\n/g, "\n").split("\n");
  const intro: GuideBlock[] = [];
  const sections: GuideSection[] = [];
  let title = "Untitled guide";
  let deck: string | undefined;
  let activeBlocks = intro;

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].trim();
    if (!line) continue;

    const titleMatch = line.match(/^#\s+(.+)$/);
    if (titleMatch) {
      title = titleMatch[1];
      continue;
    }

    const headingMatch = line.match(/^##\s+(.+)$/);
    if (headingMatch) {
      const heading = headingMatch[1];
      const section = { heading, id: slugify(heading), blocks: [] };
      sections.push(section);
      activeBlocks = section.blocks;
      continue;
    }

    const subheadingMatch = line.match(/^###\s+(.+)$/);
    if (subheadingMatch) {
      const text = subheadingMatch[1];
      activeBlocks.push({ type: "heading", id: slugify(text), level: 3, text });
      continue;
    }

    const codeFenceMatch = line.match(/^```\s*([\w-]*)$/);
    if (codeFenceMatch) {
      const codeLines: string[] = [];
      while (index + 1 < lines.length) {
        if (lines[index + 1].trim() === "```") {
          index += 1;
          break;
        }
        index += 1;
        codeLines.push(lines[index]);
      }
      if (codeFenceMatch[1] === "diagram") {
        activeBlocks.push({ type: "diagram", spec: parseDiagram(codeLines.join("\n")) });
        continue;
      }
      activeBlocks.push({
        type: "code",
        language: codeFenceMatch[1] || undefined,
        text: codeLines.join("\n"),
      });
      continue;
    }

    const imageMatch = line.match(IMAGE_LINE);
    if (imageMatch) {
      activeBlocks.push({
        type: "image",
        alt: imageMatch[1],
        caption: imageMatch[3],
        source: imageMatch[2],
      });
      continue;
    }

    if (line.startsWith("- ")) {
      const items = [line.slice(2)];
      while (lines[index + 1]?.trim().startsWith("- ")) {
        index += 1;
        items.push(lines[index].trim().slice(2));
      }
      activeBlocks.push({ type: "list", items });
      continue;
    }

    const orderedListMatch = line.match(/^(\d+)\.\s+(.+)$/);
    if (orderedListMatch) {
      const items = [orderedListMatch[2]];
      const start = Number(orderedListMatch[1]);
      while (/^\d+\.\s+/.test(lines[index + 1]?.trim() ?? "")) {
        index += 1;
        items.push(lines[index].trim().replace(/^\d+\.\s+/, ""));
      }
      activeBlocks.push({ type: "ordered-list", items, start });
      continue;
    }

    if (line.startsWith(">")) {
      const quote = [line.replace(/^>\s?/, "")];
      while (lines[index + 1]?.trim().startsWith(">")) {
        index += 1;
        quote.push(lines[index].trim().replace(/^>\s?/, ""));
      }
      activeBlocks.push({ type: "blockquote", text: quote.join(" ") });
      continue;
    }

    if (line.includes("|") && isTableDivider(lines[index + 1]?.trim() ?? "")) {
      const headers = tableCells(line);
      const rows: string[][] = [];
      index += 2;
      while (lines[index] && lines[index].includes("|")) {
        rows.push(tableCells(lines[index]));
        index += 1;
      }
      index -= 1;
      activeBlocks.push({ type: "table", headers, rows });
      continue;
    }

    const paragraph = [line];
    while (
      lines[index + 1]?.trim() &&
      !isBlockStart(lines[index + 1].trim(), lines[index + 2]?.trim())
    ) {
      index += 1;
      paragraph.push(lines[index].trim());
    }
    const text = paragraph.join(" ");
    if (sections.length === 0 && !deck) {
      deck = asDeck(paragraph.join("\n"));
      if (deck) continue;
    }
    activeBlocks.push({ type: "paragraph", text });
  }

  return { deck, intro, sections, title };
}

function inlineContent(
  text: string,
  anchorPrefix = "",
  basePath = "",
): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|\*[^*]+\*)/g);

  return tokens.filter(Boolean).map((token, index) => {
    if (token.startsWith("`") && token.endsWith("`")) {
      return <code key={`${token}-${index}`}>{token.slice(1, -1)}</code>;
    }

    const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const href = link[2].startsWith("#")
        ? `${anchorPrefix}${link[2]}`
        : link[2].startsWith("/")
          ? `${basePath}${link[2]}`
          : link[2];
      return (
        <GuideResourceLink href={href} key={`${href}-${index}`}>
          {link[1]}
        </GuideResourceLink>
      );
    }

    if (token.startsWith("*") && token.endsWith("*")) {
      if (token.startsWith("**") && token.endsWith("**")) {
        return <strong key={`${token}-${index}`}>{token.slice(2, -2)}</strong>;
      }
      return <em key={`${token}-${index}`}>{token.slice(1, -1)}</em>;
    }

    return token;
  });
}

export function publicAssetUrl(source: string, basePath: string) {
  const normalized = source.replace(/\\/g, "/");
  if (/^(?:https?:)?\/\//i.test(normalized)) return source;
  const publicMarker = "/public/";
  const markerIndex = normalized.lastIndexOf(publicMarker);

  if (markerIndex !== -1) {
    return `${basePath}/${normalized.slice(markerIndex + publicMarker.length)}`;
  }
  return normalized.startsWith("/") ? `${basePath}${normalized}` : source;
}

export function GuideBlocks({
  anchorPrefix,
  basePath,
  blocks,
}: {
  anchorPrefix?: string;
  basePath: string;
  blocks: GuideBlock[];
}) {
  return blocks.map((block, index) => {
    if (block.type === "heading") {
      return (
        <h3 id={block.id} key={`${block.id}-${index}`}>
          {inlineContent(block.text, anchorPrefix, basePath)}
        </h3>
      );
    }

    if (block.type === "blockquote") {
      return <blockquote key={`blockquote-${index}`}>{inlineContent(block.text, anchorPrefix, basePath)}</blockquote>;
    }

    if (block.type === "code") {
      return (
        <pre className="prose-guide-code" key={`code-${index}`}>
          <code data-language={block.language}>{block.text}</code>
        </pre>
      );
    }

    if (block.type === "diagram") {
      return <GuideDiagram key={`diagram-${index}`} spec={block.spec} />;
    }

    if (block.type === "image") {
      const image = (
        // The guide image is a Markdown-authored static asset, served without an image optimizer.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt={block.alt}
          className="spectrum-image"
          key={`${block.source}-${index}`}
          src={publicAssetUrl(block.source, basePath)}
        />
      );
      return block.caption ? (
        <GuideFigure caption={block.caption} key={`${block.source}-${index}`}>{image}</GuideFigure>
      ) : image;
    }

    if (block.type === "list") {
      return (
        <ul className="spectrum-list" key={`list-${index}`}>
          {block.items.map((item) => (
            <li key={item}>{inlineContent(item, anchorPrefix, basePath)}</li>
          ))}
        </ul>
      );
    }

    if (block.type === "ordered-list") {
      return (
        <ol className="spectrum-list spectrum-ordered-list" key={`ordered-list-${index}`} start={block.start}>
          {block.items.map((item) => (
            <li key={item}>{inlineContent(item, anchorPrefix, basePath)}</li>
          ))}
        </ol>
      );
    }

    if (block.type === "table") {
      return (
        <GuideTableViewport
          ariaLabel={block.headers[0] ? `Data table beginning with ${block.headers[0]}` : undefined}
          className="spectrum-table-wrap"
          key={`table-${index}`}
        >
          <table className="spectrum-table">
            <thead>
              <tr>
                {block.headers.map((header) => (
                  <th key={header} scope="col">
                    {inlineContent(header, anchorPrefix, basePath)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={`row-${rowIndex}`}>
                  {row.map((cell, cellIndex) => (
                    <td key={`cell-${rowIndex}-${cellIndex}`}>
                      {inlineContent(cell, anchorPrefix, basePath)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </GuideTableViewport>
      );
    }

    return <p key={`paragraph-${index}`}>{inlineContent(block.text, anchorPrefix, basePath)}</p>;
  });
}
