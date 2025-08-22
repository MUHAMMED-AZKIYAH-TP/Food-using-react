import { createBrowserRouter } from "react-router-dom";
import UserLayout from "../layouts/UserLayout";
import Home from "../components/Home";
import Register from "../components/Register";
import Login from "../components/Login";
import AuthUser from "./protected_rout/AuthUser";
import { Children } from "react";
import Restaurant from "../components/pages/restaurant";
import Single_restaurant from "../components/pages/Single_restaurant";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <UserLayout />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {

        path: 'user',
        element: <AuthUser />,

        children: [
          {
            path: 'restaurant/:id/',
            element: <Restaurant />
          },
          {
            path:'single_restaurant/:id/',
            element:<Single_restaurant/>,
          }
        ]
      },


    ]
  },
  {
    path: "register/",
    element: <Register />
  },
  {
    path: "login/",
    element: <Login />
  },
]);