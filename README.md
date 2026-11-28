# SkillProof: AI-Powered Skill Verification & Talent Intelligence Platform

> **"A certificate says what someone completed. SkillProof demonstrates what someone can actually do."**

SkillProof is an advanced, research-oriented technical skill verification ecosystem designed to replace reliance on certificate inflation, buzzword-heavy resumes, and subjective self-reporting.

---

## 1. System Architecture

SkillProof is architected into four primary decoupled layers:

1. **Frontend Client (Next.js 15, TypeScript, Tailwind CSS, Monaco, React Flow)**
   - Role-specific portals for **Candidates**, **Recruiters**, **Admins**, and **Public Verifiers**.
   - Dark Navy design system (`#0A0F1D`) with high accessibility and clear visual hierarchy.
2. **Backend Gateway & Core API (NestJS, TypeScript, Prisma ORM, BullMQ)**
   - Modular micro-architecture handling Auth, Skill Ontologies, Assessments, Code Submissions, and Tamper-Proof Credential issuance.
   - OpenAPI/Swagger interactive documentation at `/api/docs`.
3. **AI & ESIE Research Microservice (FastAPI, Python 3.12+, scikit-learn, Tree-sitter)**
   - **Evidence-Based Skill Intelligence Engine (ESIE)**: Computes skill proficiency distributions, multi-source weighting, and statistical confidence intervals.
   - Code structure analysis, cyclomatic complexity, and AST hygiene checks.
   - Adaptive technical viva generation.
4. **Sandboxed Code Execution Infrastructure**
   - Disposable, resource-capped worker environments executing untrusted code against hidden and public test cases under strict CPU and memory quotas.

---

## 2. Directory Structure

```
skillproof-platform/
├── docker-compose.yml          # PostgreSQL, Redis, Backend, Frontend, AI-Service
├── package.json                # Root monorepo scripts
├── .env.example                # Unified environment variables template
├── backend/                    # NestJS Core API
│   ├── prisma/
│   │   ├── schema.prisma       # 28 normalized relational entities
│   │   └── seed.ts             # Realistic seed dataset (skills, graph, demo accounts)
│   ├── src/
│   │   ├── auth/               # JWT auth, BCrypt, RBAC roles guard, DTOs
│   │   ├── skills/             # Skill ontology & DAG graph endpoints
│   │   ├── challenges/         # Published challenges & test case engine
│   │   ├── prisma/             # Database connection lifecycle
│   │   ├── app.module.ts       # Root module aggregator
│   │   └── main.ts             # Swagger bootstrap, CORS, validation pipes
│   ├── package.json
│   └── tsconfig.json
├── frontend/                   # Next.js 15 App Router
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx      # Root layout with AuthProvider & Navbar
│   │   │   ├── page.tsx        # Hero landing page & ESIE live demonstration
│   │   │   ├── login/          # Fast demo preset login
│   │   │   ├── register/       # Role-aware registration (Candidate vs Recruiter)
│   │   │   ├── dashboard/      # Role-specific dashboard with ESIE metrics
│   │   │   ├── verify/         # Public Ed25519 credential verifier
│   │   │   └── globals.css     # Dark navy design tokens & glow styling
│   │   ├── components/         # Navbar, Footer, Reusable UI widgets
│   │   └── context/            # AuthContext (JWT session management)
│   ├── package.json
│   ├── tailwind.config.ts
│   └── tsconfig.json
└── ai-service/                 # FastAPI ESIE & Code Intelligence
    ├── main.py                 # FastAPI endpoints (/esie/calculate, /code/analyze)
    ├── esie_engine.py          # ESIE mathematical multi-source synthesis model
    ├── code_analyzer.py        # AST and cyclomatic complexity heuristics
    ├── requirements.txt
    └── Dockerfile
```

---

## 3. Quickstart & Installation

### Option A: Running with Docker Compose (Recommended)
```bash
# 1. Clone & prepare environment
cp .env.example .env

# 2. Start all services (PostgreSQL, Redis, AI Service, Backend, Frontend)
docker-compose up -d

# 3. Seed database
docker-compose exec backend npm run prisma:migrate
docker-compose exec backend npm run prisma:seed
```

### Option B: Local Development
```bash
# 1. AI Service (Python)
cd ai-service
pip install -r requirements.txt
uvicorn main:app --reload --port 8000

# 2. Backend (NestJS)
cd ../backend
npm install
npx prisma generate
npm run start:dev

# 3. Frontend (Next.js)
cd ../frontend
npm install
npm run dev
```

---

## 4. Default Demo Accounts

| Role | Email | Password | Primary Capabilities |
| :--- | :--- | :--- | :--- |
| **Candidate** | `candidate@skillproof.ai` | `CandidatePass123!` | Skill explorer, taking assessments, viva interview, public skill passport |
| **Recruiter** | `recruiter@skillproof.ai` | `RecruiterPass123!` | Candidate discovery, skill requirement filtering, verifying digital credentials |
| **Admin** | `admin@skillproof.ai` | `AdminPassword123!` | Catalogue management, audit logs, flagged submission moderation |

---

## 5. ESIE Research Formulation

The **Evidence-Based Skill Intelligence Engine (ESIE)** addresses the research question:
> *Can an evidence-based multi-source skill intelligence model estimate technical proficiency more reliably than conventional single-assessment evaluation?*

- **Proficiency Formula**:
  $$P(c, s) = \frac{\sum_{i=1}^N w_i \cdot r_i \cdot q_i \cdot S_i}{\sum_{i=1}^N w_i \cdot r_i \cdot q_i}$$
- **Recency Decay**: $r_i = e^{-\lambda \cdot \Delta t_i}$
- **Confidence Metric**: Measures source diversity, evidence quantity, and score consistency across coding challenges, GitHub repositories, and adaptive technical viva.
