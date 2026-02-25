import AsyncStorage from '@react-native-async-storage/async-storage';
import { nanoid } from 'nanoid/non-secure';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

import type { GameSession, Player, ScoreDelta } from '@/types/session';

export type SessionSlice = {
  sessions: GameSession[];
  addSession: (payload: { name: string; players?: string[] }) => string;
  deleteSession: (id: string) => void;
  cancelSession: (id: string) => void;
  reactivateSession: (id: string) => void;
  resetScores: (id: string) => void;
  addPlayer: (id: string, name: string) => void;
  updateScore: (id: string, playerId: string, delta: ScoreDelta) => void;
};

const sortPlayers = (players: Player[]) => [...players].sort((a, b) => b.score - a.score);

export const useSessionStore = create<SessionSlice>()(
  persist(
    (set, get) => ({
      sessions: [],
      addSession: ({ name, players = [] }) => {
        const sessionId = nanoid();
        const initialPlayers: Player[] = players.map((playerName) => ({
          id: nanoid(),
          name: playerName,
          score: 0,
        }));

        const session: GameSession = {
          id: sessionId,
          name,
          players: sortPlayers(initialPlayers),
          createdAt: Date.now(),
          status: 'active',
        };

        set((state) => ({ sessions: [session, ...state.sessions] }));
        return sessionId;
      },
      deleteSession: (id) => {
        set((state) => ({ sessions: state.sessions.filter((session) => session.id !== id) }));
      },
      cancelSession: (id) => {
        set((state) => ({
          sessions: state.sessions.map((session) =>
            session.id === id ? { ...session, status: 'cancelled' } : session,
          ),
        }));
      },
      reactivateSession: (id) => {
        set((state) => ({
          sessions: state.sessions.map((session) =>
            session.id === id ? { ...session, status: 'active' } : session,
          ),
        }));
      },
      resetScores: (id) => {
        set((state) => ({
          sessions: state.sessions.map((session) =>
            session.id === id
              ? { ...session, players: sortPlayers(session.players.map((p) => ({ ...p, score: 0 }))) }
              : session,
          ),
        }));
      },
      addPlayer: (id, name) => {
        const trimmedName = name.trim();
        if (!trimmedName) return;

        set((state) => ({
          sessions: state.sessions.map((session) => {
            if (session.id !== id) return session;
            if (session.players.find((player) => player.name.toLowerCase() === trimmedName.toLowerCase())) {
              return session;
            }
            if (session.players.length >= 10) {
              return session;
            }
            const nextPlayers = sortPlayers([
              ...session.players,
              { id: nanoid(), name: trimmedName, score: 0 },
            ]);
            return { ...session, players: nextPlayers };
          }),
        }));
      },
      updateScore: (id, playerId, delta) => {
        set((state) => ({
          sessions: state.sessions.map((session) => {
            if (session.id !== id) return session;
            if (session.status === 'cancelled') return session;
            const nextPlayers = sortPlayers(
              session.players.map((player) =>
                player.id === playerId ? { ...player, score: player.score + delta } : player,
              ),
            );
            return { ...session, players: nextPlayers };
          }),
        }));
      },
    }),
    {
      name: 'GAME_SESSIONS',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ sessions: state.sessions }),
    },
  ),
);

export const findSessionById = (id: string) =>
  useSessionStore.getState().sessions.find((session) => session.id === id);
