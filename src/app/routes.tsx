import { createBrowserRouter, Navigate } from "react-router";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { Chat } from "./pages/Chat";
import { History } from "./pages/History";
import { SlotMachine } from "./pages/SlotMachine";
import { LogUrge } from "./pages/LogUrge";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/app",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "chat", Component: Chat },
      { path: "history", Component: History },
      { path: "slot-machine", Component: SlotMachine },
      { path: "log-urge", Component: LogUrge },
    ],
  },
]);