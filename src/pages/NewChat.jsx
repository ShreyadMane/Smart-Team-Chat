import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useChat } from "../ChatContext";

export default function NewChat() {
  const [name, setName] = useState("");
  const [icebreaker, setIcebreaker] = useState("");
  const navigate = useNavigate();
  const { addChat } = useChat();

  const handleIcebreaker = () => {
    if (!name) {
      alert("Enter participant name first!");
      return;
    }
    setIcebreaker(
      `Hi ${name}! 👋 Excited to kick off this chat—what’s the best way to collaborate on this?`
    );
  };

  const handleCreateChat = () => {
    if (!name) {
      alert("Please enter a name");
      return;
    }
    const newId = "new-" + Date.now();
    addChat(newId, name, icebreaker || "Hello!");
    navigate(`/chat/${newId}`);
  };

  return (
    <div>
      <h2>New Chat</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "400px" }}>
        <input
          type="text"
          placeholder="Enter participant name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
        />

        <button onClick={handleIcebreaker}>Generate Icebreaker</button>

        {icebreaker && (
          <div style={{ background: "#f9f9f9", padding: "10px", borderRadius: "8px" }}>
            <strong>Icebreaker:</strong> {icebreaker}
          </div>
        )}

        <button onClick={handleCreateChat}>Create Chat</button>
      </div>
    </div>
  );
}
