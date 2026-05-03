import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Todo from "./Components/Todo/Todo";
import SignUpLogin from "./Components/User/Signup&Login/SignUpLogin";
import Layout from "./Components/Layout/Layout";
import ProtectedRoute from "./Components/ProtectedRoute";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <SignUpLogin />,
      },
      {
        path: "/todo",
        element: (
          <ProtectedRoute>
            <Todo />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={appRouter} />;
}

export default App;
