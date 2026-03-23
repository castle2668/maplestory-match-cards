import React from "react";
import { Link } from "react-router-dom";

import MapleButton from "@/components/MapleButton";
import MapleWindow from "@/components/MapleWindow";
import MultiImage from "@/features/game/assets/images/multi.jpeg";
import SingleImage from "@/features/game/assets/images/single.jpeg";
import { MODE } from "@/features/game/data/constants";
import { useGameStore } from "@/features/game/store/gameStore";
import { useMusicStore } from "@/features/music/store/musicStore";
import { cn } from "@/lib/utils";

const HomePage: React.FC = () => {
  const { mode, setMode } = useGameStore();
  const { allowAutoPlay } = useMusicStore();

  return (
    <MapleWindow>
      <div className="flex flex-col gap-10 min-w-80 md:min-w-96">
        {/* Game Options */}
        <div className="flex flex-col gap-4">
          <div
            className={cn(
              "flex items-end gap-4 bg-blue-200 p-2 border-solid border-2 border-blue-200 cursor-pointer hover:brightness-95 transition",
              mode === MODE.SINGLE && "border-maple-600 bg-blue-100"
            )}
            onClick={() => setMode(MODE.SINGLE)}
            data-testid="single-mode"
          >
            <img
              src={SingleImage}
              alt="MapleStory Mini Game Cover"
              className="w-24 h-20 object-cover border-solid border-2 border-gray-400"
            />
            <div>
              <h2 className="text-lg text-black">Match Cards</h2>
              <p className="text-md text-gray-700">Single Player</p>
            </div>
          </div>
          <div
            className={cn(
              "flex items-end gap-4 bg-blue-200 p-2 border-solid border-2 border-blue-200 cursor-pointer hover:brightness-95 transition",
              mode === MODE.MULTI && "border-maple-600 bg-blue-100"
            )}
            onClick={() => setMode(MODE.MULTI)}
            data-testid="multi-mode"
          >
            <img
              src={MultiImage}
              alt="MapleStory Mini Game Cover"
              className="w-24 h-20 object-cover border-solid border-2 border-gray-400"
            />
            <div>
              <h2 className="text-lg text-black">Match Cards</h2>
              <p className="text-md text-gray-700">Multiple Player</p>
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <MapleButton onClick={allowAutoPlay}>
            <Link to="/game">READY!! </Link>
          </MapleButton>
        </div>
      </div>
    </MapleWindow>
  );
};

export default HomePage;
