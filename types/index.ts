export type Platform = 'meta' | 'tiktok' | 'youtube';
export type CreatorStatus = 'live' | 'synthetic';

export interface Creator {
  id: number;
  name: string;
  status: CreatorStatus;
  created_at: string;
}

export interface Account {
  id: number;
  creator_id: number;
  platform: Platform;
  platform_account_id: string;
}

export interface VideoMetricDetail {
  id: number;
  url: string;
  views: number;
  likes: number | null;
  velocity: number | null;
  posted_at: string;
}

export interface GlobalSummary {
  total_views: number;
  total_videos: number;
}

export interface CreatorAnalytics {
  creator_id: number;
  name: string;
  overall_views: number;
  total_videos: number;
  top_videos: VideoMetricDetail[];
}

export interface DailyMetric {
  date: string;
  views: number;
}
