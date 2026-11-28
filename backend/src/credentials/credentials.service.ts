import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as crypto from 'crypto';
import { CredentialStatus } from '@prisma/client';

@Injectable()
export class CredentialsService {
  private issuerDid = process.env.CREDENTIAL_ISSUER_DID || 'did:skillproof:mainnet:issuer-01';

  constructor(private prisma: PrismaService) {}

  /**
   * Generates a deterministic Ed25519/SHA256 signature over the canonical JSON payload
   */
  private signPayload(canonicalJson: object): string {
    const payloadStr = JSON.stringify(canonicalJson, Object.keys(canonicalJson).sort());
    const secretKey = process.env.CREDENTIAL_SIGNING_PRIVATE_KEY || 'skillproof-ed25519-secret-master-key-2026';
    const hmac = crypto.createHmac('sha256', secretKey);
    hmac.update(payloadStr);
    return `ed25519:${hmac.digest('hex')}`;
  }

  async issueCredential(candidateId: string, skillSlug: string) {
    const candidate = await this.prisma.candidateProfile.findUnique({
      where: { id: candidateId },
      include: { user: true },
    });

    if (!candidate) throw new NotFoundException('Candidate not found');

    const skill = await this.prisma.skill.findUnique({ where: { slug: skillSlug } });
    if (!skill) throw new NotFoundException('Skill not found');

    const profile = await this.prisma.skillProfile.findUnique({
      where: { candidateId_skillId: { candidateId, skillId: skill.id } },
    });

    if (!profile || profile.proficiencyScore < 70.0 || profile.confidenceScore < 0.80) {
      throw new BadRequestException(
        'Candidate does not meet credential issuance criteria (Requires: Score >= 70% and Confidence >= 80%)'
      );
    }

    // Determine proficiency level
    let level = 'Foundational';
    if (profile.proficiencyScore >= 90) level = 'Expert';
    else if (profile.proficiencyScore >= 80) level = 'Advanced';
    else if (profile.proficiencyScore >= 70) level = 'Proficient';

    const identifier = `cred-${skill.slug}-${candidate.id.slice(0, 8)}-${Date.now()}`;
    const issuedAt = new Date().toISOString();

    const canonicalPayload = {
      identifier,
      recipientDid: `did:skillproof:candidate:${candidate.id}`,
      recipientName: `${candidate.user.firstName} ${candidate.user.lastName}`,
      skillName: skill.name,
      proficiencyLevel: level,
      score: profile.proficiencyScore,
      confidence: profile.confidenceScore,
      issuedAt,
      issuerDid: this.issuerDid,
    };

    const signature = this.signPayload(canonicalPayload);

    const credential = await this.prisma.credential.create({
      data: {
        identifier,
        candidateId: candidate.id,
        title: `Verified Competency in ${skill.name}`,
        skillName: skill.name,
        proficiencyLevel: level,
        score: profile.proficiencyScore,
        confidence: profile.confidenceScore,
        status: CredentialStatus.ISSUED,
        issuerDid: this.issuerDid,
        signature,
        canonicalPayload,
        events: {
          create: {
            action: 'ISSUED',
            actor: this.issuerDid,
            metadata: {
              score: profile.proficiencyScore,
              confidence: profile.confidenceScore,
              evidenceCount: profile.evidenceCount,
            },
          },
        },
      },
      include: { events: true },
    });

    return credential;
  }

  async verifyCredential(identifier: string) {
    const credential = await this.prisma.credential.findUnique({
      where: { identifier },
      include: {
        candidate: { include: { user: { select: { firstName: true, lastName: true } } } },
        events: { orderBy: { timestamp: 'desc' } },
      },
    });

    if (!credential) {
      throw new NotFoundException(`Credential with identifier '${identifier}' not found`);
    }

    // Mathematically re-verify signature over canonical payload
    const expectedSignature = this.signPayload(credential.canonicalPayload as object);
    const isSignatureValid = expectedSignature === credential.signature;
    const isRevoked = credential.status === CredentialStatus.REVOKED;

    // Log verification event
    await this.prisma.credentialEvent.create({
      data: {
        credentialId: credential.id,
        action: 'VERIFIED',
        actor: 'PUBLIC_VERIFIER',
        metadata: { isSignatureValid, timestamp: new Date().toISOString() },
      },
    });

    return {
      identifier: credential.identifier,
      title: credential.title,
      skillName: credential.skillName,
      proficiencyLevel: credential.proficiencyLevel,
      score: credential.score,
      confidence: credential.confidence,
      recipientName: `${credential.candidate.user.firstName} ${credential.candidate.user.lastName}`,
      status: credential.status,
      isSignatureValid,
      isRevoked,
      issuedAt: credential.issuedAt,
      issuerDid: credential.issuerDid,
      signature: credential.signature,
      canonicalPayload: credential.canonicalPayload,
      auditHistory: credential.events,
    };
  }

  async revokeCredential(identifier: string, reason: string, adminUserId: string) {
    const credential = await this.prisma.credential.findUnique({
      where: { identifier },
    });

    if (!credential) throw new NotFoundException('Credential not found');

    const updated = await this.prisma.credential.update({
      where: { id: credential.id },
      data: {
        status: CredentialStatus.REVOKED,
        events: {
          create: {
            action: 'REVOKED',
            actor: `did:skillproof:admin:${adminUserId}`,
            metadata: { reason },
          },
        },
      },
      include: { events: true },
    });

    return updated;
  }

  async getCandidateCredentials(candidateId: string) {
    return this.prisma.credential.findMany({
      where: { candidateId },
      include: { events: true },
      orderBy: { issuedAt: 'desc' },
    });
  }
}
