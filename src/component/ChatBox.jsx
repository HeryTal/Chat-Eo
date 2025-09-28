import React, { useState, useEffect, useRef, useMemo, useLayoutEffect } from "react";
import defaultAvatar from "../assets/default.jpg";
import logo from "../assets/logo.png";
import { RiSendPlaneFill } from "react-icons/ri";
import { formatTimestamp } from "../utils/formatTimestamp"; 
import { messageData } from "../data/MessageData"; 
import { auth } from "../firebase/firebase";
import { sendMessage} from "../firebase/firebase";
import { listenForMessages } from "../firebase/firebase";
import "./Chatbox.css";

export default function Chatbox({ selectedUser }) {
  const [messages, setMessages] = useState([]);
  const [messageText, sendMessageText] = useState("");
  const scrollRef = useRef(null);

  // Récupération de l'utilisateur connecté
  const user1 = auth?.currentUser;
  const user2 = selectedUser;

  // Création sécurisée du chatId
  const chatId = auth?.currentUser?.uid < selectedUser?.uid
    ? `${auth?.currentUser?.uid}-${selectedUser?.uid}`
    : `${selectedUser?.uid}-${auth?.currentUser?.uid}`;

  const senderEmail = auth?.currentUser?.email;
  
  console.log(user1);
  console.log(user2);
  console.log(chatId);
  

  // Charger des messages factices pour le test
  useEffect(() => {
    listenForMessages(chatId, setMessages);
  }, [chatId]);

  // Scroll auto vers le bas quand un message arrive
  useLayoutEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Tri des messages par timestamp
  const sortedMessages = useMemo(() => {
    return [...messages].sort((a, b) => {
      const aTimestamp = a?.timestamp?.seconds + a?.timestamp?.nanoseconds / 1e9;
      const bTimestamp = b?.timestamp?.seconds + b?.timestamp?.nanoseconds / 1e9;
      return aTimestamp - bTimestamp;
    });
  }, [messages]);

  // Envoyer un message
  const handleSendMessage = async (e) => {
    e.preventDefault();

    const newMessage = {
      text: messageText,
      timestamp: {
        seconds: Math.floor(Date.now() / 1000),
        nanoseconds: (Date.now() % 1000) * 1e6,
      },
      sender: senderEmail,
    };

    // Envoi à Firebase
    await sendMessage(messageText, chatId, user1?.uid, user2?.uid);

    // Mise à jour locale immédiate
    setMessages((prevMessages) => [...prevMessages, newMessage]);
    sendMessageText("");
  };

  return (
    <>
    {selectedUser ? (
      <section className="chatbox-container">
        <header className="chatbox-header">
          <main className="chatbox-user-info">
            <span>
              <img
                src={selectedUser?.image || defaultAvatar}
                className="chatbox-avatar"
                alt="avatar"
              />
            </span>
            <span>
              <h3>{selectedUser?.fullName || "Chat-EO User"}</h3>
              <p>@{selectedUser?.username || "Chat-EO User"}</p>
            </span>
          </main>
        </header>

        <main className="chatbox-main">
          <section className="chatbox-messages-container">
            <div ref={scrollRef} className="chatbox-messages">
              {sortedMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`chatbox-message ${
                    msg?.sender === senderEmail
                      ? "chatbox-message-sent"
                      : "chatbox-message-received"
                  }`}
                >
                  {msg?.sender !== senderEmail && (
                    <img
                      src={defaultAvatar}
                      className="chatbox-message-avatar"
                      alt="avatar"
                    />
                  )}
                  <span className="chatbox-message-content">
                    <div className="chatbox-message-bubble">
                      <h4>{msg.text}</h4>
                    </div>
                    <p className="chatbox-message-time">
                      {formatTimestamp(msg?.timestamp)}
                    </p>
                  </span>
                </div>
              ))}
            </div>
          </section>

          <div className="chatbox-input-container">
            <form onSubmit={handleSendMessage} className="chatbox-input-form">
              <input
                value={messageText}
                onChange={(e) => sendMessageText(e.target.value)}
                placeholder="Write your message..."
                type="text"
                className="chatbox-input-field"
              />
              <button type="submit" className="chatbox-send-btn">
                <RiSendPlaneFill />
              </button>
            </form>
          </div>
        </main>
      </section>): (

        <section className="chatbox-empty">
          <div className="chatbox-empty-content">
            <img src={logo} alt="logo" width={100} />
            <h1>Welcome to Chat-eo</h1>
            <p>Connect and chat with friends easily, securely, fast and free</p>
          </div>
        </section>
        
      )}     
    </>
  );
}
