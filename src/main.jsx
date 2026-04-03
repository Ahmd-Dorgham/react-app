import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import MoviesProvider from "./contexts/MoviesProvider";
import router from "./router/router";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <MoviesProvider>
    <RouterProvider router={router} />
  </MoviesProvider>,
);
