import Anthropic from "@anthropic-ai/sdk";
import { TOOLS } from "./tools";
import { runTool } from "./run_tool";

const client = new Anthropic();

const today = new Date().toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

const SYSTEM_PROMPT = 
  "You are a helpful assistant with access to tools. " +
  `Today's date is ${today}. ` +
  "For questions about news or recent events, " +
  "use web_search rather than relying on " +
  "your training data. Prefer reputable sources, mention publication dates, " +
  "prefer recent sources (within past 30 days), and cite your sources.";

export interface AgentResult {
  resp: Anthropic.Message | null; // null if the turn limit was hit
  searchResults: Anthropic.WebSearchToolResultBlock[];
}

export async function runAgent(task: string, maxTurns = 15): Promise<AgentResult> {
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: task }];
  const searchResults: Anthropic.WebSearchToolResultBlock[] = [];

  for (let i = 0; i < maxTurns; i++) {
    const resp = await client.messages.create({
      model: "claude-sonnet-5-5",
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      tools: TOOLS,
      messages,
    });
    messages.push({ role: "assistant", content: resp.content });

    for (const block of resp.content) {
      if (block.type === "web_search_tool_result") searchResults.push(block);
    }

    if (resp.stop_reason === "pause_turn") continue; // server tool still working; re-send

    if (resp.stop_reason !== "tool_use") return { resp, searchResults };

    const results: Anthropic.ToolResultBlockParam[] = [];
    for (const block of resp.content) {
      if (block.type === "tool_use") {
        results.push({
          type: "tool_result",
          tool_use_id: block.id,
          content: await runTool(block.name, block.input),
        });
      }
    }
    messages.push({ role: "user", content: results });
  }

  return { resp: null, searchResults }; // hit the turn limit
}



