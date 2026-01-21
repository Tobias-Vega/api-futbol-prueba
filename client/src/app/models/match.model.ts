// Enums para estados del partido
export enum MatchStatus {
  TIMED = 'TIMED',
  SCHEDULED = 'SCHEDULED',
  IN_PLAY = 'IN_PLAY',
  PAUSED = 'PAUSED',
  FINISHED = 'FINISHED',
  POSTPONED = 'POSTPONED',
  CANCELLED = 'CANCELLED',
  SUSPENDED = 'SUSPENDED',
  AWARDED = 'AWARDED'
}

// Interfaces básicas
export interface Area {
  id: number;
  name: string;
  code: string;
  flag: string;
}

export interface Competition {
  id: number;
  name: string;
  code: string;
  type: string;
  emblem: string;
}

export interface Team {
  id: number;
  name: string;
  shortName: string;
  tla: string;
  crest: string;
}

export interface ScoreDetail {
  home: number | null;
  away: number | null;
}

export interface Score {
  winner: string | null;
  duration: string;
  fullTime: ScoreDetail;
  halfTime: ScoreDetail;
}

export interface Match {
  area: Area;
  competition: Competition;
  id: number;
  utcDate: string;
  status: MatchStatus | string;
  matchday: number;
  stage: string;
  homeTeam: Team;
  awayTeam: Team;
  score: Score;
}

// Interfaces de respuesta
export interface MatchesResponse {
  matches: Match[];
}

export interface CompetitionGroup {
  competition: Competition;
  matches: Match[];
}
