import { useState, useEffect } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ChatBox from "../components/ChatBox";
import ChatInput from "../components/ChatInput";

import { sendMessageStream } from "../api/chatApi";

function Home() {
const [messages, setMessages] = useState([]);
const [message, setMessage] = useState("");
const [provider, setProvider] = useState("gemini");
const [loading, setLoading] = useState(false);
const [chats, setChats] = useState([]);

const sessionId = "123456";

const getAllChats = async () => {
try {
const response = await fetch(
"http://127.0.0.1:8000/chat/all"
);
  const data = await response.json();

  setChats(data);
} catch (error) {
  console.error(error);
}
};

useEffect(() => {
getAllChats();
}, []);

const handleSendMessage = async () => {
if (!message.trim()) return;

const currentMessage = message;

// Add user's message.
setMessages((prev) => [
  ...prev,
  {
    role: "user",
    content: currentMessage,
  },
]);

setMessage("");
setLoading(true);

try {
  const response = await sendMessageStream({
    session_id: sessionId,
    message: currentMessage,
    provider: provider,
  });

  if (!response.body) {
    throw new Error("No response body.");
  }

  // Create an empty assistant message.
  setMessages((prev) => [
    ...prev,
    {
      role: "assistant",
      content: "",
    },
  ]);

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();

    if (done) break;

    let chunk = decoder.decode(value);

    // Remove SSE prefix if present.
    chunk = chunk.replaceAll("data:", "");

    setMessages((prev) => {
      const updated = [...prev];

      updated[updated.length - 1].content += chunk;

      return updated;
    });
  }

  // Refresh previous chats.
  await getAllChats();

} catch (error) {
  console.error(error);

  setMessages((prev) => [
    ...prev,
    {
      role: "assistant",
      content: "Something went wrong.",
    },
  ]);
} finally {
  setLoading(false);
}
};

return ( <div className="h-screen flex flex-col"> <Navbar />
  <div className="flex flex-1">
    <Sidebar
      provider={provider}
      setProvider={setProvider}
      setMessages={setMessages}
      chats={chats}
    />

    <div className="flex flex-col flex-1">
      <ChatBox messages={messages} />

      <ChatInput
        message={message}
        setMessage={setMessage}
        handleSendMessage={handleSendMessage}
        loading={loading}
      />
    </div>
  </div>
</div>

);
}

export default Home;
