import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { GameProvider } from "@/features/game/store/gameStore";
import { MusicProvider } from "@/features/music/store/musicStore";

import GamePage from "../GamePage";
import HomePage from "../HomePage";

const TestProviders = ({ children }: { children: React.ReactNode }) => (
  <GameProvider>
    <MusicProvider>{children}</MusicProvider>
  </GameProvider>
);

describe("HomePage", () => {
  it("should render game options when the page is loaded", () => {
    render(
      <TestProviders>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </TestProviders>
    );

    const singlePlayer = screen.getByText(/Single Player/i);
    expect(singlePlayer).toBeInTheDocument();

    const multiPlayer = screen.getByText(/Multiple Player/i);
    expect(multiPlayer).toBeInTheDocument();
  });

  it("should render GamePage after clicking READY button", async () => {
    const user = userEvent.setup();

    render(
      <TestProviders>
        <MemoryRouter initialEntries={["/"]}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/game" element={<GamePage />} />
          </Routes>
        </MemoryRouter>
      </TestProviders>
    );

    const readyButton = screen.getByText(/READY/i);
    expect(readyButton).toBeInTheDocument();

    await user.click(readyButton);

    expect(screen.getByText(/MAPLE MINIGAME/i)).toBeInTheDocument();
  });
});
