import { readFile } from "node:fs/promises";

export async function runTool(name: string, args: any): Promise<string> {
  try {
    if (name === "read_file") return await readFile(args.path, "utf-8");
    return `Unknown tool: ${name}`;
  } catch (e) {
    return `Error: ${(e as Error).message}`;
  }
}
