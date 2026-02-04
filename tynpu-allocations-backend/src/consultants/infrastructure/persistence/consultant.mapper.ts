import { Consultant } from 'src/consultants/domain/entities/consultant.entity';
import { ConsultantOrmEntity } from './consultant.orm-entity';
import { Email } from 'src/consultants/domain/value-objects/email.vo';

export class ConsultantMapper {
  static toDomain(entity: ConsultantOrmEntity): Consultant {
    return Consultant.create({
      id: entity.id,
      firstName: entity.firstName,
      lastName: entity.lastName,
      email: Email.create(entity.email),
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
  }

  static toOrm(domain: Consultant): ConsultantOrmEntity {
    const entity = new ConsultantOrmEntity();
    entity.id = domain.id;
    entity.firstName = domain.firstName;
    entity.lastName = domain.lastName;
    entity.email = domain.email.getValue();
    entity.createdAt = domain.createdAt;
    entity.updatedAt = domain.updatedAt;
    return entity;
  }
}
