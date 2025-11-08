import React from 'react';
// import { ACCESS_TOKEN } from "@/constant";
// import { PATH } from "@/constant/path";
// import { getCookie } from "@/utils/cookie";
// import { Navigate, useLocation } from "react-router-dom";

const PrivateRouteWrapper: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  // const isLoggedIn = !!getCookie(ACCESS_TOKEN);
  // const location = useLocation();

  // // If user is not logged in, navigate to the login page
  // if (!isLoggedIn) {
  //   return <Navigate to={PATH.auth.login} replace />;
  // }
  // return <Navigate to={PATH.auth.login} replace />;

  // if (location.pathname === "/") {
  //   return <Navigate to={PATH.dashboard.dashboard} replace />;
  // }

  return <>{children}</>;
};

export default PrivateRouteWrapper;
