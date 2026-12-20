import { createBrowserRouter, Navigate } from "react-router";
import Auth from "./features/auth/Auth";
import Protected from "./features/auth/components/Protected";
import Home from "./features/Interview/pages/Home";
import Interview from "./features/Interview/pages/Interview";
import History from "./features/Interview/pages/History";
import Landing from "./features/Interview/pages/Landing";

export const router = createBrowserRouter([
    { path: "/", element: <Landing /> },                                    // public landing page
    { path: "/login", element: <Auth /> },
    { path: "/register", element: <Auth /> },

    { path: "/generate", element: <Protected><Home /></Protected> },        // Home.jsx
    { path: "/interview/history", element: <Protected><History /></Protected> },
    { path: "/interview/:InterviewId", element: <Protected><Interview /></Protected> },

    { path: "*", element: <Navigate to="/" replace /> }                     // any unknown URL -> landing
]);
