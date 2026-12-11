export interface Category {
  id: number;
  name: string;
  description: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
}


export interface CategoryRequest {
  name: string;
  description: string | null;
}