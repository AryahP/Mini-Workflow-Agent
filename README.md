# AgenticAI - Browser Automation Evaluation

An end-to-end system for evaluating browser automation agents using a controlled Next.js web application.

## Architecture

```
MiniWeb (Next.js)  <-- controlled by -->  browser/ (Playwright tool server)  <-- called by -->  agent/
```

**Components:**
- **my-app/** - Next.js web application with login, search, and other pages
- **browser/** - Playwright-based tool server exposing browser automation APIs
- **agent/** - Task implementations (login, search, etc.)
- **eval/** - Evaluation harness for benchmarking agent performance

## Browser Tools

The `browser/` server exposes the following tools via HTTP API (port 3001):

- **navigate** - Navigate to a URL
- **extract_dom** - Extract DOM snapshot with testids
- **type** - Type text into an element (by testid)
- **click** - Click an element (by testid)
- **reset** - Close browser and reset state

## How to Run

### Start all services:

**Terminal 1 - Web Application:**
```bash
cd my-app
npm run dev
```
The web app will run on http://localhost:3000

**Terminal 2 - Browser Tool Server:**
```bash
cd browser
npm run dev
```
The tool server will run on http://localhost:3001

**Terminal 3 - Run Evaluation:**
```bash
python eval/run_eval.py
```

### Run Individual Tasks:

```bash
# From agents/ directory
python run_task.py login
python run_task.py search
```

## Web Application

The Next.js app includes the following pages:
- `/` - Home page with navigation
- `/login` - Login form (redirects to home after login)
- `/dashboard` - Dashboard with statistics
- `/search` - Search interface with results
- `/settings` - Settings page with dark mode toggle
- `/feedback` - Feedback form
- `/item/[id]` - Item detail pages

All interactive elements have `data-testid` attributes for reliable automation.

## Evaluation Results

Example output from `eval/run_eval.py`:

```
task         success  steps  seconds
------------------------------------
login             True     5    1.31
search_open       True     7    1.80
```

## Development

### Project Structure

```
AgenticAI/
├── my-app/          # Next.js web application
│   ├── app/         # App router pages
│   └── package.json
├── browser/         # Playwright tool server
│   ├── server.ts    # HTTP API endpoints
│   └── package.json
├── agent/           # Task implementations
│   ├── tasks.py     # Task functions
│   └── run_task.py  # Task runner
└── eval/            # Evaluation harness
    └── run_eval.py  # Benchmark runner
```

### Adding New Tasks

1. Add task function to `agent/tasks.py`:
```python
def run_new_task(post, base_url="http://localhost:3000"):
    steps = 0
    # ... implement task ...
    return success, steps
```

2. Register in `agent/run_task.py`:
```python
TASKS = {
    "login": run_login_task,
    "search": run_search_task,
    "new_task": run_new_task,  # Add here
}
```

3. Add to eval in `eval/run_eval.py`:
```python
tasks = [
    ("login", run_login_task),
    ("search_open", run_search_task),
    ("new_task", run_new_task),  # Add here
]
```

## Requirements

- Node.js (for Next.js and Playwright server)
- Python 3.8+ (for agent tasks)
- Python packages: `requests`
