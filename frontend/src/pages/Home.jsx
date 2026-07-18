import { useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ChatBox from "../components/ChatBox";
import ChatInput from "../components/ChatInput";

import { sendMessage } from "../api/chatApi";

function Home() {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [provider, setProvider] = useState("gemini");
  const [loading, setLoading] = useState(false);
  const sessionId = "123456";
  const handleSendMessage = async () => {
    if (!message.trim()) return;
    const userMessage = {
      role: "user",
      content: message,
    };
    setMessages((prev) => [...prev, userMessage]);
    const currentMessage = message;
    setMessage("");
    setLoading(true);
    try {
      const response = await sendMessage({
        session_id: sessionId,
        message: currentMessage,
        provider: provider,
      });
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.response,
        },
      ]);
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

  return (
    <div className="h-screen flex flex-col">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar
          provider={provider}
          setProvider={setProvider}
          setMessages={setMessages}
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
