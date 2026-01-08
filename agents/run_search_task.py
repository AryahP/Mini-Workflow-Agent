# DEPRECATED: Use run_task.py instead
# Example: python run_task.py search

import requests
import sys
from tasks import run_search_task

def post(tool_name: str, body: dict):
    """Helper to POST to browser server."""
    resp = requests.post(f"http://localhost:3001/tool/{tool_name}", json=body, timeout=10)
    resp.raise_for_status()
    return resp.json()

if __name__ == "__main__":
    base_url = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000"
    
    print(f"Running search task on {base_url}...")
    success, steps = run_search_task(post, base_url)
    
    print(f"Success: {success}, Steps: {steps}")
    sys.exit(0 if success else 1)

