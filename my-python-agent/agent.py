import sys

from run_agent import run_agent

def final_text(resp) -> str:
    return "".join(block.text for block in resp.content if block.type == "text")

if __name__ == "__main__":
    task = " ".join(sys.argv[1:]) or input("You: ")
    resp = run_agent(task)
    print(final_text(resp) if resp else "Hit the turn limit.")
