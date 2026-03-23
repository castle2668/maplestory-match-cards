import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

interface MusicContextValue {
  autoPlay: boolean;
  allowAutoPlay: () => void;
}

const MusicContext = createContext<MusicContextValue | null>(null);

export const MusicProvider = ({ children }: { children: React.ReactNode }) => {
  const [autoPlay, setAutoPlay] = useState(false);

  const allowAutoPlay = useCallback(() => setAutoPlay(true), []);

  const value = useMemo(() => ({ autoPlay, allowAutoPlay }), [autoPlay, allowAutoPlay]);

  return React.createElement(MusicContext.Provider, { value }, children);
};

export const useMusicStore = () => {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error("useMusicStore must be used within a MusicProvider");
  }
  return context;
};
