// import { Navigate, Outlet } from "react-router-dom";
// import { PATH } from "@/constant/path";
// import { getCookie } from "@/lib/utils/get-cookie";
// import { ACCESS_TOKEN } from "@/constant";

// const PublicRouteWrapper = () => {
//   // Check if the user is logged in by verifying the presence of an access token in cookies
//   const isLoggedIn = !!getCookie(ACCESS_TOKEN);

//   // If logged in, redirect to dashboard; otherwise render the public route's children
//   return isLoggedIn ? <Navigate to={PATH.dashboard.dashboard} /> : <Outlet />;
// };

// export default PublicRouteWrapper;
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { ACCESS_TOKEN } from '@/constant';
import { PATH } from '@/constant/path';
import { getCookie } from '@/lib/utils/get-cookie';

const PublicRouteWrapper: React.FC = () => {
  const isLoggedIn = !!getCookie(ACCESS_TOKEN);

  // Redirect to dashboard if already logged in
  return isLoggedIn ? <Navigate to={PATH.dashboard.dashboard} replace /> : <Outlet />;
};

export default PublicRouteWrapper;
