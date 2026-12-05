"""Entry point: reads the task from the command line and prints the agent's response."""
import sys

from run_agent import run_agent, __version__

def final_text(message) -> str:
    """Extract and concatenate all text blocks from the response."""
    return "".join(block.text for block in message.content if block.type == "text")

def page_ages(web_results) -> dict:
    """Map each searched URL to its page_age (may be None)."""
    ages = {}
    for block in web_results:
        if isinstance(block.content, list):  # an error object isn't a list, so it's skipped
            for result in block.content:
                ages[result.url] = result.page_age
    return ages

def sources(message, web_results) -> list:
    """Unique cited sources, with title, URL, and date when available."""
    ages = page_ages(web_results)
    seen = {}
    for block in message.content:
        if block.type == "text":
            for cite in block.citations or []:
                if cite.url not in seen:
                    seen[cite.url] = {
                        "title": cite.title,
                        "url": cite.url,
                        "published": ages.get(cite.url) or "date not provided",
                    }
    return list(seen.values())

if __name__ == "__main__":
    if "--version" in sys.argv[1:]:
        print(f"my-python-agent {__version__}")
        sys.exit(0)

    task = " ".join(sys.argv[1:]) or input("You: ")
    resp, search_results = run_agent(task)

    if not resp:
        print("Hit the turn limit.")
    else:
        print(final_text(resp))
        srcs = sources(resp, search_results)
        if srcs:
            print("\nSources:")
            for i, s in enumerate(srcs, 1):
                print(f"{i}. {s['title']} ({s['published']})\n   {s['url']}")
