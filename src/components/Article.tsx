import type { Block } from "@/lib/article";
import { SimClientLazy as SimClient } from "@/components/mdx-lazy";
import { diagrams } from "@/components/diagrams";
import { ArcCalcLazy as ArcCalc, RijCalcLazy as RijCalc } from "@/components/mdx-lazy";
import JogDemo from "@/components/lesson/JogDemo";
import { rich } from "@/components/Rich";
import { tableClass } from "@/lib/tableKind";
import CodeBlock from "@/components/CodeBlock";
import Wzor from "@/components/Wzor";
import { isProgram } from "@/lib/codeBlock";
export { rich };

export const slugify = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

export function tocItems(blocks: Block[]) {
  return blocks
    .filter((b): b is Extract<Block, { t: "h" }> => b.t === "h")
    .map((h) => ({ id: h.id ?? slugify(h.x), label: h.x }));
}

export function Toc({ blocks, sticky = false }: { blocks: Block[]; sticky?: boolean }) {
  const hs = blocks.filter((b): b is Extract<Block, { t: "h" }> => b.t === "h");
  if (hs.length < 3) return null;
  return (
    <nav className={`toc ${sticky ? "toc-sticky" : ""}`} aria-label="Spis treści artykułu">
      <span className="toc-title">W tym artykule</span>
      <ol>{hs.map((h) => <li key={h.x}><a href={`#${h.id ?? slugify(h.x)}`}>{h.x}</a></li>)}</ol>
    </nav>
  );
}

/** `mode` / `dialect` — kontekst lekcji: blok programu dostaje numery linii, kopiowanie i przycisk symulatora. */
export default function Article({ blocks, mode, dialect = "fanuc" }: { blocks: Block[]; mode?: "mill" | "lathe"; dialect?: "fanuc" | "sinumerik" }) {
  return (
    <div className="article grid gap-4">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h": return <h2 key={i} id={b.id ?? slugify(b.x)}>{b.x}</h2>;
          case "p": return <p key={i}>{rich(b.x)}</p>;
          case "ul": return <ul key={i}>{b.items.map((x, j) => <li key={j}>{rich(x)}</li>)}</ul>;
          case "ol": return <ol key={i}>{b.items.map((x, j) => <li key={j}>{rich(x)}</li>)}</ol>;
          case "note": return <div key={i} role="note" className={`note note-${b.kind}`}>{rich(b.x)}</div>;
          case "code": return (
            <figure key={i} className="grid gap-1">
              {mode && isProgram(b.x) ? <CodeBlock src={b.x} mode={mode} dialect={dialect} /> : <pre tabIndex={0} className="syntax">{b.x}</pre>}
              {b.caption && <figcaption className="cap">{rich(b.caption)}</figcaption>}
            </figure>
          );
          case "sim": return <figure key={i} className="grid gap-2">{b.caption && <figcaption className="cap">{rich(b.caption)}</figcaption>}<SimClient initial={b.src} mode={b.mode ?? "mill"} /></figure>;
          case "demo": return (
            <figure key={i} className="grid gap-2 demo-fig">
              {b.title && <figcaption className="demo-title">{rich(b.title)}</figcaption>}
              <SimClient initial={b.src} mode={b.mode ?? "mill"} showcase autoplay="wide" controls editable={false} />
              {b.caption && <figcaption className="cap">{rich(b.caption)}</figcaption>}
            </figure>
          );
          case "table": return (
            <figure key={i} className="grid gap-1">{b.caption && <figcaption className="cap">{rich(b.caption)}</figcaption>}<div className="overflow-x-auto"><table className={`code-table ${tableClass(b.head.length, b.rows)}`}>
              <thead><tr>{b.head.map((h) => <th key={h}>{rich(h)}</th>)}</tr></thead>
              <tbody>{b.rows.map((r, j) => <tr key={j}>{r.map((c, k2) => <td key={k2} data-label={(b.head[k2] ?? "").replace(/\*\*|`/g, "")}>{rich(c)}</td>)}</tr>)}</tbody>
            </table></div></figure>
          );
          case "diagram": return <div key={i}>{diagrams[b.id]?.()}</div>;
          case "wzor": return <Wzor key={i} f={b.f} legend={b.legend} caption={b.caption} kind={b.kind} />;
          case "widget": return b.id === "jog" ? <JogDemo key={i} /> : <div key={i} id="kalkulator-zamiany-r-i-j">{b.id === "arc" ? <ArcCalc /> : <RijCalc />}</div>;
          case "more": return (
            <details key={i} className="more">
              <summary>{rich(b.title)}</summary>
              <Article blocks={b.blocks} mode={mode} dialect={dialect} />
            </details>
          );
        }
      })}
    </div>
  );
}
