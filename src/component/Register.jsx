import React, { useState } from "react";
import { FaUserPlus } from "react-icons/fa";
import './Register.css';
import {createUserWithEmailAndPassword} from 'firebase/auth'
import {auth,db} from "../firebase/firebase"
import { doc, setDoc } from "firebase/firestore";
import logo from '../assets/logo.png';


export default function Register ({isLogin,setIsLogin}) {

const [userData, setUserData] = useState({
  fullName: '',email: '', password: ''
});
const [isLoading,setIsLoading] = useState(false);

const handleChangeUserData = (e) => {
  const { name, value } = e.target;
  setUserData(prevState => ({
   ...prevState,
    [name]: value
  }));
};

const handleAuth = async (e) => {
  try {
    const userCredential = await createUserWithEmailAndPassword (auth,userData?.email,userData?.password)
    const user =userCredential.user;

    const userDocRef = doc(db,"user",user.uid);

    await setDoc(userDocRef,{
      uid:user.uid,
      email:user.email,
      username:user.email?.split("@")[0],
      fullName:userData.fullName,
      image:"",

    })

  }
  catch (error) {
    console.error("Error during authentication:", error);
}
finally{
    setIsLoading(false)
  }

}

  return (
    <section className="register-section">
      <div className="register-card">
        <div className="register-header">
          <img src={logo} alt="" className="logo"/>

          <h1>Sign Up</h1>
          <p>Welcome, create an account to continue</p>
        </div>
        <div className="register-inputs">
          <input type="text" name="fullName" placeholder="Full Name" onChange={handleChangeUserData}  />
          <input type="email" name="email" placeholder="Email" onChange={handleChangeUserData} />
          <input type="password" name="password" placeholder="Password" onChange={handleChangeUserData} />
        </div>
        <div className="register-button">
          <button  disabled={isLoading} onClick={handleAuth}>
                     {
                      isLoading ? (
                        <>Processing...</>
          
                      ) : (
                      <>  Register <FaUserPlus /></>
                      )}
          
                    </button>
        </div>
        <div className="register-footer">
          <button onClick={()=> setIsLogin(!isLogin)}>
            Already have an account? Sign In
          </button>
        </div>
      </div>
    </section>
  );
};

