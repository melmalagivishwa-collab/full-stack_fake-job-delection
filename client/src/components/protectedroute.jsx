import { Navigate } from "react-router-dom";
import { useAuth } from "../context/authcontext";
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

export default ProtectedRoute;