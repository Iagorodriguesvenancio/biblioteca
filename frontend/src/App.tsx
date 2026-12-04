import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import Home from "./assets/pages/index"
import Cadastro from "./assets/pages/Login"

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/cadastro", element: <Cadastro />}
]);


function App() {
    return <RouterProvider router={router} />;
}

export default App
