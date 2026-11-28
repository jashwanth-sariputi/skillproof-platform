from typing import Dict, Any, List
from pydantic import BaseModel, Field

class ChallengeGenerationRequest(BaseModel):
    skill_name: str
    difficulty: str = Field("INTERMEDIATE", description="BEGINNER, INTERMEDIATE, ADVANCED, EXPERT")
    domain_topic: str = Field("Algorithms & Data Structures", description="Subtopic or scenario")

class TestCaseModel(BaseModel):
    input: str
    expected: str
    is_hidden: bool
    explanation: str

class ChallengeGenerationResponse(BaseModel):
    title: str
    slug: str
    difficulty: str
    description: str
    constraints: List[str]
    starter_code: Dict[str, str]
    rubric: Dict[str, int]
    test_cases: List[TestCaseModel]

def generate_ai_challenge(request: ChallengeGenerationRequest) -> ChallengeGenerationResponse:
    """
    AI-powered technical challenge generator producing industry-realistic problem statements,
    starter templates across multiple languages, rubric criteria, and hidden test suites.
    """
    skill_lower = request.skill_name.lower()
    difficulty = request.difficulty.upper()

    if "distributed" in skill_lower or "system" in skill_lower:
        title = f"Design a Resilient Rate Limiter with Sliding Window Counter ({difficulty})"
        slug = f"sliding-window-rate-limiter-{difficulty.lower()}"
        description = (
            "Implement a high-throughput, memory-bounded Sliding Window Counter rate limiter. "
            "The system must track request timestamps within a moving time window and determine "
            "whether an incoming request from a specific client ID should be allowed or throttled (HTTP 429). "
            "Your solution must maintain strict amortized O(1) time complexity per check."
        )
        constraints = [
            "1 <= window_size_seconds <= 3600",
            "1 <= max_requests <= 1,000,000",
            "Client IDs are alphanumeric strings up to 64 characters.",
            "Memory complexity must not grow unbounded with timestamps outside the active window."
        ]
        starter_code = {
            "python": (
                "class RateLimiter:\n"
                "    def __init__(self, window_size: int, max_requests: int):\n"
                "        self.window_size = window_size\n"
                "        self.max_requests = max_requests\n"
                "\n"
                "    def allow_request(self, client_id: str, timestamp: int) -> bool:\n"
                "        # Return True if request is permitted, False if throttled\n"
                "        return True\n"
            ),
            "typescript": (
                "export class RateLimiter {\n"
                "  constructor(private windowSize: number, private maxRequests: number) {}\n"
                "\n"
                "  allowRequest(clientId: string, timestamp: number): boolean {\n"
                "    // Return true if request is permitted, false if throttled\n"
                "    return true;\n"
                "  }\n"
                "}\n"
            ),
            "javascript": (
                "class RateLimiter {\n"
                "  constructor(windowSize, maxRequests) {\n"
                "    this.windowSize = windowSize;\n"
                "    this.maxRequests = maxRequests;\n"
                "  }\n"
                "\n"
                "  allowRequest(clientId, timestamp) {\n"
                "    return true;\n"
                "  }\n"
                "}\n"
                "module.exports = { RateLimiter };\n"
            ),
        }
        test_cases = [
            TestCaseModel(
                input='{"window": 10, "max": 3, "requests": [["user1", 1], ["user1", 2], ["user1", 3], ["user1", 4]]}',
                expected="[true, true, true, false]",
                is_hidden=False,
                explanation="Fourth request at t=4 exceeds maximum limit of 3 requests within 10-second window."
            ),
            TestCaseModel(
                input='{"window": 10, "max": 2, "requests": [["user1", 1], ["user1", 12]]}',
                expected="[true, true]",
                is_hidden=False,
                explanation="Request at t=12 is outside previous 10s window and should be allowed."
            ),
            TestCaseModel(
                input='{"window": 60, "max": 5, "requests": [["userA", 1], ["userB", 2], ["userA", 3], ["userB", 4], ["userA", 5], ["userA", 6], ["userA", 7]]}',
                expected="[true, true, true, true, true, false, false]",
                is_hidden=True,
                explanation="Tests multi-tenant isolation: userB should not consume userA quota."
            ),
        ]
    else:
        title = f"Design an LRU Cache with O(1) Average Operations ({difficulty})"
        slug = f"lru-cache-operations-{difficulty.lower()}"
        description = (
            "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. "
            "Implement the LRUCache class with get(key) and put(key, value) operations in strict O(1) time complexity."
        )
        constraints = [
            "1 <= capacity <= 3000",
            "0 <= key <= 10000",
            "0 <= value <= 100000",
            "At most 200,000 calls will be made to get and put."
        ]
        starter_code = {
            "python": (
                "class LRUCache:\n"
                "    def __init__(self, capacity: int):\n"
                "        self.capacity = capacity\n"
                "\n"
                "    def get(self, key: int) -> int:\n"
                "        return -1\n"
                "\n"
                "    def put(self, key: int, value: int) -> None:\n"
                "        pass\n"
            ),
            "typescript": (
                "export class LRUCache {\n"
                "  constructor(private capacity: number) {}\n"
                "  get(key: number): number {\n"
                "    return -1;\n"
                "  }\n"
                "  put(key: number, value: number): void {}\n"
                "}\n"
            ),
            "javascript": (
                "class LRUCache {\n"
                "  constructor(capacity) {\n"
                "    this.capacity = capacity;\n"
                "  }\n"
                "  get(key) {\n"
                "    return -1;\n"
                "  }\n"
                "  put(key, value) {}\n"
                "}\n"
                "module.exports = { LRUCache };\n"
            ),
        }
        test_cases = [
            TestCaseModel(
                input='{"capacity": 2, "ops": [["put", 1, 1], ["put", 2, 2], ["get", 1], ["put", 3, 3], ["get", 2]]}',
                expected="[null, null, 1, null, -1]",
                is_hidden=False,
                explanation="Key 2 is evicted when key 3 is added because key 1 was accessed more recently."
            ),
            TestCaseModel(
                input='{"capacity": 1, "ops": [["put", 2, 1], ["get", 2], ["put", 3, 2], ["get", 2], ["get", 3]]}',
                expected="[null, 1, null, -1, 2]",
                is_hidden=True,
                explanation="Tests capacity=1 edge boundary condition."
            ),
        ]

    return ChallengeGenerationResponse(
        title=title,
        slug=slug,
        difficulty=difficulty,
        description=description,
        constraints=constraints,
        starter_code=starter_code,
        rubric={
            "correctness": 40,
            "asymptoticComplexity": 30,
            "memoryBoundedness": 20,
            "codeMaintainability": 10,
        },
        test_cases=test_cases,
    )
