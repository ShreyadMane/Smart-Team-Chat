import { useParams } from "react-router-dom";
import { useState } from "react";
import { useChat } from "../ChatContext";
import MessageBubble from "../components/MessageBubble";
import AIBar from "../components/AIBar";

export default function ChatWindow() {
  const { id } = useParams();
  const { messages, addMessage } = useChat();
  const thread = messages[id] || [];

  const [summary, setSummary] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [input, setInput] = useState("");

  const handleSummarize = () => {
    setSummary("Summary: Team aligned on lighter header; Mira to upload updates; no blockers.");
  };

  const handleSuggest = () => {
    setSuggestions(["Looks good!", "Can we ship today?", "Please share the link."]);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    addMessage(id, "You", input);
    setInput("");
  };

  return (
    <div>
      <h2>Chat Window - {id}</h2>

      <div style={{ border: "1px solid #ccc", padding: 10, borderRadius: 8, minHeight: "300px" }}>
        {thread.map((msg) => (
          <MessageBubble
            key={msg.id}
            author={msg.author}
            text={msg.text}
            time={msg.time}
            isUser={msg.author === "You"}
          />
        ))}
      </div>

      <AIBar onSummarize={handleSummarize} onSuggest={handleSuggest} />

      {summary && (
        <div style={{ marginTop: "12px", padding: "10px", background: "#e7f3ff", borderRadius: "8px" }}>
          {summary}
        </div>
      )}

      {suggestions.length > 0 && (
        <div style={{ marginTop: "12px" }}>
          <strong>Suggestions:</strong>
          <div style={{ display: "flex", gap: "8px", marginTop: "6px" }}>
            {suggestions.map((s, i) => (
              <button key={i} onClick={() => setInput(s)}>{s}</button>
            ))}
          </div>
        </div>
      )}

      {/* input box */}
      <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ flex: 1, padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}
