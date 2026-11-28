from sandbox_runner import run_isolated_code, CodeExecutionRequest, TestCasePayload

code = """
class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.cache = {}

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        val = self.cache.pop(key)
        self.cache[key] = val
        return val

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.cache.pop(key)
        elif len(self.cache) >= self.capacity:
            oldest = next(iter(self.cache))
            del self.cache[oldest]
        self.cache[key] = value
"""

req = CodeExecutionRequest(
    code=code,
    language="python",
    test_cases=[
        TestCasePayload(
            id="tc1",
            input='{"capacity": 2, "ops": [["put", 1, 1], ["put", 2, 2], ["get", 1], ["put", 3, 3], ["get", 2]]}',
            expected="[null, null, 1, null, -1]",
            is_hidden=False,
        )
    ]
)

res = run_isolated_code(req)
print(f"Status: {res.status}, Passed: {res.passed_count}/{res.total_count}, Runtime: {res.overall_execution_time_ms}ms")
