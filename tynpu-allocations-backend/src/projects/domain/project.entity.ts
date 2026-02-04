import { ProjectPeriod } from './project-period.vo';

export class Project {
  private constructor(
    readonly id: string,
    readonly name: string,
    readonly period: ProjectPeriod,
    readonly createdAt: Date,
    readonly updatedAt: Date,
  ) {}

  static create(props: {
    id: string;
    name: string;
    period: ProjectPeriod;
    createdAt: Date;
    updatedAt: Date;
  }): Project {
    return new Project(
      props.id,
      props.name,
      props.period,
      props.createdAt,
      props.updatedAt,
    );
  }
}
