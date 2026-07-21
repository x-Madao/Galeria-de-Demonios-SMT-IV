import { Navigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";


function ProtectedRoute({ children }) {
  const {userLogueado} = useAuth();

  if(!userLogueado){
    return <Navigate to='/' replace />;
  }

  return children;
}

export default ProtectedRoute