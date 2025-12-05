export enum AppType {
  DASHBOARD = 'DASHBOARD',
  EMAIL_CLIENT = 'EMAIL_CLIENT',
  STICKY_NOTES = 'STICKY_NOTES',
  SETTINGS = 'SETTINGS'
}

export interface AppTileConfig {
  id: string;
  name: string;
  icon: string; // SVG path or emoji
  type: AppType;
  provider?: 'google' | 'outlook' | 'other';
  color: string;
}

export interface Email {
  id: string;
  sender: string;
  senderEmail: string;
  subject: string;
  snippet: string;
  body: string;
  timestamp: string;
  isRead: boolean;
  folder: 'inbox' | 'sent' | 'trash' | 'spam';
}

export interface Note {
  id: string;
  content: string;
  x: number;
  y: number;
  color: string;
  rotation: number;
}