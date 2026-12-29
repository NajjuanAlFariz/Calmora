import React from "react";
import { Navbar } from "@/components/Navbar";
import { MoodTrackerClient } from "@/components/MoodTrackerClient";

export default function MoodTrackerPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#B0548A]">
      <Navbar />
      <main className="flex-1 w-full bg-[#B0548A]">
        <MoodTrackerClient />
      </main>
    </div>
  );
}
