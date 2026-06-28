import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AppLayout } from "./components/AppLayout";
import "./styles.css";
import { HomePage } from "./pages/HomePage";
import { MapPage } from "./pages/MapPage";
import { MountainDetailPage } from "./pages/MountainDetailPage";
import { MountainListPage } from "./pages/MountainListPage";
import { NotFoundPage } from "./pages/NotFoundPage";

declare global {
  interface Window {
    CESIUM_BASE_URL?: string;
  }
}

const baseUrl = import.meta.env.BASE_URL;

window.CESIUM_BASE_URL = `${baseUrl}cesium/`;

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <AppLayout />,
      errorElement: <NotFoundPage />,
      children: [
        { index: true, element: <HomePage /> },
        { path: "map", element: <MapPage /> },
        { path: "mountains", element: <MountainListPage /> },
        { path: "mountains/:id", element: <MountainDetailPage /> },
        { path: "*", element: <NotFoundPage /> },
      ],
    },
  ],
  { basename: baseUrl },
);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} future={{ v7_startTransition: true }} />
  </React.StrictMode>
);
