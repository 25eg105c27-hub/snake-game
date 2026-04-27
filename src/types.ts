
export interface Track {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  audioUrl: string;
  color: string;
}

export type GameStatus = 'idle' | 'playing' | 'paused' | 'gameover';

export interface Point {
  x: number;
  y: number;
}
