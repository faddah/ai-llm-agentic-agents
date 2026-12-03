import Anthropic from "@anthropic-ai/sdk";
import { TOOLS } from "./tools";
import { runTool } from "./run_tool";

const client = new Anthropic();
const SYSTEM_PROMPT = "You are a helpful assistant with access to tools.";

export async function runAgent(task: string, maxTurns = 15) {
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: task }];

  for (let i = 0; i < maxTurns; i++) {
    const resp = await client.messages.create({
      model: "claude-sonnet-5-5",
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      tools: TOOLS,
      messages,
    });
    messages.push({ role: "assistant", content: resp.content });

    if (resp.stop_reason !== "tool_use") return resp;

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
}



