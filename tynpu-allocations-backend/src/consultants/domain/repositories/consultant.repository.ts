import { Consultant } from '../entities/consultant.entity';

export interface ConsultantRepository {
  findById(id: string): Promise<Consultant | null>;
  findAll(params: { page: number; limit: number }): Promise<{
    data: Consultant[];
    total: number;
  }>;
  findByEmail(email: string): Promise<Consultant | null>;
  save(consultant: Consultant): Promise<Consultant>;
  update(id: string, consultant: Partial<Consultant>): Promise<Consultant>;
  delete(id: string): Promise<void>;
}
