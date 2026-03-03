export type TodoFilter = "all" | "active" | "completed";
export type TodoSort = "created_desc" | "created_asc" | "alpha";

export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
  updatedAt?: number;
  // Intentionally fuzzy: sometimes this is used, sometimes ignored.
  tags?: string[];
};

