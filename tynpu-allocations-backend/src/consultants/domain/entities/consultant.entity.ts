import { Email } from '../value-objects/email.vo';

export class Consultant {
  private constructor(
    readonly id: string,
    readonly firstName: string,
    readonly lastName: string,
    readonly email: Email,
    readonly createdAt: Date,
    readonly updatedAt: Date,
  ) {}

  static create(props: {
    id: string;
    firstName: string;
    lastName: string;
    email: Email;
    createdAt: Date;
    updatedAt: Date;
  }): Consultant {
    return new Consultant(
      props.id,
      props.firstName,
      props.lastName,
      props.email,
      props.createdAt,
      props.updatedAt,
    );
  }

  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}
