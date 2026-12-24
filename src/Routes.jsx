import { createBrowserRouter } from "react-router";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import Layout from "./Layout";
import Cart from "./pages/Cart";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./config/ProtectedRoute";
import UserDashboard from "./pages/UserDashboard";
import UserProfileEdit from "./pages/UserProfileEdit";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "",
        index: true,
        element: <LandingPage />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "dashboard",
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "user",
        element: (
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        ),
        children: [{ path: "edit", element: <UserProfileEdit /> }],
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
export default router;
