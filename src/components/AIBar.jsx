export default function AIBar({ onSummarize, onSuggest }) {
  return (
    <div style={{ display: "flex", gap: "10px", marginTop: "12px" }}>
      <button onClick={onSummarize}>Summarize Thread</button>
      <button onClick={onSuggest}>Smart Reply Suggestion</button>
    </div>
  );
}
