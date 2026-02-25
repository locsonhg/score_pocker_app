import { useCallback, useMemo } from 'react';

import { useSessionStore } from '@/store/useSessionStore';
import type { GameSession } from '@/types/session';

export const useSessions = () => {
  const sessions = useSessionStore((state) => state.sessions);
  return useMemo(() => sessions.slice().sort((a, b) => b.createdAt - a.createdAt), [sessions]);
};

export const useSessionActions = () => {
  const addSession = useSessionStore((state) => state.addSession);
  const deleteSession = useSessionStore((state) => state.deleteSession);
  const cancelSession = useSessionStore((state) => state.cancelSession);
  const reactivateSession = useSessionStore((state) => state.reactivateSession);
  const resetScores = useSessionStore((state) => state.resetScores);
  const addPlayer = useSessionStore((state) => state.addPlayer);
  const updateScore = useSessionStore((state) => state.updateScore);

  return {
    addSession: useCallback(addSession, [addSession]),
    deleteSession: useCallback(deleteSession, [deleteSession]),
    cancelSession: useCallback(cancelSession, [cancelSession]),
    reactivateSession: useCallback(reactivateSession, [reactivateSession]),
    resetScores: useCallback(resetScores, [resetScores]),
    addPlayer: useCallback(addPlayer, [addPlayer]),
    updateScore: useCallback(updateScore, [updateScore]),
  } as const;
};

export const useSessionById = (id: string) =>
  useSessionStore((state) => state.sessions.find((session) => session.id === id)) as GameSession | undefined;
