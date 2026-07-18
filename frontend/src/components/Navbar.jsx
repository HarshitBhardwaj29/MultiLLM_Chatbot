function Navbar() {
  return (
    <div className="border-b p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">
        Multi-LLM Chatbot
      </h1>

      <p>
        FastAPI + Redis + SSE
      </p>
    </div>
  );
}

export default Navbar;