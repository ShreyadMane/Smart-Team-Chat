import { Routes, Route, Link } from "react-router-dom";
import ChatList from "./pages/ChatList";
import ChatWindow from "./pages/ChatWindow";
import NewChat from "./pages/NewChat";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Smart Team Chat</h1>
      <nav style={{ marginBottom: 20 }}>
        <Link to="/">Chat List</Link> |{" "}
        <Link to="/new">New Chat</Link>
      </nav>

      <Routes>
        <Route path="/" element={<ChatList />} />
        <Route path="/chat/:id" element={<ChatWindow />} />
        <Route path="/new" element={<NewChat />} />
      </Routes>
    </div>
  );
}

export default App;
