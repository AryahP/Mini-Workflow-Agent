import time
from agent.tasks import run_search_task
import requests

BASE = "http://localhost:3001/tool"

def post(path, payload):
    r = requests.post(f"{BASE}/{path}", json=payload, timeout=30)
    r.raise_for_status()
    return r.json()

def reset():
    post("reset", {})

if __name__ == "__main__":
    tasks = [
        ("search", run_search_task),
        # ("login", run_login_task),
    ]

    for name, fn in tasks:
        reset()
        start = time.time()
        ok, steps = fn(post)
        dur = time.time() - start
        print(f"{name:10} | success={ok} | steps={steps} | time={dur:.2f}s")
