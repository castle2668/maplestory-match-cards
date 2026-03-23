import React, { useCallback, useEffect } from "react";

import { playClickSound } from "@/features/game/utils/sounds";
import Music from "@/features/music";

import Navbar from "./Navbar";
import PageContainer from "./PageContainer";
interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const handleClick = useCallback(() => {
    playClickSound();
  }, []);

  useEffect(() => {
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [handleClick]);

  return (
    <div className="bg-[url('/images/maps/Ellinia.jpg')]">
      <Navbar />
      <PageContainer>{children}</PageContainer>
      <Music />
    </div>
  );
};

export default MainLayout;
