export interface Chapter {
  id?: string;
  description: string;
  title: string;
  videos?: string[]
}

export interface PaginatedChapter {
  chapter: Chapter[];
  total: number;
}