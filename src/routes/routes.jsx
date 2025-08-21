import { createBrowserRouter } from "react-router-dom";
import UserLayout from "../layouts/UserLayout";
import Home from "../components/Home";
import Register from "../components/Register";
import Login from "../components/Login";
import AuthUser from "./protected_rout/AuthUser";
import { Children } from "react";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <UserLayout/>,
    children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"register/",
          element: <Register/>
        },
        {
          path:"login/",
          element:<Login/>
        },
        {
          
          path:'/',
          element:<AuthUser/>,
        
          children:[]
       }
        
    ]
  },
]);