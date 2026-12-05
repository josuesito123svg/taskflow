export type TaskStatus = "pending" | "completed";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export interface TaskInput {
  title: string;
  description: string;
}

export interface TaskListResponse {
  success: boolean;
  total: number;
  tasks: Task[];
}

export interface TaskMutationResponse {
  success: boolean;
  message: string;
  task: Task;
}

export interface TaskSummary {
  total: number;
  pending: number;
  completed: number;
}

export interface TaskSummaryResponse {
  success: boolean;
  summary: TaskSummary;
}