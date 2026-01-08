import time
import sys
from pathlib import Path

# Add parent directory to path to import from agents
sys.path.insert(0, str(Path(__file__).parent.parent / "agents"))

import requests
from tasks import run_login_task, run_search_task

BASE_TOOL = "http://localhost:3001/tool"
BASE_URL = "http://localhost:3000"

def post(tool_name: str, body: dict):
    r = requests.post(f"{BASE_TOOL}/{tool_name}", json=body, timeout=30)
    r.raise_for_status()
    return r.json()

def run_one(name, fn):
    post("reset", {})
    t0 = time.time()
    ok, steps = fn(post, base_url=BASE_URL)
    dt = time.time() - t0
    return ok, steps, dt

if __name__ == "__main__":
    tasks = [
        ("login", run_login_task),
        ("search_open", run_search_task),
    ]

    print("task         success  steps  seconds")
    print("------------------------------------")
    for name, fn in tasks:
        ok, steps, dt = run_one(name, fn)
        print(f"{name:12} {str(ok):7} {steps:5} {dt:7.2f}")
