import {createBrowserRouter, RouterProvider} from "react-router";
import Register from "./features/auth/pages/register";
import Login from "./features/auth/pages/login";
import Protected from "./features/auth/components/Protected";
import Home from "./features/Interview/pages/Home";
import Interview from "./features/Interview/pages/Interview";
import History from './features/Interview/pages/History';
import Landing from './features/Interview/pages/Landing';
export const router = createBrowserRouter([
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path:"/",
        element:<Protected><Home /></Protected>
    },
    {
        path:"/interview/:InterviewId",
        element:<Protected><Interview /></Protected>
    },
    {
        path: '/interview/history',
        element: <Protected><History /></Protected>
    },
    {
        path:'/interview/Landing',
        element: <Landing/>
    }
])
