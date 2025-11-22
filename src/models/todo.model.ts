// model represent database table
export interface Todo {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  expiredAt: string;
  createdAt: string;
  updatedAt: string;
}
