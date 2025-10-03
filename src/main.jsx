import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import App from "./App";
import Lion from "./pages/Lion";
import Leopard from "./pages/Leopard";
import Cat from "./pages/Cat";
import Elephant from "./pages/Elephant";
import Ant from "./pages/Ant";
import './index.css'

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/lion", element: <Lion /> },
  { path: "/leopard", element: <Leopard /> },
  { path: "/cat", element: <Cat /> },
  { path: "/elephant", element: <Elephant /> },
  { path: "/ant", element: <Ant /> },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
