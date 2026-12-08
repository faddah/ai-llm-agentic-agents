"""
    Agent loop that runs a task using Claude and available tools.
"""
from datetime import date

import anthropic

from run_tool import run_tool
from tools import TOOLS

__version__ = "1.2.0"

client = anthropic.Anthropic()
# SYSTEM_PROMPT = "You are a helpful assistant with access to tools."
SYSTEM_PROMPT = (
    "You are a helpful assistant with access to tools. "
    f"Today's date is {date.today():%B %d, %Y}. "
    "For questions about news or recent events, "
    "use web_search rather than relying on "
    "your training data. Prefer reputable sources, mention publication dates, "
    "prefer recent sources (within past 30 days), and cite your sources."
)

def run_agent(task: str, max_turns: int = 15):
    """Run the agent loop until the model stops using tools or turns are exhausted.
    Returns (resp, search_results), where search_results is every
    web_search_tool_result block seen across all turns (including pause_turn ones).
    """
    messages = [{"role": "user", "content": task}]
    resp = None
    search_results = []
    for _ in range(max_turns):
        resp = client.messages.create(
            model="claude-sonnet-5-5",
            max_tokens=4096,
            system=SYSTEM_PROMPT,
            tools=TOOLS,
            messages=messages,
        )
        messages.append({"role": "assistant", "content": resp.content})
        search_results.extend(
            b for b in resp.content if b.type == "web_search_tool_result"
        )

        if resp.stop_reason == "pause_turn":
            continue  # server tool still working; re-send so the model can continue

        if resp.stop_reason != "tool_use":
            return resp, search_results  # model is done

        results = []
        for block in resp.content:
            if block.type == "tool_use":
                results.append({
                    "type": "tool_result",
                    "tool_use_id": block.id,
                    "content": run_tool(block.name, block.input),
                })
        messages.append({"role": "user", "content": results})

    return None, search_results  # hit the turn limit
