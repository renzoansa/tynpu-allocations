export interface Consultant {
  id: string;
  firstName: string;
  lastName: string;
  email: { value: string };
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  name: string;
  period: {
    startDate: string;
    endDate: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Allocation {
  id: string;
  consultantId: string;
  projectId: string;
  startTime: string;
  endTime: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAllocationDto {
  consultantId: string;
  projectId: string;
  startTime: string;
  endTime: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}
