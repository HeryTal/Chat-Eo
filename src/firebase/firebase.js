 import {initializeApp} from 'firebase/app';
import {checkActionCode, getAuth} from 'firebase/auth';
import {getFirestore,collection, onSnapshot, serverTimestamp} from 'firebase/firestore';
import {getStorage} from 'firebase/storage';
import { getAnalytics } from "firebase/analytics";
import { LuAsterisk } from 'react-icons/lu';
import { doc, getDoc, setDoc, updateDoc, addDoc } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyC-Sm5HbCC5P_zxxRhwj8zJ3epddXD7e1c",
  authDomain: "chat-app-570c6.firebaseapp.com",
  projectId: "chat-app-570c6",
  storageBucket: "chat-app-570c6.firebasestorage.app",
  messagingSenderId: "1016279228971",
  appId: "1:1016279228971:web:e66a11fbfc3cfbce9dc06e",
  measurementId: "G-4R31XF80DP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);


export const listenForChats = (setChats) => {
  const chatsRef = collection(db, "chats");
  const unsubscribe = onSnapshot(chatsRef, (snapshot) => {
    const chatList = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    const filteredChats = chatList.filter((chat) =>
      chat?.users?.some((user) => user.email === auth.currentUser.email)
    );

    setChats(filteredChats);
  });

  return unsubscribe;
};
// ...existing code...
export const sendMessage = async (messageText, chatId, user1, user2) => {
    const chatRef = doc(db, "chats", chatId);

    // Correction ici : utilise "users" et passe la référence à getDoc
    const user1Doc = await getDoc(doc(db, "user", user1)); 
    const user2Doc = await getDoc(doc(db, "user", user2));

    const user1Data =  user1Doc.data();
    const user2Data = user2Doc.data();

    const chatDoc = await getDoc(chatRef);

    if (!chatDoc.exists()) {
        await setDoc(chatRef, {
            users: [user1Data, user2Data],
            LastMessage: messageText,
            lastMessageTimestamp: serverTimestamp(),
        });
    } else {
        await updateDoc(chatRef, {
            lastMessage: messageText,
            lastMessageTimestamp: serverTimestamp(),
        });
    }

    const messageRef = collection(db, "chats", chatId, "messages");

    await addDoc(messageRef, {
        text: messageText,
        sender: auth.currentUser.email,
        timestamp: serverTimestamp(),
    });
}

export const listenForMessages = (chatId, setMessages) => { 
    const chatRef = collection(db, "chats", chatId, "messages");    
    onSnapshot(chatRef, (snapshot) => {
        const messages = snapshot.docs.map((doc) =>
        doc.data());
        setMessages(messages)
    })
}

export { auth, db };