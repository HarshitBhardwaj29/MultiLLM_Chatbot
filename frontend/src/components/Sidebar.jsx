function Sidebar({provider,setProvider,setMessages,chats,}) {
  const handleNewChat = () => {
    setMessages([]);
  };

  return (
    <div className="w-64 border-r p-4">
      <button
        onClick={handleNewChat}
        className="w-full border rounded p-2 mb-6"
      >
        + New Chat
      </button>

      <h2 className="font-semibold mb-2">
        Providers
      </h2>

      <div className="flex flex-col gap-2 mb-6">
        <button
          onClick={() => setProvider("gemini")}
          className={`border rounded p-2 ${
            provider === "gemini"
              ? "bg-black text-white"
              : ""
          }`}
        >
          Gemini
        </button>

        <button
          onClick={() => setProvider("groq")}
          className={`border rounded p-2 ${
            provider === "groq"
              ? "bg-black text-white"
              : ""
          }`}
        >
          Groq
        </button>
      </div>

      <h2 className="font-semibold mb-2">
        Previous Chats
      </h2>

      <div className="flex flex-col gap-2">
        {chats?.map((chat) => (
          <button
            key={chat.session_id}
            className="text-left border rounded p-2 hover:bg-gray-100"
          >
            {chat.title}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;