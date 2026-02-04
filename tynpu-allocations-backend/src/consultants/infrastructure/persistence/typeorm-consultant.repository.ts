import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConsultantOrmEntity } from './consultant.orm-entity';
import { ConsultantRepository } from 'src/consultants/domain/repositories/consultant.repository';
import { Consultant } from 'src/consultants/domain/entities/consultant.entity';
import { ConsultantMapper } from './consultant.mapper';

@Injectable()
export class TypeOrmConsultantRepository implements ConsultantRepository {
  constructor(
    @InjectRepository(ConsultantOrmEntity)
    private readonly repo: Repository<ConsultantOrmEntity>,
  ) {}

  async findById(id: string): Promise<Consultant | null> {
    const entity = await this.repo.findOne({ where: { id } });
    return entity ? ConsultantMapper.toDomain(entity) : null;
  }

  async findByEmail(email: string): Promise<Consultant | null> {
    const entity = await this.repo.findOne({ where: { email } });
    return entity ? ConsultantMapper.toDomain(entity) : null;
  }

  async findAll(params: {
    page: number;
    limit: number;
  }): Promise<{ data: Consultant[]; total: number }> {
    const [entities, total] = await this.repo.findAndCount({
      skip: (params.page - 1) * params.limit,
      take: params.limit,
      order: { createdAt: 'DESC' },
    });

    return {
      data: entities.map((entity) => ConsultantMapper.toDomain(entity)),
      total,
    };
  }

  async save(consultant: Consultant): Promise<Consultant> {
    const saved = await this.repo.save(ConsultantMapper.toOrm(consultant));
    return ConsultantMapper.toDomain(saved);
  }

  async update(id: string, data: Partial<Consultant>): Promise<Consultant> {
    await this.repo.update(id, {
      ...data,
      email: data.email ? data.email.getValue() : undefined,
    });

    const updated = await this.repo.findOne({ where: { id } });
    return ConsultantMapper.toDomain(updated!);
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
