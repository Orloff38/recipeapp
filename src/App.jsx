import "./App.css";
import Layout from "./Components/Layout/Layout";

import Detail from "./pages/detail";
import ErrorPage from "./pages/ErrorPage/ErrorPage";
import Favourives from "./pages/favorites";
import Home from "./pages/home";
import { createHashRouter, RouterProvider } from "react-router-dom";

const router = createHashRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { element: <Home />, path: "/" },
      { path: "/recipe-item/:id", element: <Detail /> },
      { path: "/favourites", element: <Favourives /> },
    ],
  },
]);

function App() {
  return (
    <div className="min-h-screen p-6 bg-white text-gray-600 text-lg">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
