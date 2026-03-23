import React, { createContext, useContext, useMemo, useState } from "react";

import { MODE } from "../data/constants";
import { Player } from "../interfaces";

type ReactStyleStateSetter<T> = T | ((prev: T) => T);

interface GameContextValue {
  mode: MODE.SINGLE | MODE.MULTI;
  setMode: (mode: MODE.SINGLE | MODE.MULTI) => void;
  players: Player[];
  setPlayers: (newArrOrSetterFn: ReactStyleStateSetter<Player[]>) => void;
}

const GameContext = createContext<GameContextValue | null>(null);

const DEFAULT_PLAYERS: Player[] = [
  { id: 1, name: "Player 1", score: 0, turns: 0, current: true },
  { id: 2, name: "Player 2", score: 0, turns: 0, current: false },
];

export const GameProvider = ({ children }: { children: React.ReactNode }) => {
  const [mode, setMode] = useState<MODE.SINGLE | MODE.MULTI>(MODE.SINGLE);
  const [players, setPlayers] = useState<Player[]>(DEFAULT_PLAYERS);

  const value = useMemo(
    () => ({ mode, setMode, players, setPlayers }),
    [mode, players]
  );

  return React.createElement(GameContext.Provider, { value }, children);
};

export const useGameStore = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGameStore must be used within a GameProvider");
  }
  return context;
};
