import React, { useState } from 'react'
import { RiSearchLine } from 'react-icons/ri'
import { FaSearch, FaTimes  } from 'react-icons/fa'
import defaultAvatar from '../assets/default.jpg'
import './SearchModal.css' // Import du CSS séparé
import { db } from '../firebase/firebase'
import { getDocs, query, collection, where } from "firebase/firestore";




export default function SearchModal ({startChat}) {
    const [isModalOpen,setIsModalOpen] = useState(false);
    const[searchTerm,setSearchTerm]= useState("");
    const [users,setUsers]=useState([])

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    const handleSearch = async ()=> {
        if(!searchTerm.trim()){
            alert("please enter a search term")
            return
        }
        try{
            const normalizedSearchTerm = searchTerm.toLowerCase();
            const q = query(
                collection(db,"user"),
                where("username",">=",normalizedSearchTerm),
                where("username","<=",normalizedSearchTerm + "\uf8ff"),
            )

            const querySnapshot = await getDocs(q);
            const foundUsers =[];

            querySnapshot.forEach((doc)=>{
                foundUsers.push(doc.data())
            })

            setUsers(foundUsers);

            if(foundUsers.length === 0){
                alert("no users found")
            }

        } catch(error){
                console.log(error)
        }

    }


    return (
        <div>
            <button onClick={openModal} className="search-open-btn">
                <RiSearchLine />
            </button>

            {isModalOpen && (
                <div className="modal-overlay" onClick={closeModal}>
                <div className="modal-container" onClick={(e)=>e.stopPropagation()}>
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3>Search Chat</h3>
                            <button onClick={closeModal} className="modal-close-btn">
                                <FaTimes  />
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="search-bar">
                                <input onChange={(e)=>setSearchTerm(e.target.value)} type="text" placeholder="Search users" />
                                <button onClick={handleSearch}>
                                    <FaSearch />
                                </button>
                            </div>

                            <div className="search-results">
                                {users.map((user) => (
                                    <div key={user.uid} className="search-user-item" onClick={()=>{
                                        startChat(user)
                                        closeModal()
                                    }}>
                                        <img src={user?.image || defaultAvatar} alt="" />
                                        <span>
                                            <h2>{user?.fullName}</h2>
                                            <p>@{user?.username}</p>
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )}
            
        </div>
    );
}
