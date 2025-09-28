import './App.css';
import ChatList from './component/ChatList';
import ChatBox from './component/ChatBox';
import Navlinks from './component/Navlinks';
import {auth} from './firebase/firebase'
import { useEffect, useState } from 'react';
import Register from './component/Register';
import Login from './component/Login'


function App() {

  const[isLogin, setIsLogin] = useState(true)
  const [user,setUser] = useState(null)
  const [selectedUser,setSelectedUser] = useState(null)


  useEffect(()=>{
    const currentUser = auth.currentUser;

    if (currentUser){
      setUser(currentUser);
    }

    const unsubscribe = auth.onAuthStateChanged((user)=>{
      setUser(user);
    })

    return () =>unsubscribe()

  },[])

  return (

    <div>
      {user? (
      <div className="app-container">
            <div className="sidebar">
              <Navlinks className="navlinks" />
              <ChatList className="chatlist" setSelectedUser={setSelectedUser} />
            </div>
            <div className="chatbox" >
              <ChatBox selectedUser={selectedUser}/>
            </div>
          </div>
        ):(

          <div>
            {isLogin ? 
            <Login isLogin={isLogin} setIsLogin={setIsLogin}/>:
            <Register isLogin={isLogin} setIsLogin={setIsLogin} />            
          }  
              

          </div>
        
        )}
          
    </div>
  );
}

export default App;
