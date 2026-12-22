
import api from "./api";

export interface Job {
  id: number;
  name: string;
  type: number;
  payload: Record<string, unknown>;
  status: number;
  priority: number;
  retryCount: number;
  errorMessage: string | null;
  createdAt: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export async function getJobs(): Promise<Job[]> {
  const response = await api.get<ApiResponse<Job[]>>("/jobs");

  if (!response.data.success) {
    throw new Error(response.data.message || "Failed to fetch jobs");
  }

  return response.data.data;
}



export interface CreateJobRequest {
  name: string;
  type: string;
  payload: Record<string, unknown>;
  priority: number;
}

export async function createJob(
  job: CreateJobRequest
): Promise<Job> {
  const response = await api.post<ApiResponse<Job>>("/jobs", job);

  if (!response.data.success) {
    throw new Error(response.data.message || "Failed to create job");
  }

  return response.data.data;
}