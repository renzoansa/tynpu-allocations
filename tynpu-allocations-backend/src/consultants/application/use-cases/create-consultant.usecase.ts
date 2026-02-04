import { Injectable, Inject } from '@nestjs/common';
import type { ConsultantRepository } from 'src/consultants/domain/repositories/consultant.repository';
import { CreateConsultantDto } from '../dtos/create-consultant.dto';
import { Consultant } from 'src/consultants/domain/entities/consultant.entity';
import { randomUUID } from 'crypto';
import { Email } from 'src/consultants/domain/value-objects/email.vo';

@Injectable()
export class CreateConsultantUseCase {
  constructor(
    @Inject('ConsultantRepository')
    private readonly consultantRepository: ConsultantRepository,
  ) {}

  async execute(dto: CreateConsultantDto): Promise<Consultant> {
    const existing = await this.consultantRepository.findByEmail(dto.email);

    if (existing) {
      throw new Error('Email already in use');
    }

    const now = new Date();

    const consultant = Consultant.create({
      id: randomUUID(),
      firstName: dto.firstName,
      lastName: dto.lastName,
      email: Email.create(dto.email),
      createdAt: now,
      updatedAt: now,
    });

    return this.consultantRepository.save(consultant);
  }
}
