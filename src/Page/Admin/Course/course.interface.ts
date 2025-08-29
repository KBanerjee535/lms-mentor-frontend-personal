import { Keyword } from "../Keywords/keyword.interface";

interface Category {
  id?: string;
  name: string;
}
interface Video {
  id?: string | null;
  name?: string | null;
  filename?: string | null;
  description?: string | null;
  playtime?: string | null;
  thumbnail?: string | null;
  completionPercent?: number | null;
}

interface Chapter {
  id: string | undefined | null;
  title: string;
  description: string;
  videos?: Video[] | null;
}
export interface CourseListResponse {
  id: string;
  categories?: Category[];
  difficulty: number;
  description: string;
  createdAt?: string;
  name: string;
  price: number;
  courseStatus?: boolean | null | undefined;
  wishListed?: boolean;
  thumbnail?: FileUploadData | null;
}

export interface PaginatedCourse {
  courses: CourseListResponse[];
  total: number;
}
export interface CreateCourseInput {
  categories: string[];
  description: string;
  difficulty: number;
  keywords: string[];
  name: string;
  price: number;
  thumbnail: string;
}

export interface FileUploadData {
  id?: string | null | undefined;
  fileUrl?: string | null | undefined;
}

interface UploadFilesResponse {
  uploadFiles: FileUploadData;
}

interface ErrorResponse {
  message: string;
}

export interface FileUpload {
  data: UploadFilesResponse;
  errors: ErrorResponse[];
}

export interface Course {
  id: string;
  category: Category[];
  categories?: string[];
  categoryName?: string[];
  description: string;
  difficulty: number;
  name: string;
  price: number;
  keywords?: string[];
  keyword: Keyword[];
  keywordName?: string[]
  chapters?: Chapter[] | null;
  courseStatus?: boolean;
  createdAt?: string;
  updatedAt?: string;
  wishListed?: boolean;
  completionPercent?: number | null;
  thumbnail?: FileUploadData | null;
}
