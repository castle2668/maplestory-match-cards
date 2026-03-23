import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { MusicProvider } from "@/features/music/store/musicStore";

import MainLayout from "../MainLayout";

describe("MainLayout", () => {
  it("should render heading when the page is loaded", () => {
    render(
      <MusicProvider>
        <MemoryRouter>
          <MainLayout children={<div>Test</div>} />
        </MemoryRouter>
      </MusicProvider>
    );

    const heading = screen.getByRole("heading");
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent(/MapleStory/i);
  });
});
