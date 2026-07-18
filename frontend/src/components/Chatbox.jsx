function ChatBox({ messages }) {
  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">
            Welcome to Multi-LLM Chatbot
          </h1>

          <p className="mb-2">Chat with Gemini and Groq.</p>

          <div className="mt-6 space-y-2">
            <p>✓ Multi Provider Support</p>
            <p>✓ Redis Conversation Memory</p>
            <p>✓ SSE Streaming</p>
            <p>✓ Session Based Chats</p>
            <p>✓ Docker Redis</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-4">
      {messages.map((message, index) => (
        <div
          key={index}
          className={`p-4 rounded-lg max-w-3xl ${
            message.role === "user"
              ? "bg-blue-100 ml-auto"
              : "bg-gray-100"
          }`}
        >
          <p className="font-semibold mb-1">
            {message.role === "user" ? "You" : "AI"}
          </p>

          <p>{message.content}</p>
        </div>
      ))}
    </div>
  );
}

export default ChatBox;