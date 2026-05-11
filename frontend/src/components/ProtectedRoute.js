import React from "react";
import { Navigate } from "react-router-dom";

/**
 * ProtectedRoute Component
 * Redirects to login if token is not found in localStorage
 */
const ProtectedRoute = ({ element }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return element;
};

export default ProtectedRoute;
