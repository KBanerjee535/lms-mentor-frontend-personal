interface BoughtUser {
  email?: string | null | undefined;
  id?: string | null | undefined;
}

interface BoughtCourse {
  description: string;
  id: string;
  name: string;
  price: number;
  users?: BoughtUser[];
}

export interface PaginatedBoughtCourse {
  boughtCourses: BoughtCourse[];
}

export interface ListBoughtCoursesResponse {
  listBoughtCourses: PaginatedBoughtCourse;
  total?: number;
}