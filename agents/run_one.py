import requests

BASE = "http://localhost:3001/tool"

def post(path, payload):
    r = requests.post(f"{BASE}/{path}", json=payload, timeout=30)
    r.raise_for_status()
    return r.json()

def has_testid(dom, testid):
    return any(e.get("testid") == testid for e in dom.get("elements", []))

if __name__ == "__main__":
    post("reset", {})
    post("navigate", {"url": "http://localhost:3000/search"})

    # Search "rl"
    post("type", {"testid": "search-input", "text": "rl"})
    post("click", {"testid": "search-submit"})

    dom = post("extract_dom", {})
    print("URL:", dom.get("url"))
    print("Found result-0:", has_testid(dom, "result-0") or has_testid(dom, "result-open-0"))

    # Open first result (choose one of these depending on your UI)
    if has_testid(dom, "result-open-0"):
        post("click", {"testid": "result-open-0"})
    else:
        post("click", {"testid": "result-0"})

    dom2 = post("extract_dom", {})
    print("After click URL:", dom2.get("url"))
    print("On item page:", has_testid(dom2, "item-title"))
