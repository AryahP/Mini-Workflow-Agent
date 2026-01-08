import time

def has_testid(dom, testid: str) -> bool:
    return any(e.get("testid") == testid for e in dom.get("elements", []))


def run_login_task(post, base_url="http://localhost:3000"):
    """
    Login task: navigate to login page, enter credentials, submit, verify dashboard.
    Returns: (success: bool, steps: int)
    """
    steps = 0

    post("navigate", {"url": f"{base_url}/login"}); steps += 1
    post("type", {"testid": "email-input", "text": "test@miniweb.com"}); steps += 1
    post("type", {"testid": "password-input", "text": "password123"}); steps += 1
    post("click", {"testid": "login-button"}); steps += 1

    # Verify: poll a few times in case render/redirect is async
    for _ in range(10):
        dom = post("extract_dom", {}); steps += 1
        if has_testid(dom, "home-title") or has_testid(dom, "dashboard-title"):
            return True, steps
        time.sleep(0.2)

    return False, steps


def run_search_task(post, base_url="http://localhost:3000"):
    """
    Search task: navigate to search, enter query, submit, click first result, verify item page.
    Returns: (success: bool, steps: int)
    """
    steps = 0

    post("navigate", {"url": f"{base_url}/search"}); steps += 1
    post("type", {"testid": "search-input", "text": "rl"}); steps += 1
    post("click", {"testid": "search-submit"}); steps += 1

    # Wait for results to render
    dom = None
    for _ in range(15):
        dom = post("extract_dom", {}); steps += 1
        if has_testid(dom, "result-open-0") or has_testid(dom, "result-0"):
            break
        time.sleep(0.2)

    if dom is None or not (has_testid(dom, "result-open-0") or has_testid(dom, "result-0")):
        return False, steps

    # Click first result
    if has_testid(dom, "result-open-0"):
        post("click", {"testid": "result-open-0"}); steps += 1
    else:
        post("click", {"testid": "result-0"}); steps += 1

    # Verify item page
    for _ in range(10):
        dom2 = post("extract_dom", {}); steps += 1
        if ("/item/" in dom2.get("url", "")) and has_testid(dom2, "item-title"):
            return True, steps
        time.sleep(0.2)

    return False, steps


