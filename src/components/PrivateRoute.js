import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const user = localStorage.getItem("registerUser");
  return user ? children : <Navigate to="/quiz/login" />;
}
