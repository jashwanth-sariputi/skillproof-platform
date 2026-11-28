import re
from typing import Dict, Any

def analyze_source_code(code: str, language: str) -> Dict[str, Any]:
    """
    Source code structural analysis, cyclomatic complexity approximation, and code hygiene metrics.
    """
    lines = code.splitlines()
    total_lines = len(lines)
    blank_lines = sum(1 for line in lines if not line.strip())
    comment_lines = sum(1 for line in lines if line.strip().startswith(("#", "//", "/*", "*")))
    code_lines = total_lines - blank_lines - comment_lines

    # Simple branch-based cyclomatic complexity heuristic
    branch_keywords = ["if ", "else ", "elif ", "for ", "while ", "case ", "catch ", "switch "]
    complexity = 1 + sum(code.count(kw) for kw in branch_keywords)

    # Maintainability index approximation
    comment_ratio = comment_lines / max(1, code_lines)
    hygiene_score = min(100.0, max(20.0, 70.0 + (comment_ratio * 40.0) - (complexity * 1.5)))

    security_checks = []
    if "eval(" in code or "exec(" in code:
        security_checks.append("Flagged: Dynamic execution (eval/exec) detected.")
    if re.search(r"password\s*=\s*['\"][^'\"]+['\"]", code, re.IGNORECASE):
        security_checks.append("Flagged: Possible hardcoded credential detected.")

    return {
        "language": language,
        "metrics": {
            "total_lines": total_lines,
            "code_lines": code_lines,
            "comment_lines": comment_lines,
            "cyclomatic_complexity": complexity,
            "hygiene_score": round(hygiene_score, 1),
        },
        "security_flags": security_checks,
        "is_safe": len(security_checks) == 0,
    }
