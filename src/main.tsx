import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Menu } from "./pages/Menu";
import { MenuDetail } from "./pages/MenuDetail";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Notfound } from "./pages/Notfound";
import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "matsedill", Component: Menu },
      { path: "matsedill/:id", Component: MenuDetail },
      { path: "um-okkur", Component: About },
      { path: "hafa-samband", Component: Contact },
      { path: "*", Component: Notfound },
    ],
  },
]);
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
