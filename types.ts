
export enum View {
  DASHBOARD = 'DASHBOARD',
  WRITER = 'WRITER',
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  LIVE = 'LIVE',
  ANALYTICS = 'ANALYTICS'
}

export interface GroundingSource {
  web?: {
    uri: string;
    title: string;
  };
  maps?: {
    uri: string;
    title: string;
  };
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  sources?: GroundingSource[];
  imageUrl?: string;
  videoUrl?: string;
}
