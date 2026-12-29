import React from "react";
import { Navbar } from "@/components/Navbar";
import { ChatbotClient } from "@/components/ChatbotClient";

export default function ChatbotPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#B0548A]">
      <Navbar />
      <main className="flex-1 w-full bg-[#B0548A]">
        <ChatbotClient />
      </main>
    </div>
  );
}
