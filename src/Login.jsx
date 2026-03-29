// import {useAuth} from "./useAuth";
import { useContext} from "react";
import { AuthContext } from "./AuthContext";

function Login() {
    // const {login} = useAuth();
    const {login} = useContext(AuthContext);
  return (
    <div>
      
        <button onClick={login}>Login</button>
    </div>
    );
}

export default Login;
