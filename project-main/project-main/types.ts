
export type MediaType = 'image' | 'video';

export interface MediaItem {
  type: MediaType;
  url: string;
  thumbnail?: string; // For videos
}

export interface Shirt {
  id: string;
  name: string;
  category: string;
  year?: string;
  description?: string;
  media: MediaItem[];
  isImported?: boolean;
}

export type NavTab = 'collection' | 'imported';
