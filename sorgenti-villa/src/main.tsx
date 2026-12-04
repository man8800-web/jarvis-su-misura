import { createRoot } from "react-dom/client";
import { Outlet, RouterProvider, createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import "./fonts.css";
import "./styles.css";
import { Home } from "./routes/Home";
import { Privacy } from "./routes/Privacy";

const root = createRootRoute({ component: Outlet });
const home = createRoute({ getParentRoute: () => root, path: "/", component: Home });
const privacy = createRoute({ getParentRoute: () => root, path: "/privacy", component: Privacy });
const router = createRouter({ routeTree: root.addChildren([home, privacy]), scrollRestoration: true, defaultPreloadStaleTime: 0 });

createRoot(document.getElementById("root")!).render(<RouterProvider router={router} />);
