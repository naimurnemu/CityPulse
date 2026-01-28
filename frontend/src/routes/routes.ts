import type React from "react";
import LandingPage from "../pages/LandingPage/LandingPage";
import type { JSX } from "react";

interface Route {
  path: string;
  component: React.ReactElement<JSX.Element>;
  exact: boolean;
}

const publicRoutes = [
  {
    path: "/",
    component: () => import("../pages/LandingPage/LandingPage"),
    exact: true,
  },
  {
    path: "/login",
    component: () => import("../pages/LoginPage/LoginPage"),
    exact: true,
  },
  // {
  //   path: "/register",
  //   component: () => import("../pages/RegisterPage/RegisterPage"),
  //   exact: true,
  // },
  // {
  //   path: "/forgot-password",
  //   component: () => import("../pages/ForgotPasswordPage/ForgotPasswordPage"),
  //   exact: true,
  // },
  // {
  //   path: "/reset-password",
  //   component: () => import("../pages/ResetPasswordPage/ResetPasswordPage"),
  //   exact: true,
  // },
];



export { publicRoutes };