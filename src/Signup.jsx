import {useAuth} from "./useAuthHook";

function Signup() {
    const {isLoggedIn, login, logout} = useAuth();
    console.log(isLoggedIn);
  return (
    <div>
        <button onClick={()=>login()}>Signin</button>
        {isLoggedIn && <h1>...LoggedIn...</h1>}
        {!isLoggedIn && <h1>...Not LoggedIn...</h1>}
        <button onClick={logout}>Signout</button>

    </div>
    );
}

export default Signup;
