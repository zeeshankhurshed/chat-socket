import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const socket = io("http://localhost:4000"); // connect to backend

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [myId, setMyId] = useState("");

  useEffect(() => {
    // store my socket id when connected
    socket.on("connect", () => {
      setMyId(socket.id);
    });

    // listen for messages from server
    socket.on("message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("connect");
      socket.off("message");
    };
  }, []);

  const sendMessage = (e) => {
    e.preventDefault();
    if (input.trim()) {
      socket.emit("send message", input);
      setInput("");
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-xl font-bold mb-4">Chat App</h1>

      <ul
        id="messages"
        className="border p-3 h-64 overflow-y-auto bg-gray-100 rounded mb-4"
      >
        {messages.map((msg, index) => (
          <li
            key={index}
            className={`p-1 ${
              msg.id === myId ? "text-blue-600 font-semibold" : "text-black"
            }`}
          >
            {msg.id === myId ? "You" : `User`} : {msg.message}
          </li>
        ))}
      </ul>

      <form onSubmit={sendMessage} className="flex gap-2">
        <input
          id="input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoComplete="off"
          className="flex-1 border px-2 py-1 rounded"
          placeholder="Type your message..."
        />
        <button
          id="send"
          className="bg-blue-500 text-white px-4 py-1 rounded"
        >
          Send
        </button>
      </form>
    </div>
  );
}
