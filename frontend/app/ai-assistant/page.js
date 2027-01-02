"use client";

import { useState } from "react";
import { Send, Bot, User, BrainCircuit, TrendingUp } from "lucide-react";
import { demandForecast } from "@/lib/data";

const suggestedQuestions = [
  "Which products are running low?",
  "What are my best-selling products?",
  "Which products need restocking?",
  "Predict next month's product demand.",
];

const cannedAnswers = {
  "Which products are running low?":
    "You have 12 items running low. The most urgent are Amul Milk 500ml (8 left), Parle-G Gold (3 left), and Britannia Bread (12 left, expiring soon). I'd recommend restocking these this week.",
  "What are my best-selling products?":
    "This week's top sellers are Amul Milk 500ml (186 units, ₹5,022), Maggi Noodles 70g (142 units, ₹1,988), and Basmati Rice 5kg (38 units, ₹20,862). Milk and noodles are your fastest-moving items.",
  "Which products need restocking?":
    "Based on current stock and sales speed, you should restock: Amul Milk 500ml (~56 units), Cur Curd Cup (~40 units), and Aashirvaad Atta 5kg is completely out of stock.",
  "Predict next month's product demand.":
    "For next month I estimate: Amul Milk ~64 units/week, Maggi ~95 units/week, and Basmati Rice ~30 units/week. Milk demand will rise ~15% with warmer weather — order extra.",
};

const defaultAnswer =
  "This is a frontend prototype — the AI assistant isn't connected to a live model yet. Once the backend and Gemini API integration are ready, I'll answer questions like this using your real shop data. Try one of the suggested questions for a preview of planned responses.";

export default function AIAssistantPage() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I'm your EcoStock AI assistant. Ask me about low stock, best sellers, restocking, or demand predictions. (Prototype — responses are simulated.)",
    },
  ]);
  const [input, setInput] = useState("");

  function send(text) {
    const question = (text ?? input).trim();
    if (!question) return;
    setMessages((m) => [...m, { role: "user", text: question }]);
    setInput("");
    const answer = cannedAnswers[question] ?? defaultAnswer;
    setTimeout(() => {
      setMessages((m) => [...m, { role: "assistant", text: answer }]);
    }, 500);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy-900">AI Assistant</h1>
        <p className="text-sm text-stone-500 mt-1">
          Ask questions about your inventory in plain language.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Chat */}
        <div className="lg:col-span-2 flex flex-col rounded-xl border border-stone-200 bg-white overflow-hidden">
          <div className="flex items-center gap-3 border-b border-stone-200 px-5 py-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-white">
              <Bot size={20} />
            </span>
            <div>
              <p className="font-semibold text-navy-900">EcoStock Assistant</p>
              <p className="text-xs text-stone-500">Prototype mode · Gemini API coming soon</p>
            </div>
          </div>

          <div className="flex-1 min-h-[420px] max-h-[55vh] overflow-y-auto p-5 space-y-4 bg-stone-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
                {m.role === "assistant" && (
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                    <Bot size={16} />
                  </span>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-brand-600 text-white rounded-br-sm"
                      : "bg-white border border-stone-200 text-stone-700 rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
                {m.role === "user" && (
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-800 text-white">
                    <User size={16} />
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Suggested questions */}
          <div className="border-t border-stone-200 px-5 py-3 flex flex-wrap gap-2">
            {suggestedQuestions.map((q) => (
              <button
                key={q}
                onClick={() => send(q)}
                className="rounded-full border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-600 hover:border-brand-500 hover:text-brand-700 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="flex items-center gap-2 border-t border-stone-200 p-4"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about stock, sales, expiry..."
              className="flex-1 rounded-lg border border-stone-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
            />
            <button
              type="submit"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </form>
        </div>

        {/* Side previews */}
        <div className="space-y-6">
          <div className="rounded-xl border border-stone-200 bg-white p-5">
            <div className="flex items-center gap-2 mb-4">
              <BrainCircuit size={18} className="text-brand-600" />
              <h2 className="font-semibold text-navy-900">AI Insights Preview</h2>
            </div>
            <ul className="space-y-3 text-sm text-stone-600">
              <li className="rounded-lg bg-amber-50 border border-amber-100 p-3">
                <span className="font-medium text-amber-800">Restock soon:</span> Amul Milk — only 8 units left, sells ~26/day.
              </li>
              <li className="rounded-lg bg-brand-50 border border-brand-100 p-3">
                <span className="font-medium text-brand-800">Opportunity:</span> Atta sales spike on weekends — stock up by Friday.
              </li>
              <li className="rounded-lg bg-stone-50 border border-stone-200 p-3">
                <span className="font-medium text-stone-700">Expiry alert:</span> Bread expires in 2 days — consider a discount.
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={18} className="text-brand-600" />
              <h2 className="font-semibold text-navy-900">Demand Prediction</h2>
            </div>
            <ul className="space-y-3">
              {demandForecast.map((f) => (
                <li key={f.name} className="flex items-center justify-between text-sm">
                  <span className="text-stone-600">{f.name}</span>
                  <span className="font-semibold text-navy-900">~{f.predicted}/wk</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[11px] text-stone-400">
              Sample forecast — will be powered by real sales data after backend integration.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
