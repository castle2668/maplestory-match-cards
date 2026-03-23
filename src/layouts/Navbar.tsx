import React from "react";
import { Link } from "react-router-dom";

import ModeToggle from "@/components/ModeToggle";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-background/90 backdrop-blur-sm">
      <div className="max-w-(--breakpoint-xl) flex flex-wrap items-center justify-between mx-auto p-4">
        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <img
            src="/images/maple-leaf.png"
            alt="Maple Leaf"
            className="h-7 w-7"
          />
          <h1
            className="self-center text-2xl font-semibold whitespace-nowrap"
            data-testid="cypress-title"
          >
            MapleStory Match Cards
          </h1>
        </Link>
        <div>
          <ModeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
