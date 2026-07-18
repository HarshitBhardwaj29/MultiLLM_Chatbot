function Sidebar() {
  return (
    <div className="w-64 border-r p-4">

      <button className="w-full border rounded p-2 mb-6">
        + New Chat
      </button>

      <h2 className="font-semibold mb-2">
        Providers
      </h2>

      <div className="flex flex-col gap-2">
        <button className="border rounded p-2">
          Gemini
        </button>

        <button className="border rounded p-2">
          Groq
        </button>
      </div>

    </div>
  );
}

export default Sidebar;