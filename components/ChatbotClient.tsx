"use client";

import React, { useState } from "react";

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
}

const SUGGESTIONS = [
  "Saya merasa cemas",
  "Saya butuh bantuan",
  "Saya ingin konsultasi",
];

function getDummyReply(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("cemas")) {
    return "Terima kasih sudah bercerita. Tarik napas perlahan selama 4 detik, tahan 4 detik, lalu hembuskan 6 detik. Kamu tidak sendirian—mau cerita apa yang sedang membuatmu merasa cemas hari ini?";
  }
  if (lower.includes("konsultasi")) {
    return "Langkah yang sangat baik! Kamu bisa membuka halaman Council melalui menu Services untuk memilih psikolog seperti Dr. Adul Hamid atau Dr. Najwan Raka Andeeka sesuai kebutuhanmu.";
  }
  if (lower.includes("bantuan")) {
    return "Saya di sini untuk menemanimu. Kamu bisa mencoba cerita singkat di sini, mengambil kuis refleksi diri di menu Quiz, atau mencatat suasana hatimu di Mood Tracker.";
  }
  return "Saya mendengarkanmu. Ceritakan lebih lanjut perasaanmu hari ini—langkah kecil untuk terbuka sudah merupakan bentuk kepedulian terhadap dirimu sendiri.";
}

export function ChatbotClient() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  function sendMessage(rawText: string) {
    const text = rawText.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", text },
      { role: "assistant", text: getDummyReply(text) },
    ]);
    setInput("");
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-96px)] max-w-[1440px] flex-col items-center justify-center px-6 py-16 text-center text-white">
      <h1 className="text-[48px] sm:text-[62px] lg:text-[70px] font-extrabold leading-tight">
        Calm.ai
      </h1>
      <p className="mt-3 text-[24px] sm:text-[36px] lg:text-[42px] font-medium leading-snug text-white">
        Your Virtual Assistant mental health
      </p>

      {/* Active conversation transcript (only shown once user chats) */}
      {messages.length > 0 && (
        <div className="mt-10 w-full max-w-[920px] space-y-4 rounded-[25px] bg-white/15 p-5 sm:p-6 text-left backdrop-blur-xs">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[82%] rounded-[20px] px-5 py-3.5 text-[16px] sm:text-[18px] font-medium leading-relaxed ${
                  msg.role === "user"
                    ? "bg-[#D05D97] text-white"
                    : "bg-white text-[#444444] calmora-shadow"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Main pill prompt input matching FigCraft AWAL CHATBOT */}
      <form
        onSubmit={handleSubmit}
        className="mt-16 sm:mt-20 flex w-full max-w-[1160px] items-center rounded-[30px] border-2 border-[#D05D97] bg-white px-5 sm:px-10 py-3 sm:py-4 calmora-shadow"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="How can i help you today? <3"
          aria-label="Message Calm.ai"
          className="h-[52px] sm:h-[64px] w-full min-w-0 bg-transparent text-center text-[15px] sm:text-[26px] font-semibold text-[#444444] placeholder:text-[#444444] outline-none"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="ml-2 sm:ml-3 flex h-[44px] w-[44px] sm:h-[52px] sm:w-[52px] shrink-0 items-center justify-center rounded-full bg-[#EBEBEB] text-white hover:bg-[#D05D97] transition-colors cursor-pointer"
        >
          <svg viewBox="0 0 22 22" fill="none" className="h-[20px] w-[20px]" aria-hidden="true">
            <path
              d="M11 21V1M1 11L11 1L21 11"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </form>

      {/* Suggestion pills matching FigCraft AWAL CHATBOT */}
      <div className="mt-9 sm:mt-11 flex flex-wrap items-center justify-center gap-5 sm:gap-7">
        {SUGGESTIONS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => sendMessage(item)}
            className="inline-flex h-[68px] sm:h-[78px] min-w-[260px] sm:min-w-[310px] items-center justify-center rounded-[30px] border-2 border-[#D05D97] bg-white px-8 text-[19px] sm:text-[22px] font-medium text-[#444444] calmora-shadow hover:bg-[#FEF0F7] transition-colors cursor-pointer"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
