import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import Home from "./pages/Home/Home"
import Login from "./pages/login/Login"
import Cadastro from "./pages/Cadastro/Cadastro";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  {path: "/login", element:<Login /> },
  {path:"/cadastro", element:<Cadastro/>}
]);


function App() {
    return <RouterProvider router={router} />;
}

export default App
