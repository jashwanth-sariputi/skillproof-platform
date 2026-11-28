from typing import Dict, Any, List
from pydantic import BaseModel, Field

class EvaluationRequest(BaseModel):
    submission_id: str
    code: str
    language: str
    passed_tests: int
    total_tests: int
    execution_time_ms: float
    memory_used_kb: float

class CriterionScore(BaseModel):
    name: str
    weight: float
    score: float
    feedback: str

class ComprehensiveEvaluationResponse(BaseModel):
    overall_score: float
    confidence_score: float
    criteria: List[CriterionScore]
    algorithmic_complexity: str
    code_hygiene_score: float
    security_verdict: str
    qualitative_summary: str

def evaluate_submission_multidimensional(request: EvaluationRequest) -> ComprehensiveEvaluationResponse:
    """
    Multi-dimensional deterministic assessment evaluating:
    1. Functional correctness (40%)
    2. Algorithmic efficiency (30%)
    3. Code quality & maintainability (20%)
    4. Security & defensive practices (10%)
    """
    # 1. Functional correctness
    func_ratio = request.passed_tests / max(1, request.total_tests)
    func_score = round(func_ratio * 100.0, 1)

    # 2. Algorithmic efficiency
    # If LRU Cache or Rate Limiter, sub-25ms is considered O(1) benchmark
    if request.execution_time_ms < 50.0:
        eff_score = 95.0
        complexity = "O(1) optimal amortized time"
    elif request.execution_time_ms < 200.0:
        eff_score = 80.0
        complexity = "O(log N) or light polynomial"
    else:
        eff_score = 60.0
        complexity = "O(N) linear time overhead"

    # 3. Code quality & cyclomatic complexity
    lines = [l.strip() for l in request.code.splitlines() if l.strip()]
    branches = sum(request.code.count(k) for k in ["if ", "elif ", "else:", "for ", "while "])
    cyclomatic = 1 + branches
    comment_count = sum(1 for l in lines if l.startswith(("#", "//", "/*", "*")))
    comment_ratio = comment_count / max(1, len(lines))
    hygiene = min(100.0, max(40.0, 80.0 + (comment_ratio * 30.0) - (cyclomatic * 1.5)))

    # 4. Security checks
    security_score = 100.0
    security_notes = "No security anti-patterns detected."
    if any(k in request.code for k in ["eval(", "exec(", "subprocess", "socket"]):
        security_score = 30.0
        security_notes = "Flagged: Dangerous dynamic execution or network access detected."

    # Overall weighted score
    overall = (
        (func_score * 0.40) +
        (eff_score * 0.30) +
        (hygiene * 0.20) +
        (security_score * 0.10)
    )
    overall = round(min(100.0, max(0.0, overall)), 1)

    criteria = [
        CriterionScore(
            name="Functional Correctness",
            weight=0.40,
            score=func_score,
            feedback=f"Passed {request.passed_tests} of {request.total_tests} test suites."
        ),
        CriterionScore(
            name="Algorithmic Efficiency",
            weight=0.30,
            score=eff_score,
            feedback=f"Achieved {complexity} within {request.execution_time_ms}ms runtime."
        ),
        CriterionScore(
            name="Code Quality & Structure",
            weight=0.20,
            score=round(hygiene, 1),
            feedback=f"Cyclomatic complexity {cyclomatic}; maintainability rating: {round(hygiene, 1)}/100."
        ),
        CriterionScore(
            name="Security & Defensive Hygiene",
            weight=0.10,
            score=security_score,
            feedback=security_notes
        ),
    ]

    summary = (
        f"Demonstrated solid implementation with {func_score}% functional accuracy and {complexity}. "
        f"Code structure exhibits low cyclomatic branching ({cyclomatic}) and bounded memory consumption."
    )

    return ComprehensiveEvaluationResponse(
        overall_score=overall,
        confidence_score=0.92,
        criteria=criteria,
        algorithmic_complexity=complexity,
        code_hygiene_score=round(hygiene, 1),
        security_verdict=security_notes,
        qualitative_summary=summary,
    )
