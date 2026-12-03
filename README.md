# AI / LLM Agentic Agents

A small learning project that builds the same minimal **tool-using AI agent** twice: once in **Python** and once in **TypeScript**. Both talk to Claude through the Anthropic API.

Each agent is a terminal app. You give it a task on the command line. It sends the task to Claude, and if Claude asks to use a tool (for example, read a file), the agent runs that tool and sends the result back. This repeats until Claude gives a final answer or the turn limit (15) is reached.

```text
ai-llm-agentic-agents/
├── my-python-agent/        # Python version
│   ├── agent.py            # entry point: reads the task, prints the answer
│   ├── run_agent.py        # the agent loop (calls Claude, runs tools)
│   ├── run_tool.py         # executes tools
│   └── tools.py            # tool definitions given to Claude
└── my-typescript-agent/    # TypeScript version
    ├── agent.ts            # entry point: reads the task, prints the answer
    ├── run_agent.ts        # the agent loop (exports runAgent, runs nothing by itself)
    ├── run_tool.ts         # executes tools
    ├── tools.ts            # tool definitions given to Claude
    └── package.json
```

## What the agents can do

| Tool         | Python | TypeScript | What it does                                       |
| ------------ | :----: | :--------: | -------------------------------------------------- |
| `read_file`  |   ✅   |     ✅     | Reads a UTF-8 text file and returns its contents.  |
| `list_files` |   ✅   |     ❌     | Lists files and folders in a directory.            |

Both agents use the model `claude-sonnet-5-5`, set in `run_agent.py` and `run_agent.ts`. File paths are relative to the directory you launch the app from.

> **Note:** The entry point is `agent.py` or `agent.ts`. Running `run_agent.ts` or `run_agent.py` does nothing, because they only define the loop and never start it.

---

## 1. Get Claude API credits

The API is billed separately from a claude.ai chat subscription. You need a Console account with credits.

1. Go to the Anthropic Console at <https://console.anthropic.com> and sign in or create an account.
2. Open **Settings → Billing** (the exact menu label may differ slightly as the Console changes).
3. Click **Buy credits** (or **Add credits**), enter an amount, and add a payment method.
4. Confirm the purchase. Your balance appears on the Billing page.

A few dollars is plenty for this project. Each run of these agents costs a fraction of a cent.

## 2. Create an `ANTHROPIC_API_KEY`

1. In the Console, open **Settings → API Keys**.
2. Click **Create Key**, give it a name (for example `agentic-agents-dev`), and confirm.
3. **Copy the key immediately.** It starts with `sk-ant-` and is shown only once. If you lose it, delete it and create a new one.

Keep the key secret. Never paste it into source code, commit it to git, or share it in chat. If it leaks, revoke it in the Console and create a new one.

Both SDKs read the key from an environment variable named `ANTHROPIC_API_KEY`. If it is missing you will see an error like `Could not resolve authentication method`.

## 3. Provide the key to the apps

Pick one method per terminal session or project.

### Option A: Set it for the current terminal session

Works for both versions. Run this in the same terminal window you will use to start the app:

```bash
export ANTHROPIC_API_KEY="sk-ant-your-key-here"
```

The variable disappears when you close the terminal. To make it permanent, add that line to `~/.zshrc` (or `~/.bashrc`) and run `source ~/.zshrc`.

### Option B: Use a `.env` file

Create a file named `.env` in the folder of the version you are using, containing one line:

```dotenv
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

No quotes and no spaces around `=`. Make sure `.env` is listed in `.gitignore` so it is never committed. `my-typescript-agent/` already ignores it. Add the same entry for `my-python-agent/`, or add a root `.gitignore`.

**TypeScript:** Node loads the file when you pass `--env-file` (Node 20.6 or newer):

```bash
cd my-typescript-agent
npx tsx --env-file=.env agent.ts "your task"
```

**Python:** the code does not load `.env` files on its own. Either load the file into your shell first:

```bash
cd my-python-agent
set -a; source .env; set +a
python agent.py "your task"
```

Or install `python-dotenv` (`pip install python-dotenv`) and add these two lines at the top of `my-python-agent/run_agent.py`, before `anthropic.Anthropic()` is created:

```python
from dotenv import load_dotenv
load_dotenv()
```

---

## 4. Run the TypeScript version

Requirements: Node.js 20.6 or newer.

```bash
cd my-typescript-agent
npm install                      # first time only
export ANTHROPIC_API_KEY="sk-ant-..."   # or use --env-file=.env (see above)
npx tsx agent.ts "What is three times four?"
```

Use `agent.ts`, not `run_agent.ts`. The task is everything after the filename. If you pass no task, the API will reject the empty request, so always include one.

Try the file tool (paths are relative to where you run the command):

```bash
npx tsx agent.ts "Read package.json and tell me which dependencies it lists."
```

## 5. Run the Python version

Requirements: Python 3.9 or newer.

```bash
cd my-python-agent
python3 -m venv .venv            # first time only
source .venv/bin/activate
pip install anthropic            # first time only
export ANTHROPIC_API_KEY="sk-ant-..."   # or load a .env file (see above)
python agent.py "What is three times four?"
```

If you give no task on the command line, the Python app prompts you with `You:` and waits for input.

Try the file tools:

```bash
python agent.py "List the files in this directory, then read agent.py and summarize it."
```

Run `deactivate` when you are finished to leave the virtual environment.

---

## Troubleshooting

| Symptom | Cause and fix |
| ------- | ------------- |
| Only `npm notice` lines, no output | You ran `run_agent.ts`. Run `agent.ts` instead. |
| `Could not resolve authentication method` | `ANTHROPIC_API_KEY` is not set in this terminal. See section 3. |
| `401` / `authentication_error` | The key is wrong, revoked, or has stray quotes or spaces. Create a new one. |
| Credit balance too low | Add credits in the Console under Billing. See section 1. |
| `Error: ENOENT` / `No such file` from a tool | The path is relative to the directory you ran the app from. |
| Output says `Hit the turn limit.` | The agent used all 15 turns without finishing. Simplify the task. |
