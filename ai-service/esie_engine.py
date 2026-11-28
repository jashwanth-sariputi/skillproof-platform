import math
from typing import List, Dict, Any
from pydantic import BaseModel, Field

class EvidenceItem(BaseModel):
    source_type: str  # CODING_ASSESSMENT, PROJECT_EVALUATION, GITHUB_ANALYSIS, AI_VIVA, CODE_QUALITY
    score: float = Field(..., ge=0, le=100)
    weight: float = Field(1.0, ge=0.1, le=5.0)
    quality_rating: float = Field(0.8, ge=0.1, le=1.0)
    days_ago: float = Field(0.0, ge=0)

class ESIECalculationRequest(BaseModel):
    skill_slug: str
    evidences: List[EvidenceItem]
    decay_lambda: float = Field(0.0019, description="Recency decay coefficient (approx 1-year half-life)")

class ESIECalculationResponse(BaseModel):
    skill_slug: str
    proficiency_score: float
    confidence_score: float
    evidence_count: int
    source_breakdown: Dict[str, Any]
    explanation: str

# Default category baseline weights
CATEGORY_WEIGHTS = {
    "CODING_ASSESSMENT": 0.30,
    "PROJECT_EVALUATION": 0.30,
    "AI_VIVA": 0.25,
    "CODE_QUALITY": 0.15,
    "GITHUB_ANALYSIS": 0.20,
}

def calculate_esie(request: ESIECalculationRequest) -> ESIECalculationResponse:
    """
    Evidence-Based Skill Intelligence Engine (ESIE) Research Calculation
    Computes proficiency distribution and confidence score across heterogeneous sources.
    Handles missing evidence gracefully without penalizing candidates with an automatic zero.
    """
    if not request.evidences:
        return ESIECalculationResponse(
            skill_slug=request.skill_slug,
            proficiency_score=0.0,
            confidence_score=0.0,
            evidence_count=0,
            source_breakdown={},
            explanation="No evidence recorded yet for this skill.",
        )

    weighted_sum = 0.0
    weight_denominator = 0.0
    observed_scores = []
    source_counts = {}

    for ev in request.evidences:
        cat_base_weight = CATEGORY_WEIGHTS.get(ev.source_type, 0.20)
        # Recency decay: r = e^(-lambda * delta_t)
        recency = math.exp(-request.decay_lambda * ev.days_ago)
        # Effective weight: w = cat_weight * item_weight * quality * recency
        effective_w = cat_base_weight * ev.weight * ev.quality_rating * recency

        weighted_sum += ev.score * effective_w
        weight_denominator += effective_w
        observed_scores.append(ev.score)
        source_counts[ev.source_type] = source_counts.get(ev.source_type, 0) + 1

    # 1. Calculated proficiency estimate
    proficiency = (weighted_sum / weight_denominator) if weight_denominator > 0 else 0.0
    proficiency = round(min(100.0, max(0.0, proficiency)), 2)

    # 2. Confidence Calculation
    # Measures source diversity, evidence quantity, and score consistency (variance)
    distinct_sources = len(source_counts.keys())
    diversity_factor = min(1.0, math.sqrt(distinct_sources / 4.0))

    # Variance / Consistency factor
    if len(observed_scores) > 1:
        mean_score = sum(observed_scores) / len(observed_scores)
        variance = sum((s - mean_score) ** 2 for s in observed_scores) / len(observed_scores)
        std_dev = math.sqrt(variance)
        consistency_factor = max(0.5, 1.0 - (std_dev / 60.0))
    else:
        consistency_factor = 0.7  # Single sample penalty

    # Depth factor
    depth_factor = min(1.0, len(request.evidences) / 5.0)

    confidence = round(diversity_factor * consistency_factor * (0.4 + 0.6 * depth_factor), 2)
    confidence = min(1.0, max(0.1, confidence))

    explanation = (
        f"Verified proficiency of {proficiency}% derived from {len(request.evidences)} multi-source evidence points "
        f"across {distinct_sources} distinct evaluation channels with {int(confidence * 100)}% measurement confidence."
    )

    return ESIECalculationResponse(
        skill_slug=request.skill_slug,
        proficiency_score=proficiency,
        confidence_score=confidence,
        evidence_count=len(request.evidences),
        source_breakdown=source_counts,
        explanation=explanation,
    )
