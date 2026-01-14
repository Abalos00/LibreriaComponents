import { getHighlighter } from "shiki";

let highlighterPromise: ReturnType<typeof getHighlighter> | null = null;

export async function highlightCode(code: string, lang: string) {
  if (!highlighterPromise) {
    highlighterPromise = getHighlighter({
      themes: ["github-dark"],
      langs: ["tsx", "ts", "bash", "json"]
    });
  }

  const highlighter = await highlighterPromise;
  return highlighter.codeToHtml(code, {
    lang,
    theme: "github-dark"
  });
}
