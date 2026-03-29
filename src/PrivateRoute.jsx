import {useAuth} from "./useAuth";
import { Navigate } from "react-router-dom";

function PrivateRoute({children}) {
  const {isLoggedIn} = useAuth();
  console.log(isLoggedIn);
  return (
    isLoggedIn ? children : <Navigate to="/login" replace/>
  );
}

export default PrivateRoute;
