import { FileUploadData } from 'Page/Admin/Course/course.interface';
import { Keyword } from 'Page/Admin/Keywords/keyword.interface';
import { Category } from 'Page/SuperAdmin/Category/category.interface';

export interface CourseLibraryListResponse {
  description: string;
  id: string;
  name: string;
  price: number;
  thumbnail?: FileUploadData;
  categories: Category[];
  keywords: Keyword[];
}

export interface PaginatedCourseLibrary {
  courses: CourseLibraryListResponse[];
  total: number;
}

interface User {
  id?: string;
  name?: string | null;
  email?: string | null;
}

interface Course {
  id: string;
  name: string;
  description?: string | null;
}

interface Purchase {
  createdAt: string;
  amount: number;
  user: User;
  course: Course;
}

export interface PurchaseHistoryList {
  total: number;
  purchases: Purchase[] | null;
}




