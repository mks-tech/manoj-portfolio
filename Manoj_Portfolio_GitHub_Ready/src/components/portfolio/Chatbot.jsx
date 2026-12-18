import React, { useEffect, useState } from "react";
import { MessageCircle, X, Send, Bot, Phone, Download } from "lucide-react";

const API_URL = "https://script.google.com/macros/s/AKfycbyc19lE1R-cKQXKwGXycmW4VP3UlYskcJSar43uLIIQA5KLhYhzUup7xHITyt5bSt4M/exec";

const EMPTY_FORM = {
  name: "",
  mobile: "",
  email: "",
  company: "",
  purpose: "Job opportunity",
  message: "",
  website: "",
  consent: false
};

export const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [faqs, setFaqs] = useState([]);
  const [faqStatus, setFaqStatus] = useState("idle");
  const [input, setInput] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState("");
  const [form, setForm] = useState(EMPTY_FORM);

  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hello! Welcome to Manoj Kumar Singh's portfolio. I am his virtual portfolio assistant. How can I help you today?"
    }
  ]);

  useEffect(() => {
    if (!open || faqStatus !== "idle") return;

    setFaqStatus("loading");

    fetch(API_URL + "?action=faq")
      .then(res => res.json())
      .then(data => {
        if (!data.success || !Array.isArray(data.faqs)) {
          throw new Error("FAQ unavailable");
        }
        setFaqs(data.faqs);
        setFaqStatus("ready");
      })
      .catch(() => setFaqStatus("error"));
  }, [open, faqStatus]);

  const normalize = value =>
    String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const ask = question => {
    const text = question.trim();
    if (!text) return;

    const q = normalize(text);
    const words = q.split(" ");

    let answer = "I don't have an approved answer for that question. You can request a callback from Manoj.";

    if (faqStatus !== "ready") {
      answer = "The FAQ service is currently unavailable or loading. Please try again shortly, or contact Manoj directly.";
    } else {
      let best = null;
      let bestScore = 0;

      faqs.forEach(faq => {
        const keys = String(faq.keywords || "")
          .split(",")
          .map(normalize)
          .filter(Boolean);

        let score = keys.reduce((total, key) => {
          const matched = key.includes(" ")
            ? (" " + q + " ").includes(" " + key + " ")
            : words.includes(key);

          return total + (matched ? 2 : 0);
        }, 0);

        if (q === normalize(faq.question)) {
          score += 100;
        }

        if (score > bestScore) {
          best = faq;
          bestScore = score;
        }
      });

      if (best) answer = best.answer;
    }

    setMessages(prev => [
      ...prev,
      { role: "user", text },
      { role: "bot", text: answer }
    ]);

    if (/\b(callback|interview|recruitment)\b|call me|call back/.test(q)) {
      setShowForm(true);
    }

    setInput("");
  };

  const update = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const submitCallback = async e => {
    e.preventDefault();

    if (sending) return;

    if (!form.consent) {
      setNotice("Please provide your consent.");
      return;
    }

    setSending(true);
    setNotice("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=UTF-8"
        },
        body: JSON.stringify({
          action: "callback",
          ...form
        })
      });

      const data = await response.json();

      if (!data.success) {
        setNotice(data.message || "Unable to save your request.");
        return;
      }

      setMessages(prev => [
        ...prev,
        {
          role: "bot",
          text: "Thank you! Your callback request has been saved successfully. Manoj can contact you using the details provided."
        }
      ]);

      setForm(EMPTY_FORM);
      setShowForm(false);

    } catch (error) {
      setNotice(
        "We could not confirm whether your request was saved. Please contact Manoj directly at manojdigital10@gmail.com."
      );
    } finally {
      setSending(false);
    }
  };

  const fieldStyle =
    "w-full rounded-xl border border-white/15 bg-[#101827] p-3 text-sm text-white outline-none focus:border-blue-400";

  return (
    <div className="fixed bottom-5 right-5 z-[9999] font-sans">

      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open portfolio assistant"
          className="flex items-center gap-3 rounded-full bg-blue-600 px-5 py-4 text-white shadow-2xl hover:bg-blue-500"
        >
          <MessageCircle size={24} />
          <span className="text-sm font-semibold">
            Chat with Manoj
          </span>
        </button>
      )}

      {open && (
        <div
          className="flex w-[380px] max-w-[calc(100vw-40px)] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0e1320] text-white shadow-2xl"
          style={{ height: "min(620px, calc(100dvh - 40px))" }}
        >

          <div className="flex items-center justify-between bg-[#1b3158] p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-blue-600 p-3">
                <Bot size={24} />
              </div>
              <div>
                <p className="font-semibold">
                  Manoj Portfolio Assistant
                </p>
                <p className="text-xs text-blue-200">
                  Virtual FAQ Assistant
                </p>
              </div>
            </div>

            <button
              type="button"
              aria-label="Close chatbot"
              onClick={() => setOpen(false)}
            >
              <X size={22} />
            </button>
          </div>

          <div
            className="flex-1 space-y-3 overflow-y-auto p-4"
            aria-live="polite"
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={
                  msg.role === "user"
                    ? "ml-8 rounded-2xl bg-blue-600 p-3 text-sm"
                    : "mr-8 rounded-2xl bg-[#202b40] p-3 text-sm leading-relaxed"
                }
              >
                {msg.text}
              </div>
            ))}

            {faqStatus === "loading" && (
              <p className="text-xs text-blue-200">
                Loading FAQs...
              </p>
            )}

            {faqStatus === "error" && (
              <button
                type="button"
                onClick={() => setFaqStatus("idle")}
                className="text-sm text-blue-300 underline"
              >
                Retry FAQ connection
              </button>
            )}

            {!showForm && (
              <div className="space-y-2">
                {[
                  "Who is Manoj?",
                  "What is his work experience?",
                  "What are his skills?",
                  "What projects has he created?"
                ].map(question => (
                  <button
                    type="button"
                    key={question}
                    onClick={() => ask(question)}
                    className="block w-full rounded-xl border border-blue-400/30 p-2 text-left text-xs text-blue-200 hover:bg-blue-900/30"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            {showForm && (
              <form
                onSubmit={submitCallback}
                className="space-y-3 rounded-2xl bg-[#202b40] p-4"
              >
                <p className="font-semibold">
                  Request a callback
                </p>

                <input
                  className={fieldStyle}
                  placeholder="Your name *"
                  aria-label="Your name"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={e => update("name", e.target.value)}
                />

                <input
                  className={fieldStyle}
                  placeholder="Mobile number *"
                  aria-label="Mobile number"
                  type="tel"
                  required
                  maxLength={20}
                  value={form.mobile}
                  onChange={e => update("mobile", e.target.value)}
                />

                <input
                  className={fieldStyle}
                  placeholder="Email (optional)"
                  aria-label="Email"
                  type="email"
                  maxLength={150}
                  value={form.email}
                  onChange={e => update("email", e.target.value)}
                />

                <input
                  className={fieldStyle}
                  placeholder="Company (optional)"
                  aria-label="Company"
                  maxLength={150}
                  value={form.company}
                  onChange={e => update("company", e.target.value)}
                />

                <select
                  className={fieldStyle}
                  aria-label="Purpose"
                  value={form.purpose}
                  onChange={e => update("purpose", e.target.value)}
                >
                  <option>Job opportunity</option>
                  <option>Interview</option>
                  <option>Freelancing</option>
                  <option>Business enquiry</option>
                  <option>Other</option>
                </select>

                <textarea
                  className={fieldStyle}
                  placeholder="Additional message"
                  aria-label="Additional message"
                  maxLength={1000}
                  value={form.message}
                  onChange={e => update("message", e.target.value)}
                />

                <div hidden aria-hidden="true">
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={e => update("website", e.target.value)}
                  />
                </div>

                <label className="flex items-start gap-2 text-xs text-gray-300">
                  <input
                    type="checkbox"
                    required
                    checked={form.consent}
                    onChange={e => update("consent", e.target.checked)}
                  />
                  I agree that Manoj may store my contact details in Google Sheets and contact me regarding this enquiry.
                </label>

                {notice && (
                  <p className="text-xs text-red-300">
                    {notice}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full rounded-xl bg-blue-600 p-3 text-sm font-semibold disabled:opacity-50"
                >
                  {sending ? "Submitting..." : "Submit callback request"}
                </button>

                <button
                  type="button"
                  disabled={sending}
                  onClick={() => setShowForm(false)}
                  className="w-full text-xs text-gray-300"
                >
                  Cancel
                </button>
              </form>
            )}
          </div>

          <div className="flex gap-2 border-t border-white/10 p-3">

            <a
              href="/Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#202b40] p-3 text-xs"
            >
              <Download size={15} />
              Resume
            </a>

            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#202b40] p-3 text-xs"
            >
              <Phone size={15} />
              Request callback
            </button>

          </div>

          <form
            onSubmit={e => {
              e.preventDefault();
              ask(input);
            }}
            className="flex gap-2 border-t border-white/10 p-3"
          >
            <input
              className={fieldStyle}
              placeholder="Ask about Manoj..."
              aria-label="Ask about Manoj"
              maxLength={500}
              value={input}
              onChange={e => setInput(e.target.value)}
            />

            <button
              type="submit"
              aria-label="Send message"
              className="rounded-xl bg-blue-600 px-4"
            >
              <Send size={18} />
            </button>
          </form>

          <p className="pb-3 text-center text-[10px] text-gray-400">
            Manoj Kumar Singh | Portfolio Assistant
          </p>

        </div>
      )}
    </div>
  );
};

export default Chatbot;

