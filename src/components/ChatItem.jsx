import { Link } from "react-router-dom";

export default function ChatItem({ chat }) {
  return (
    <Link 
      to={`/chat/${chat.id}`} 
      style={{
        display: "block",
        padding: "12px 16px",
        marginBottom: "8px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        textDecoration: "none",
        color: "black",
        background: "white",
        boxShadow: "0 1px 2px rgba(0,0,0,0.05)"
      }}
    >
      <div style={{ fontWeight: "bold", marginBottom: "4px" }}>
        {chat.name}
      </div>
      <div style={{ fontSize: "0.9em", color: "#555" }}>
        {chat.lastMessage}
      </div>
      <div style={{ fontSize: "0.8em", color: "gray", textAlign: "right" }}>
        {chat.time}
      </div>
    </Link>
  );
}
