import React from 'react'
import { RiChatAiLine, RiFolderUserLine, RiNotificationLine, RiFile4Line, RiBardLine, RiShutDownLine, RiArrowDownSFill } from 'react-icons/ri';
import logo from '../assets/logo.png'; 
import './Navlinks.css'; 
import {signOut} from 'firebase/auth';
import {auth} from '../firebase/firebase'


export default function NavLinks () {

    const handleLogout = async () => {
        try {
            await signOut(auth)


        } catch (error){
            console.log(error)
        }

    }


   return (
        <section className="nav-section">
            <main className="nav-main">
                <div className="nav-logo">
                    <span>
                        <img src={logo} alt="Logo" style={{width:'20 px'}} className="logo-img"/>
                    </span>
                </div>

                <ul className="nav-list">
                    <li><button className="nav-btn"><RiChatAiLine /></button></li>
                    <li><button className="nav-btn"><RiFolderUserLine /></button></li>
                    <li><button className="nav-btn"><RiNotificationLine /></button></li>
                    <li><button className="nav-btn"><RiFile4Line /></button></li>
                    <li><button className="nav-btn"><RiBardLine /></button></li>
                    <li><button className="nav-btn" onClick={handleLogout}><RiShutDownLine /></button></li>
                </ul>

                <button className="nav-toggle">
                    <RiArrowDownSFill />
                </button>
            </main>
        </section>
    );
}
