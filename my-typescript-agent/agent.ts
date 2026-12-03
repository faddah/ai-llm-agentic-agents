import Anthropic from "@anthropic-ai/sdk";
import { runAgent } from "./run_agent";

function finalText(resp: Anthropic.Message): string {
  return resp.content
    .filter((b): b is Anthropic.TextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");
}

const task = process.argv.slice(2).join(" ");
const resp = await runAgent(task);
console.log(resp ? finalText(resp) : "Hit the turn limit.");
