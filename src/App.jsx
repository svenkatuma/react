import './App.css'
import Navbar from './Navbar';
import Home from './Home';
import Todo from './Todo'
import Products from './Products';
import Orders from './Orders';
import Cart from './Cart';
import {Routes, Route} from "react-router-dom";
import PageNotFound from './PageNotFound';
import Login from './Login';
import Signup from './Signup';
import PrivateRoute from "./PrivateRoute";
import { AuthContext } from "./AuthContext";
import { useState} from "react";
import { useNavigate } from "react-router-dom";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate()
  const login =()=>{
      setIsLoggedIn(true);
      navigate("/", {replace:true});
  };
  const logout =()=>{
      setIsLoggedIn(false);
      navigate("/login", {replace:true});
  };
  return (
    <>
     <AuthContext.Provider value={{isLoggedIn, login, logout}}>
      <div className="container">
        {isLoggedIn && <Navbar/>}
      </div>
      <Routes>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/" element={
          <PrivateRoute>
            <Home/>
          </PrivateRoute>
          }/>
        <Route path="/todo" element={
          <PrivateRoute>
            <Todo/>
          </PrivateRoute>}/>
        <Route path="/products" element={
          <PrivateRoute>
            <Products/>
          </PrivateRoute>}/>
        <Route path="/orders" element={
          <PrivateRoute>
            <Orders/>
          </PrivateRoute>}/>
        <Route path="/cart" element={
          <PrivateRoute>
            <Cart/>
          </PrivateRoute>}/>
        <Route path="*" element={<PageNotFound/>}/>
      </Routes>
    </AuthContext.Provider>
  </>
  )
}

export default App;
