import "./index.css";

import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { ThemeProvider } from "./components/theme-provider";
import { GameProvider } from "./features/game/store/gameStore";
import { MusicProvider } from "./features/music/store/musicStore";
import ErrorPage from "./pages/ErrorPage";
import GamePage from "./pages/GamePage";
import HomePage from "./pages/HomePage";
import RootLayout from "./pages/RootLayout";
import Settings from "./pages/Settings";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: (
      <RootLayout>
        <ErrorPage />
      </RootLayout>
    ),
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "/game",
        element: <GamePage />,
      },
      {
        path: "/settings",
        element: <Settings />,
      },
    ],
  },
]);

const App: React.FC = () => {
  return (
    <GameProvider>
      <MusicProvider>
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
          <RouterProvider router={router} />
        </ThemeProvider>
      </MusicProvider>
    </GameProvider>
  );
};

export default App;
