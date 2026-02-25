export type Player = {
  id: string;
  name: string;
  score: number;
};

export type GameSession = {
  id: string;
  name: string;
  players: Player[];
  createdAt: number;
  status: 'active' | 'cancelled';
};

export type ScoreDelta = -5 | -1 | 1 | 5;
