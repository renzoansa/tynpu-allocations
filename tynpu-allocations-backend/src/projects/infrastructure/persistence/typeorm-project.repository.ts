import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ProjectRepository } from '../../domain/project.repository';
import { Project } from '../../domain/project.entity';
import { ProjectOrmEntity } from './project.orm-entity';
import { ProjectMapper } from './project.mapper';

export class TypeOrmProjectRepository implements ProjectRepository {
  constructor(
    @InjectRepository(ProjectOrmEntity)
    private readonly repository: Repository<ProjectOrmEntity>,
  ) {}

  async findById(id: string): Promise<Project | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? ProjectMapper.toDomain(entity) : null;
  }

  async findAll({ page, limit }) {
    const [rows, total] = await this.repository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return {
      data: rows.map((row) => ProjectMapper.toDomain(row)),
      total,
    };
  }

  async save(project: Project): Promise<Project> {
    const saved = await this.repository.save(ProjectMapper.toOrm(project));
    return ProjectMapper.toDomain(saved);
  }

  async update(id: string, project: Partial<Project>): Promise<Project> {
    await this.repository.update(id, {
      name: project.name,
      startDate: project.period?.startDate,
      endDate: project.period?.endDate,
      updatedAt: project.updatedAt,
    });

    const updated = await this.repository.findOne({ where: { id } });
    return ProjectMapper.toDomain(updated!);
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
