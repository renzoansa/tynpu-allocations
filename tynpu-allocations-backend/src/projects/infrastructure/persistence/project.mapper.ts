import { Project } from '../../domain/project.entity';
import { ProjectPeriod } from '../../domain/project-period.vo';
import { ProjectOrmEntity } from './project.orm-entity';

export class ProjectMapper {
  static toDomain(entity: ProjectOrmEntity): Project {
    return Project.create({
      id: entity.id,
      name: entity.name,
      period: ProjectPeriod.create(entity.startDate, entity.endDate),
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
  }

  static toOrm(project: Project): ProjectOrmEntity {
    const orm = new ProjectOrmEntity();
    orm.id = project.id;
    orm.name = project.name;
    orm.startDate = project.period.startDate;
    orm.endDate = project.period.endDate;
    orm.createdAt = project.createdAt;
    orm.updatedAt = project.updatedAt;
    return orm;
  }
}
