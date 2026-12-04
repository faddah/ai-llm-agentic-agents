import Anthropic from "@anthropic-ai/sdk";
import { runAgent } from "./run_agent";

function finalText(resp: Anthropic.Message): string {
  return resp.content
    .filter((b): b is Anthropic.TextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");
}

/** Map each searched URL to its page_age (may be null). */
function pageAges(
  searchResults: Anthropic.WebSearchToolResultBlock[],
): Map<string, string | null> {
  const ages = new Map<string, string | null>();
  for (const block of searchResults) {
    if (Array.isArray(block.content)) { // an error object isn't an array, so it's skipped
      for (const r of block.content) ages.set(r.url, r.page_age);
    }
  }
  return ages;
}

interface Source {
  title: string | null;
  url: string;
  published: string;
}

/** Unique cited sources, with title, URL, and date when available. */
function sources(
  resp: Anthropic.Message,
  searchResults: Anthropic.WebSearchToolResultBlock[],
): Source[] {
  const ages = pageAges(searchResults);
  const seen = new Map<string, Source>();
  for (const block of resp.content) {
    if (block.type !== "text") continue;
    for (const cite of block.citations ?? []) {
      if (cite.type !== "web_search_result_location") continue;
      if (!seen.has(cite.url)) {
        seen.set(cite.url, {
          title: cite.title,
          url: cite.url,
          published: ages.get(cite.url) ?? "date not provided",
        });
      }
    }
  }
  return [...seen.values()];
}

const task = process.argv.slice(2).join(" ");
const { resp, searchResults } = await runAgent(task);

if (!resp) {
  console.log("Hit the turn limit.");
} else {
  console.log(finalText(resp));
  const srcs = sources(resp, searchResults);
  if (srcs.length) {
    console.log("\nSources:");
    srcs.forEach((s, i) => {
      console.log(`${i + 1}. ${s.title} (${s.published})\n   ${s.url}`);
    });
  }
}
