export interface VideoListResponse {
  id?: string | null | undefined;
  description?: string | null | undefined;
  name?: string | null | undefined;
  playtime?: string | null | undefined;
  filename?: string | null | undefined;
}

export interface PaginatedVideoData {
  allVideos: VideoListResponse[];
  total?: number;
}

export interface VideoData {
  title: string;
  description: string;
}