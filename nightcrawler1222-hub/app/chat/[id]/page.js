'use client';

import { useState, useEffect } from 'react';
import { ref, onValue, push, serverTimestamp } from 'firebase/database';
import { db } from '../../../lib/firebase';

export default function ChatRoom({ params }) {
  const { id } = params;
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [userName, setUserName] = useState('');
  const [isJoined, setIsJoined] = useState(false);
  const [sessionRole, setSessionRole] = useState('user'); // 'user' or 'coach'

  // Detect if you're the coach (use URL: /chat/abc123?role=coach)
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const role = urlParams.get('role');
    setSessionRole(role === 'coach' ? 'coach' : 'user');
    // If you're the coach, skip name entry
    if (role === 'coach') {
      setIsJoined(true);
    }
  }, []);

  // Load messages from Firebase
  useEffect(() => {
    if (!isJoined) return;
    const messagesRef = ref(db, `rooms/${id}/messages`);
    onValue(messagesRef, (snapshot) => {
      const msgs = [];
      snapshot.forEach((child) => {
        const data = child.val();
        msgs.push({
          text: data.text,
          sender: data.sender,
          time: data.time
        });
      });
      setMessages(msgs);
    });
  }, [id, isJoined]);

  // Send message
  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const messagesRef = ref(db, `rooms/${id}/messages`);
    push(messagesRef, {
      text: input,
      sender: 'you',
      time: new Date().toLocaleTimeString(),
      timestamp: serverTimestamp()
    });

    setInput('');
  };

  // Auto-scroll
  useEffect(() => {
    const chatBox = document.getElementById('chat-box');
    if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
  }, [messages]);

  // End chat
  const endChat = () => {
    if (confirm("End this session?")) {
      alert("Chat ended. You can close this now.");
    }
  };

  // Show name entry first
  if (!isJoined) {
    return (
      <div style={{
        background: '#0f0f0f',
        color: 'white',
        textAlign: 'center',
        padding: '60px'
      }}>
        <h2 style={{ color: '#00ff88' }}>
          {sessionRole === 'coach' ? 'Starting Session...' : 'Welcome to the Chat'}
        </h2>
        {sessionRole === 'user' ? (
          <>
            <p style={{ color: '#ccc' }}>Enter your Discord or username:</p>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="user#1234"
              style={{
                padding: '10px',
                borderRadius: '5px',
                border: 'none',
                marginBottom: '10px',
                width: '200px'
              }}
            />
            <br />
            <button
              onClick={() => {
                if (userName.trim()) setIsJoined(true);
              }}
              style={{
                background: '#00cc66',
                color: 'white',
                padding: '10px 20px',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              Join Chat
            </button>
          </>
        ) : (
          <p>Starting private session...</p>
        )}
      </div>
    );
  }

  return (
    <div style={{
      background: '#0f0f0f',
      color: 'white',
      fontFamily: 'Arial, sans-serif',
      textAlign: 'center',
      padding: '100px 20px',
      minHeight: '100vh'
    }}>
      <h1 style={{
        fontSize: '3rem',
        color: '#00ff88',
        marginBottom: '10px'
      }}>
        🔒 Private Coaching Room
      </h1>
      <p style={{
        fontSize: '1.2rem',
        color: '#ccc',
        marginBottom: '20px'
      }}>
        Room: <strong>{id}</strong>
      </p>

      {/* Messages */}
      <div
        id="chat-box"
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          height: '60vh',
          overflowY: 'auto',
          border: '1px solid #333',
          borderRadius: '10px',
          padding: '20px',
          background: '#1a1a1a'
        }}
      >
        {messages.length === 0 ? (
          <p style={{ color: '#666' }}>No messages yet...</p>
        ) : (
          messages.map((msg, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                justifyContent: msg.sender === 'you' ? 'flex-end' : 'flex-start',
                margin: '10px 0'
              }}
            >
              <div
                style={{
                  background: msg.sender === 'you' ? '#0070f3' : '#2a2a2a',
                  color: 'white',
                  padding: '10px 15px',
                  borderRadius: '18px',
                  maxWidth: '70%',
                  wordWrap: 'break-word'
                }}
              >
                {msg.text}
                <div style={{
                  fontSize: '0.7rem',
                  color: '#ccc',
                  textAlign: 'right',
                  marginTop: '4px'
                }}>
                  {msg.time}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={sendMessage} style={{
        maxWidth: '800px',
        margin: '30px auto 0',
        display: 'flex',
        gap: '10px'
      }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          style={{
            flex: 1,
            padding: '15px',
            border: 'none',
            borderRadius: '8px',
            background: '#222',
            color: 'white'
          }}
        />
        <button
          type="submit"
          style={{
            background: '#00cc66',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            padding: '0 25px',
            fontWeight: 'bold'
          }}
        >
          Send
        </button>
      </form>

      {/* End Chat Button (Only for Coach) */}
      {sessionRole === 'coach' && (
        <button
          onClick={endChat}
          style={{
            background: '#ff0000',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '8px',
            fontWeight: 'bold',
            marginTop: '20px',
            cursor: 'pointer'
          }}
        >
          🔚 End Chat
        </button>
      )}
    </div>
  );
}