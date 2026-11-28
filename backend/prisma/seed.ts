import { PrismaClient, Role, ChallengeDifficulty, EvidenceSourceType, CredentialStatus } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding SkillProof database...');

  // 1. Create Skills Ontology
  const python = await prisma.skill.upsert({
    where: { slug: 'python' },
    update: {},
    create: {
      name: 'Python',
      slug: 'python',
      category: 'Programming Languages',
      description: 'Core Python semantics, data structures, concurrency, and OOP patterns.',
    },
  });

  const typescript = await prisma.skill.upsert({
    where: { slug: 'typescript' },
    update: {},
    create: {
      name: 'TypeScript',
      slug: 'typescript',
      category: 'Programming Languages',
      description: 'Static typing, generics, utility types, and modern JavaScript runtime.',
    },
  });

  const algorithms = await prisma.skill.upsert({
    where: { slug: 'algorithms-data-structures' },
    update: {},
    create: {
      name: 'Algorithms & Data Structures',
      slug: 'algorithms-data-structures',
      category: 'Computer Science',
      description: 'Asymptotic complexity, dynamic programming, graph traversals, and trees.',
    },
  });

  const distributedSystems = await prisma.skill.upsert({
    where: { slug: 'distributed-systems' },
    update: {},
    create: {
      name: 'Distributed Systems',
      slug: 'distributed-systems',
      category: 'System Architecture',
      description: 'CAP theorem, consensus algorithms, horizontal scaling, and message queues.',
    },
  });

  // 2. Create Skill Relationships (DAG Graph)
  await prisma.skillRelationship.upsert({
    where: { parentId_childId: { parentId: algorithms.id, childId: distributedSystems.id } },
    update: {},
    create: {
      parentId: algorithms.id,
      childId: distributedSystems.id,
      type: 'PREREQUISITE',
      weight: 1.0,
    },
  });

  // 3. Create Admin User
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash('AdminPassword123!', salt);
  await prisma.user.upsert({
    where: { email: 'admin@skillproof.ai' },
    update: {},
    create: {
      email: 'admin@skillproof.ai',
      passwordHash,
      firstName: 'System',
      lastName: 'Administrator',
      role: Role.ADMIN,
      isEmailVerified: true,
    },
  });

  // 4. Create Demo Candidate
  const candidatePassword = await bcrypt.hash('CandidatePass123!', salt);
  const candidateUser = await prisma.user.upsert({
    where: { email: 'candidate@skillproof.ai' },
    update: {},
    create: {
      email: 'candidate@skillproof.ai',
      passwordHash: candidatePassword,
      firstName: 'Alex',
      lastName: 'Chen',
      role: Role.CANDIDATE,
      isEmailVerified: true,
      candidate: {
        create: {
          headline: 'Senior Full Stack & AI Engineer',
          bio: 'Passionate about distributed systems, resilient microservices, and evidence-backed skill verification.',
          githubUsername: 'alexchen-dev',
          careerGoals: ['Staff Software Engineer', 'AI Systems Architect'],
          targetSkills: ['TypeScript', 'Python', 'Distributed Systems'],
          profileComplete: 85,
        },
      },
    },
    include: { candidate: true },
  });

  // 5. Create Demo Recruiter & Company
  const recruiterPassword = await bcrypt.hash('RecruiterPass123!', salt);
  const company = await prisma.company.upsert({
    where: { id: 'acme-corp-uuid' },
    update: {},
    create: {
      id: 'acme-corp-uuid',
      name: 'Vanguard Tech Labs',
      domain: 'vanguardtech.io',
      website: 'https://vanguardtech.io',
      description: 'Leading frontier engineering team building high-throughput distributed infra.',
    },
  });

  await prisma.user.upsert({
    where: { email: 'recruiter@skillproof.ai' },
    update: {},
    create: {
      email: 'recruiter@skillproof.ai',
      passwordHash: recruiterPassword,
      firstName: 'Sarah',
      lastName: 'Connor',
      role: Role.RECRUITER,
      isEmailVerified: true,
      recruiter: {
        create: {
          title: 'Principal Technical Recruiter',
          department: 'Engineering Leadership',
          companyId: company.id,
        },
      },
    },
  });

  // 6. Create Challenges & Versions & Test Cases
  const lruChallenge = await prisma.challenge.upsert({
    where: { slug: 'lru-cache-implementation' },
    update: {},
    create: {
      title: 'Design an LRU Cache with O(1) Operations',
      slug: 'lru-cache-implementation',
      skillId: algorithms.id,
      difficulty: ChallengeDifficulty.INTERMEDIATE,
      description: 'Implement a Least Recently Used (LRU) cache supporting get(key) and put(key, value) in strict O(1) average time complexity.',
      isPublished: true,
      templateCode: {
        python: 'class LRUCache:\n    def __init__(self, capacity: int):\n        pass\n\n    def get(self, key: int) -> int:\n        return -1\n\n    def put(self, key: int, value: int) -> None:\n        pass\n',
        typescript: 'export class LRUCache {\n  constructor(capacity: number) {}\n  get(key: number): number {\n    return -1;\n  }\n  put(key: number, value: number): void {}\n}\n',
      },
      versions: {
        create: {
          version: 1,
          rubric: {
            correctness: 40,
            timeComplexity: 30,
            memoryEfficiency: 20,
            codeCleanliness: 10,
          },
          testCases: {
            create: [
              {
                input: '{"operations": ["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"], "args": [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]}',
                expected: '[null, null, null, 1, null, -1, null, -1, 3, 4]',
                isHidden: false,
                timeLimitMs: 1500,
              },
              {
                input: '{"operations": ["LRUCache", "get"], "args": [[1], [10]]}',
                expected: '[null, -1]',
                isHidden: true,
                timeLimitMs: 1000,
              },
            ],
          },
        },
      },
    },
  });

  // 7. Seed ESIE Skill Profile and Digital Credential for Alex Chen
  if (candidateUser.candidate) {
    const candidateId = candidateUser.candidate.id;

    // Skill Profile for Algorithms
    await prisma.skillProfile.upsert({
      where: { candidateId_skillId: { candidateId, skillId: algorithms.id } },
      update: {},
      create: {
        candidateId,
        skillId: algorithms.id,
        proficiencyScore: 88.5,
        confidenceScore: 0.92,
        evidenceCount: 4,
        historicalTrend: [
          { date: '2026-08-01', score: 72 },
          { date: '2026-09-15', score: 81 },
          { date: '2026-11-20', score: 88.5 },
        ],
      },
    });

    // Evidence records
    await prisma.skillEvidence.create({
      data: {
        candidateId,
        skillId: algorithms.id,
        sourceType: EvidenceSourceType.CODING_ASSESSMENT,
        score: 95.0,
        weight: 0.30,
        qualityRating: 0.95,
        explanationJson: {
          challenge: 'LRU Cache Implementation',
          passed: '2/2 tests passed in 4ms',
          complexity: 'Time O(1), Space O(capacity)',
        },
      },
    });

    // Verifiable Digital Credential
    await prisma.credential.upsert({
      where: { identifier: 'cred-alex-algorithms-2026' },
      update: {},
      create: {
        identifier: 'cred-alex-algorithms-2026',
        candidateId,
        title: 'Verified Competency in Algorithms & Data Structures',
        skillName: 'Algorithms & Data Structures',
        proficiencyLevel: 'Advanced',
        score: 88.5,
        confidence: 0.92,
        status: CredentialStatus.ISSUED,
        issuerDid: 'did:skillproof:mainnet:issuer-01',
        signature: 'ed25519:7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b',
        canonicalPayload: {
          recipientDid: `did:skillproof:candidate:${candidateId}`,
          skill: 'Algorithms & Data Structures',
          level: 'Advanced',
          score: 88.5,
          confidence: 0.92,
          issuedAt: new Date().toISOString(),
        },
      },
    });
  }

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
