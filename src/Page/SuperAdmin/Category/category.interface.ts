export interface Category {
  id?: string;
  name: string;
}
export interface CategoryResponses {
  categories: Category[];
  total?: number;
}
