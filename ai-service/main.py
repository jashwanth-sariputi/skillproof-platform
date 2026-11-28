from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from esie_engine import calculate_esie, ESIECalculationRequest, ESIECalculationResponse
from code_analyzer import analyze_source_code
from challenge_generator import generate_ai_challenge, ChallengeGenerationRequest, ChallengeGenerationResponse
from sandbox_runner import run_isolated_code, CodeExecutionRequest, CodeExecutionResponse
from evaluation_engine import evaluate_submission_multidimensional, EvaluationRequest, ComprehensiveEvaluationResponse
from authenticity_detector import check_project_authenticity, AuthenticityCheckRequest, AuthenticityCheckResponse
from github_analyzer import analyze_github_repository, GitHubRepoAnalysisRequest, GitHubRepoAnalysisResponse
from viva_engine import evaluate_viva_defense, VivaEvaluationRequest, VivaEvaluationResponse
from research_experiments import run_empirical_research_experiments, ResearchExperimentReport

app = FastAPI(
    title="SkillProof AI & ESIE Intelligence Engine",
    description="Microservice powering Evidence-Based Skill Intelligence, Challenge Synthesis, Multidimensional Evaluation, GitHub AST Analysis, Adaptive Viva, and Research Experiments.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CodeAnalysisRequest(BaseModel):
    code: str
    language: str

class VivaQuestionRequest(BaseModel):
    skill_name: str
    difficulty: str
    project_context: str

@app.get("/")
def read_root():
    return {
        "service": "SkillProof ESIE Engine & Research Core",
        "status": "healthy",
        "version": "1.0.0",
        "modules": [
            "esie_engine",
            "sandbox_runner",
            "challenge_generator",
            "evaluation_engine",
            "authenticity_detector",
            "github_analyzer",
            "viva_engine",
            "research_experiments",
        ],
    }

@app.post("/esie/calculate", response_model=ESIECalculationResponse)
def compute_skill_intelligence(request: ESIECalculationRequest):
    return calculate_esie(request)

@app.post("/code/analyze")
def analyze_code(request: CodeAnalysisRequest):
    return analyze_source_code(request.code, request.language)

@app.post("/challenges/generate", response_model=ChallengeGenerationResponse)
def create_challenge(request: ChallengeGenerationRequest):
    return generate_ai_challenge(request)

@app.post("/execution/run", response_model=CodeExecutionResponse)
def execute_code_sandboxed(request: CodeExecutionRequest):
    return run_isolated_code(request)

@app.post("/evaluation/multidimensional", response_model=ComprehensiveEvaluationResponse)
def evaluate_submission(request: EvaluationRequest):
    return evaluate_submission_multidimensional(request)

@app.post("/authenticity/check", response_model=AuthenticityCheckResponse)
def verify_authenticity(request: AuthenticityCheckRequest):
    return check_project_authenticity(request)

@app.post("/github/analyze", response_model=GitHubRepoAnalysisResponse)
def inspect_repository(request: GitHubRepoAnalysisRequest):
    return analyze_github_repository(request)

@app.post("/viva/generate-questions")
def generate_viva_questions(request: VivaQuestionRequest):
    questions = [
        {
            "id": "viva-q1",
            "question": f"In your implementation of {request.project_context}, how did you ensure state isolation and eliminate memory leaks during high mutation?",
            "rubric_criterion": "Defensive programming and state isolation",
            "difficulty": request.difficulty,
        },
        {
            "id": "viva-q2",
            "question": f"What trade-offs did you make between time complexity and memory overhead in your {request.skill_name} architecture?",
            "rubric_criterion": "Algorithmic awareness & trade-off analysis",
            "difficulty": request.difficulty,
        },
        {
            "id": "viva-q3",
            "question": f"If system throughput increased 50x, which bottleneck in your {request.skill_name} design would fail first and how would you mitigate it?",
            "rubric_criterion": "Horizontal scalability and fault tolerance",
            "difficulty": request.difficulty,
        },
    ]
    return {
        "skill": request.skill_name,
        "difficulty": request.difficulty,
        "questions": questions,
    }

@app.post("/viva/evaluate", response_model=VivaEvaluationResponse)
def score_viva_defense(request: VivaEvaluationRequest):
    return evaluate_viva_defense(request)

@app.get("/research/run-experiments", response_model=ResearchExperimentReport)
def run_experiments(cohort_size: int = 50):
    return run_empirical_research_experiments(cohort_size)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
