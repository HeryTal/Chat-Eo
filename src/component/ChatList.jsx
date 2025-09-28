import React, { useState, useEffect, useMemo } from "react";
import defaultAvatar from "../assets/default.jpg";
import { RiMore2Fill } from "react-icons/ri";
import SearchModal from "./SearchModal";
import { formatTimestamp } from "../utils/formatTimestamp";
import "./Chatlist.css";
import { auth, listenForChats,db } from "../firebase/firebase";
import { collection, query, onSnapshot, orderBy, doc, getDoc, setDoc, updateDoc, addDoc } from "firebase/firestore";

export default function Chatlist({ setSelectedUser }) {
  const [chats, setChats] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
  if (!auth.currentUser) return; // sécurité

  const userDocRef = doc(db, "user", auth.currentUser.uid);

  const unsubscribe = onSnapshot(userDocRef, (docSnap) => {
    if (docSnap.exists()) {
      setUser(docSnap.data());
    }
  });

  return unsubscribe;
}, []); 

  useEffect(() => {
    // Écoute les chats en temps réel
    const unsubscribe = listenForChats(setChats);
    return () => unsubscribe();
  }, []);

  // Trie les chats par dernier message (du plus récent au plus ancien)
  const sortedChats = useMemo(() => {
    return [...chats].sort(
      (a, b) =>
        new Date(b.lastMessageTimestamp?.seconds * 1000 || 0) -
        new Date(a.lastMessageTimestamp?.seconds * 1000 || 0)
    );
  }, [chats]);

  // Lance le chat avec un utilisateur sélectionné
  const startChat = (user) => {
    setSelectedUser(user);
  };

  return (
    <div className="chatlist-container">
      {/* Header */}
      <header className="chatlist-header">
        <main className="chatlist-user-info">
          <img src={defaultAvatar} className="chatlist-avatar" alt="User Avatar" />
          <span>
            <h3>{user?.fullName}</h3>
            <p>@{user?.username}</p>
          </span>
        </main>
        <button className="chatlist-more-btn">
          <RiMore2Fill />
        </button>
      </header>

      {/* Messages Header */}
      <div className="chatlist-messages-header">
        <h3>Messages</h3>
        <SearchModal startChat={startChat} />
      </div>

      {/* Liste des chats */}
      <main className="chatlist-messages">
        {sortedChats.map((chat) => {
          // On filtre les utilisateurs pour ne pas inclure l'utilisateur courant
          const otherUsers = chat.users?.filter(
            (user) => user.email !== auth.currentUser.email
          );

          return otherUsers?.map((user) => (
            <button
              key={`${chat.id}-${user.uid}`} // clé unique combinant chat et utilisateur
              className="chatlist-message-item"
              onClick={() => startChat(user)}
            >
              <div className="chatlist-message-row">
                <img
                  src={user.image || defaultAvatar}
                  className="chatlist-message-avatar"
                  alt="User Avatar"
                />
                <div className="chatlist-message-content">
                  <div className="chatlist-message-top">
                    <h2>{user.fullName || "ChatFrik User"}</h2>
                    <p className="chatlist-message-timestamp">
                      {formatTimestamp(chat.lastMessageTimestamp)}
                    </p>
                  </div>
                  <p className="chatlist-message-text">
                    {chat.lastMessage || "Pas de message"}
                  </p>
                </div>
              </div>
            </button>
          ));
        })}
      </main>
    </div>
  );
}
