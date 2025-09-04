import { useChat } from "../ChatContext";
import ChatItem from "../components/ChatItem";
import { Link } from "react-router-dom";

export default function ChatList() {
  const { chats } = useChat();

  return (
    <div style={{ position: "relative", minHeight: "80vh" }}>
      <h2>Chat List</h2>
      <div>
        {chats.map((chat) => (
          <ChatItem key={chat.id} chat={chat} />
        ))}
      </div>

      <Link
        to="/new"
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          background: "#007bff",
          color: "white",
          padding: "14px 20px",
          borderRadius: "50%",
          fontSize: "20px",
          textDecoration: "none",
          textAlign: "center",
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
        }}
      >
        +
      </Link>
    </div>
  );
}
