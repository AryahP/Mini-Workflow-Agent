import sys
import requests
from tasks import run_login_task, run_search_task

BASE_TOOL = "http://localhost:3001/tool"

def post(tool_name: str, body: dict):
    resp = requests.post(f"{BASE_TOOL}/{tool_name}", json=body, timeout=30)
    resp.raise_for_status()
    return resp.json()

TASKS = {
    "login": run_login_task,
    "search": run_search_task,
}

if __name__ == "__main__":
    task_name = sys.argv[1] if len(sys.argv) > 1 else "search"
    base_url = sys.argv[2] if len(sys.argv) > 2 else "http://localhost:3000"

    # reset closes the Playwright window; next navigate will reopen it
    post("reset", {})

    fn = TASKS.get(task_name)
    if fn is None:
        print(f"Unknown task '{task_name}'. Choose one of: {list(TASKS.keys())}")
        sys.exit(2)

    ok, steps = fn(post, base_url=base_url)
    print(f"{task_name}: success={ok} steps={steps}")
    sys.exit(0 if ok else 1)
