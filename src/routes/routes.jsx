import { createBrowserRouter } from "react-router-dom";
import UserLayout from "../layouts/UserLayout";
import Home from "../components/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <UserLayout/>,
    children:[
        {
          path:"/",
          element:<Home/>
        }
    ]
  },
]);