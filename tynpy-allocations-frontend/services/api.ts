import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Consultant, Project, Allocation, CreateAllocationDto, PaginationParams, PaginatedResponse } from '../types';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://192.168.100.16:3000/' }),
  tagTypes: ['Consultant', 'Project', 'Allocation'],
  endpoints: (build) => ({
    getConsultants: build.query<PaginatedResponse<Consultant>, PaginationParams>({
      query: ({ page, limit }) => `consultants?page=${page}&limit=${limit}`,
      providesTags: ['Consultant'],
    }),
    getProjects: build.query<PaginatedResponse<Project>, PaginationParams>({
      query: ({ page, limit }) => `projects?page=${page}&limit=${limit}`,
      providesTags: ['Project'],
    }),
    createAllocation: build.mutation<Allocation, CreateAllocationDto>({
      query: (body) => ({
        url: 'allocations',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Allocation'],
    }),
  }),
});

export const {
  useGetConsultantsQuery,
  useGetProjectsQuery,
  useCreateAllocationMutation,
} = api;
