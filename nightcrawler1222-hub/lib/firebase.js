// lib/firebase.js
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyBRuSgRSrd3nYrqrYQj9ZozmwDg4TtPxEo",
  authDomain: "nightcrawler1222-chat.firebaseapp.com",
  databaseURL: "https://nightcrawler1222-chat-default-rtdb.firebaseio.com",
  projectId: "nightcrawler1222-chat",
  storageBucket: "nightcrawler1222-chat.firebasestorage.app",
  messagingSenderId: "925101744163",
  appId: "1:925101744163:web:8d6b56dd36c65cdeac5196",
  measurementId: "G-2P3ZD9EKGQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get the Realtime Database
export const db = getDatabase(app);