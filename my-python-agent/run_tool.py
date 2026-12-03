"""Tool execution logic for the agent."""
import os

def run_tool(name: str, args: dict) -> str:
    """Execute a named tool with the given arguments and return the result as a string."""
    try:
        if name == "read_file":
            with open(args["path"], encoding="utf-8") as f:
                return f.read()
        if name == "list_files":
            with os.scandir(args["path"]) as entries:
                return "\n".join(sorted(e.name + ("/" if e.is_dir() else "") for e in entries))
        return f"Unknown tool: {name}"
    except (OSError, KeyError, ValueError) as e:
        return f"Error: {e}"
