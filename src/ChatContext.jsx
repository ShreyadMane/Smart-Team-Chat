import { createContext, useContext, useState, useEffect } from "react";
import initialChats from "./data/chats.json";
import initialMessages from "./data/messages.json";

const ChatContext = createContext();

export function ChatProvider({ children }) {
  const [chats, setChats] = useState(() => {
    const saved = localStorage.getItem("chats");
    return saved ? JSON.parse(saved) : initialChats;
  });

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("messages");
    return saved ? JSON.parse(saved) : initialMessages;
  });

  // persist to localStorage
  useEffect(() => {
    localStorage.setItem("chats", JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(messages));
  }, [messages]);

  const addChat = (id, name, firstMessage) => {
    const newChat = {
      id,
      name,
      lastMessage: firstMessage,
      time: "Now",
    };
    setChats((prev) => [newChat, ...prev]);
    setMessages((prev) => ({
      ...prev,
      [id]: [{ id: "m0", author: "You", text: firstMessage, time: "Now" }],
    }));
  };

  const addMessage = (chatId, author, text) => {
    setMessages((prev) => {
      const updated = {
        ...prev,
        [chatId]: [
          ...(prev[chatId] || []),
          { id: "m" + Date.now(), author, text, time: "Now" },
        ],
      };
      return updated;
    });
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId ? { ...c, lastMessage: text, time: "Now" } : c
      )
    );
  };

  return (
    <ChatContext.Provider value={{ chats, messages, addChat, addMessage }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  return useContext(ChatContext);
}
