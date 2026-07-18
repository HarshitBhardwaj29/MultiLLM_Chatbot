function ChatInput({
  message,
  setMessage,
  handleSendMessage,
  loading,
}) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  return (
    <div className="border-t p-4 flex gap-3">
      <input
        type="text"
        placeholder="Ask anything..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        className="flex-1 border rounded-lg px-4 py-2 outline-none"
      />

      <button
        onClick={handleSendMessage}
        disabled={loading}
        className="border rounded-lg px-5 py-2 cursor-pointer"
      >
        {loading ? "Sending..." : "Send"}
      </button>
    </div>
  );
}

export default ChatInput;