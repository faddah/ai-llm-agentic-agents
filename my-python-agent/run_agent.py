"""
    Agent loop that runs a task using Claude and available tools.
"""
import anthropic

from run_tool import run_tool
from tools import TOOLS

client = anthropic.Anthropic()
SYSTEM_PROMPT = "You are a helpful assistant with access to tools."

def run_agent(task: str, max_turns: int = 15):
    """Run the agent loop until the model stops using tools or turns are exhausted."""
    messages = [{"role": "user", "content": task}]
    resp = None
    for _ in range(max_turns):
        resp = client.messages.create(
            model="claude-sonnet-5-5",
            max_tokens=4096,
            system=SYSTEM_PROMPT,
            tools=TOOLS,
            messages=messages,
        )
        messages.append({"role": "assistant", "content": resp.content})

        if resp.stop_reason != "tool_use":
            return resp  # model is done

        results = []
        for block in resp.content:
            if block.type == "tool_use":
                results.append({
                    "type": "tool_result",
                    "tool_use_id": block.id,
                    "content": run_tool(block.name, block.input),
                })
        messages.append({"role": "user", "content": results})
