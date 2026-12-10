import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

/**
 * Небольшой парсер Markdown для статей рубрики «Заметки о языках».
 * Поддерживает: ## заголовки, абзацы, нумерованные и маркированные списки,
 * таблицы, **жирный**, *курсив* и [ссылки](url).
 */

export type MarkdownBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "ordered-list"; items: string[] }
  | { type: "unordered-list"; items: string[] }
  | { type: "table"; header: string[]; rows: string[][] };

export interface MarkdownSection {
  heading?: string;
  blocks: MarkdownBlock[];
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface ParsedNote {
  shortAnswer?: string;
  byline?: string;
  sections: MarkdownSection[];
  faq: FaqEntry[];
  faqHeading?: string;
}

const splitRow = (line: string) =>
  line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());

function parseBlocks(markdown: string): MarkdownBlock[] {
  const blocks: MarkdownBlock[] = [];
  for (const rawBlock of markdown.trim().split(/\n\s*\n/)) {
    const lines = rawBlock.split(/\r?\n/).map((line) => line.trimEnd()).filter((line) => line.trim());
    if (lines.length === 0) continue;
    const first = (lines[0] ?? "").trim();

    if (first.startsWith("## ")) {
      blocks.push({ type: "heading", text: first.slice(3).trim() });
      const rest = lines.slice(1).join(" ").trim();
      if (rest) blocks.push({ type: "paragraph", text: rest });
      continue;
    }

    if (lines.every((line) => line.trim().startsWith("|"))) {
      const [header = "", , ...rows] = lines;
      blocks.push({ type: "table", header: splitRow(header), rows: rows.map(splitRow) });
      continue;
    }

    if (lines.every((line) => /^\d+\.\s/.test(line.trim()))) {
      blocks.push({ type: "ordered-list", items: lines.map((line) => line.trim().replace(/^\d+\.\s+/, "")) });
      continue;
    }

    if (lines.every((line) => /^[-*]\s/.test(line.trim()))) {
      blocks.push({ type: "unordered-list", items: lines.map((line) => line.trim().replace(/^[-*]\s+/, "")) });
      continue;
    }

    blocks.push({ type: "paragraph", text: lines.map((line) => line.trim()).join("\n") });
  }
  return blocks;
}

const isFaqHeading = (heading?: string) => Boolean(heading && /^Частые вопросы/i.test(heading));

export function parseNote(markdown: string): ParsedNote {
  const blocks = parseBlocks(markdown);
  const result: ParsedNote = { sections: [], faq: [] };
  let current: MarkdownSection = { blocks: [] };

  for (const block of blocks) {
    if (block.type === "heading") {
      if (current.heading || current.blocks.length) result.sections.push(current);
      current = { heading: block.text, blocks: [] };
      continue;
    }

    if (!current.heading && block.type === "paragraph") {
      const shortAnswer = block.text.match(/^\*\*Короткий ответ:\*\*\s*([\s\S]+)$/);
      if (shortAnswer?.[1] && !result.shortAnswer) {
        const text = shortAnswer[1].replace(/\n/g, " ").trim();
        result.shortAnswer = text.charAt(0).toUpperCase() + text.slice(1);
        continue;
      }
      const byline = block.text.match(/^\*([^*][\s\S]*[^*])\*$/);
      if (byline?.[1] && !result.byline) {
        result.byline = byline[1];
        continue;
      }
    }

    if (isFaqHeading(current.heading) && block.type === "paragraph") {
      const faq = block.text.match(/^\*\*(.+?)\*\*\n([\s\S]+)$/);
      if (faq?.[1] && faq[2]) {
        result.faq.push({ question: faq[1].trim(), answer: faq[2].replace(/\n/g, " ").trim() });
        continue;
      }
    }

    current.blocks.push(block);
  }
  if (current.heading || current.blocks.length) result.sections.push(current);

  const faqHeading = result.sections.find((section) => isFaqHeading(section.heading))?.heading;
  if (faqHeading) result.faqHeading = faqHeading;
  return result;
}

/** Текст без Markdown-разметки — для JSON-LD. */
export const stripInline = (text: string) =>
  text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1");

export function renderInline(text: string, keyPrefix = "i"): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));
    const key = `${keyPrefix}-${index++}`;
    if (match[1] !== undefined) {
      nodes.push(<strong key={key}>{renderInline(match[1], key)}</strong>);
    } else if (match[2] !== undefined) {
      nodes.push(<em key={key}>{match[2]}</em>);
    } else {
      const href = match[4] ?? "#";
      nodes.push(
        href.startsWith("/") ? (
          <Link key={key} to={href as "/"}>
            {match[3]}
          </Link>
        ) : (
          <a key={key} href={href} target="_blank" rel="noreferrer">
            {match[3]}
          </a>
        ),
      );
    }
    lastIndex = pattern.lastIndex;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

export function MarkdownBlockView({ block, blockKey }: { block: MarkdownBlock; blockKey: string }) {
  switch (block.type) {
    case "paragraph":
      return <p>{renderInline(block.text.replace(/\n/g, " "), blockKey)}</p>;
    case "ordered-list":
      return (
        <ol>
          {block.items.map((item, index) => (
            <li key={`${blockKey}-${index}`}>{renderInline(item, `${blockKey}-${index}`)}</li>
          ))}
        </ol>
      );
    case "unordered-list":
      return (
        <ul>
          {block.items.map((item, index) => (
            <li key={`${blockKey}-${index}`}>{renderInline(item, `${blockKey}-${index}`)}</li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="note-table-wrap">
          <table>
            <thead>
              <tr>
                {block.header.map((cell, index) => (
                  <th key={`${blockKey}-h-${index}`} scope="col">
                    {renderInline(cell, `${blockKey}-h-${index}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={`${blockKey}-r-${rowIndex}`}>
                  {row.map((cell, cellIndex) => (
                    <td key={`${blockKey}-r-${rowIndex}-${cellIndex}`} data-label={block.header[cellIndex]}>
                      {renderInline(cell, `${blockKey}-r-${rowIndex}-${cellIndex}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
}
