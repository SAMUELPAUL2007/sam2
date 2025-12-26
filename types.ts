
export enum View {
  HOME = 'HOME',
  MUSIC = 'MUSIC',
  GAMES = 'GAMES',
  CHAT = 'CHAT'
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  cover: string;
  url: string;
  duration: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface GameMetadata {
  id: string;
  title: string;
  icon: string;
  description: string;
  category: string;
}
