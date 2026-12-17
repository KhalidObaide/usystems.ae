import { getTranslations } from "next-intl/server";
import { Fragment } from "react";
import { Term } from "./Term";

const MARK = /\[\[(\w+)(?:\|([^\]]+))?\]\]/g;

/**
 * Renders a content string. `[[trn]]` becomes the glossary term with its
 * plain meaning on tap or hover; `[[trn|text]]` uses custom wording.
 */
export async function Rich({ text }: { text: string }) {
  if (!text.includes("[[")) return <>{text}</>;
  const t = await getTranslations("glossary");
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(MARK)) {
    const [whole, key, label] = m;
    parts.push(text.slice(last, m.index));
    parts.push(
      <Term key={m.index} definition={t(`${key}.def`)}>
        {label ?? t(`${key}.term`)}
      </Term>,
    );
    last = (m.index ?? 0) + whole.length;
  }
  parts.push(text.slice(last));
  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>{p}</Fragment>
      ))}
    </>
  );
}

/** Strip glossary marks for places that need plain text (meta tags, JSON-LD). */
export function plain(text: string, term: (key: string) => string): string {
  return text.replace(MARK, (_m, key: string, label?: string) => label ?? term(key));
}
