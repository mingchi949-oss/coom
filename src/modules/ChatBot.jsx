import { useState } from "react";

const GEMINI_MODEL = "gemini-3.5-flash-lite";

export default function ChatBot({ products = [] }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! I'm the VerveMart assistant. Ask me about products, prices, or recommendations!",
    },
  ]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setMessages((prev) => [...prev, { role: "user", text: userText }]);
    setInput("");
    setLoading(true);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) {
        setMessages((prev) => [
          ...prev,
          {
            role: "bot",
            text: "Missing VITE_GEMINI_API_KEY in .env. Add it and restart the dev server.",
          },
        ]);
        return;
      }

      const compactProducts = products.map((product) => {
        const copy = { ...product };
        delete copy.image;
        return copy;
      });
      const productContext = compactProducts.length
        ? `You are an assistant for VerveMart, an online marketplace.\nAvailable products:\n${JSON.stringify(compactProducts)}`
        : "You are an assistant for VerveMart, an online marketplace.";

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: `${productContext}\n\nKeep your answer short, friendly, and helpful.\nUser question: ${userText}`,
                  },
                ],
              },
            ],
          }),
        }
      );

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        const errorMessage =
          data?.error?.message || `Request failed (HTTP ${res.status}).`;
        setMessages((prev) => [...prev, { role: "bot", text: `Error: ${errorMessage}` }]);
        return;
      }

      const reply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        (data?.error?.message
          ? `Error: ${data.error.message}`
          : "Sorry, I couldn't generate a response right now.");

      setMessages((prev) => [...prev, { role: "bot", text: reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: err?.message
            ? `Error connecting to AI: ${err.message}`
            : "Error connecting to AI. Check your API key in .env.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 flex h-96 w-80 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
          {/* Header */}
          <div className="flex items-center justify-between bg-emerald-600 px-4 py-3 text-white">
            <span className="font-semibold">VerveMart AI</span>
            <button
              onClick={() => setOpen(false)}
              className="text-sm font-bold opacity-80 hover:opacity-100"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-2 overflow-y-auto p-3 text-sm">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-xl px-3 py-2 ${
                  msg.role === "user"
                    ? "ml-auto bg-emerald-600 text-white"
                    : "mr-auto bg-gray-100 text-gray-800"
                }`}
              >
                {msg.text}
              </div>
            ))}
            {loading && (
              <div className="mr-auto rounded-xl bg-gray-100 px-3 py-2 text-gray-500">
                Thinking...
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={sendMessage} className="flex border-t border-gray-200 p-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about a product..."
              className="flex-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="ml-2 rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="ml-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-xl text-white shadow-lg hover:bg-emerald-700"
        title="Ask AI Assistant"
      >
        {open ? "✕" : "💬"}
      </button>
    </div>
  );
}
