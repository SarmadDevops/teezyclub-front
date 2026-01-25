import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (!isLoggedIn) {
    // Redirect to login if not logged in
    return <Navigate to="/" replace />;
  }

  return children;
}
