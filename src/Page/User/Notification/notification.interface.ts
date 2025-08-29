interface Notification {
  description?: string | null;
  id: string;
  read?: boolean | null;
}

export interface PaginatedNotifications {
  notifications: Notification[];
  total: number;
}