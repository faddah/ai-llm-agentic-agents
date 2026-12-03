import Anthropic from "@anthropic-ai/sdk";
export const TOOLS: Anthropic.Tool[] = [{
  name: "read_file",
  description: "Read a UTF-8 text file and return its contents.",
  input_schema: {
    type: "object",
    properties: { path: { type: "string", description: "Relative file path" } },
    required: ["path"],
  },
}];
