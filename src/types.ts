export interface User {
  id: number;
  name: string;
  age: number;
  status: boolean;
  createdAt: string;
}

export type NewUser = Omit<User, "id" | "createdAt">;