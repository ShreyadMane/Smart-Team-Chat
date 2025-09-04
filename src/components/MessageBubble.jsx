export default function MessageBubble({ author, text, time, isUser }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        marginBottom: "8px",
      }}
    >
      <div
        style={{
          maxWidth: "70%",
          padding: "10px",
          borderRadius: "12px",
          background: isUser ? "#007bff" : "#f1f1f1",
          color: isUser ? "white" : "black",
        }}
      >
        <div>{text}</div>
        <div style={{ fontSize: "0.7em", textAlign: "right", marginTop: "4px" }}>
          {time}
        </div>
      </div>
    </div>
  );
}
