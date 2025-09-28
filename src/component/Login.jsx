import React, { useState } from 'react'
import { FaSignInAlt } from "react-icons/fa";
import "./Login.css"; // Import du CSS séparé
import {signInWithEmailAndPassword} from "firebase/auth";
import {auth} from '../firebase/firebase';
import logo from '../assets/logo.png';



export default function Login ({isLogin,setIsLogin}) {

  const [userData, setUserData] = useState({email: '', password: ''});
  const [isLoading,setIsLoading] = useState(false);


  const handleChangeUserData = (e) => {
    const { name, value } = e.target;
    setUserData(prevState => ({
     ...prevState,
      [name]: value
    }));
  };
  
  const handleAuth = async (e) => {
    setIsLoading(true)
    try {
      await signInWithEmailAndPassword (auth,userData?.email,userData?.password)
    }
    catch (error) {
      console.error("Error during authentication:", error);
      alert(error.message)
  } finally{
    setIsLoading(false)
  }
  
  }


   return (
    <section className="login-background">
      <div className="login-card">
        <div className='login-header'>
          <img src={logo} alt="" className="logo"/>
          <h1>Sign In</h1>
          <p>Welcome back, login to continue</p>
        </div>
        <form onSubmit={handleAuth}>
          <div>
            <input
              type="email"
              name='email'
              value={userData.email}
              onChange={handleChangeUserData}
              placeholder="Email"
              required
            />
          </div>
          <div>
            <input
              type="password"
              name='password'
              value={userData.password}
              onChange={handleChangeUserData}
              placeholder="Password"
              required
            />
          </div>
          <div>
            <button type="submit" disabled={isLoading}>
              {isLoading ? (
                <div className="loading-container">
                  <div className="spinner"></div>
                  <span>Signing in...</span>
                </div>
              ) : (
                <>
                  Login <FaSignInAlt />
                </>
              )}
            </button>
          </div>
        </form>
        <div className="bottom-text">
          <button onClick={() => setIsLogin(!isLogin)}>
            Don't have an account yet? Sign Up
          </button>
        </div>
      </div>
    </section>
  );
}
