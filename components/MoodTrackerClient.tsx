"use client";

import React, { useState } from "react";

interface MoodEntry {
  date: string;
  mood: string;
  note: string;
}

const MOODS = [
  { label: "Tenang", code: "😊" },
  { label: "Senang", code: "😄" },
  { label: "Biasa", code: "😐" },
  { label: "Cemas", code: "😟" },
  { label: "Lelah", code: "😔" },
];

const INITIAL_ENTRIES: MoodEntry[] = [
  { date: "25 Des 2026", mood: "Tenang", note: "Tidur lebih nyenyak dan sempat jalan pagi." },
  { date: "24 Des 2026", mood: "Cemas", note: "Banyak deadline, tapi lega setelah tarik napas." },
];

export function MoodTrackerClient() {
  const [selectedMood, setSelectedMood] = useState("Tenang");
  const [note, setNote] = useState("");
  const [entries, setEntries] = useState<MoodEntry[]>(INITIAL_ENTRIES);

  function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = note.trim() || "Mencatat suasana hati hari ini.";
    setEntries((prev) => [
      { date: "Hari ini", mood: selectedMood, note: text },
      ...prev,
    ]);
    setNote("");
  }

  return (
    <div className="mx-auto max-w-[1040px] px-6 py-16 md:py-20">
      <h1 className="text-center text-[36px] sm:text-[48px] lg:text-[54px] font-extrabold text-white">
        Mood Tracker
      </h1>
      <p className="mt-4 text-center text-[18px] sm:text-[21px] font-medium text-white">
        Catat perasaanmu setiap hari untuk memahami pola emosimu dengan lebih baik.
      </p>

      <form
        onSubmit={handleSave}
        className="mt-12 rounded-[25px] bg-white p-7 sm:p-10 calmora-shadow"
      >
        <h2 className="text-[22px] font-semibold text-black">
          Bagaimana perasaanmu hari ini?
        </h2>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-4">
          {MOODS.map((m) => {
            const active = selectedMood === m.label;
            return (
              <button
                key={m.label}
                type="button"
                onClick={() => setSelectedMood(m.label)}
                className={`flex flex-col items-center justify-center rounded-[18px] border-2 py-5 px-3 transition-colors cursor-pointer ${
                  active
                    ? "border-[#D05D97] bg-[#FEF0F7] text-[#B0548A]"
                    : "border-[#EAEAEA] bg-white text-black hover:border-[#D05D97]/50"
                }`}
              >
                <span className="text-[32px]">{m.code}</span>
                <span className="mt-2 text-[16px] font-semibold">{m.label}</span>
              </button>
            );
          })}
        </div>

        <label
          htmlFor="mood-note"
          className="mt-8 block text-[17px] font-semibold text-black"
        >
          Catatan Singkat
        </label>
        <textarea
          id="mood-note"
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Ceritakan sedikit tentang harimu..."
          className="mt-2 w-full rounded-[18px] border border-[#929292] p-4 text-[16px] text-black outline-none focus:border-[#D05D97]"
        />

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            className="inline-flex h-[56px] min-w-[190px] items-center justify-center rounded-[14px] bg-[#D05D97] px-8 text-[18px] font-semibold text-white hover:bg-[#B0548A] transition-colors cursor-pointer"
          >
            Simpan Mood
          </button>
        </div>
      </form>

      <div className="mt-10 space-y-4">
        {entries.map((entry, idx) => (
          <div
            key={idx}
            className="rounded-[20px] bg-white px-7 py-5 calmora-shadow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
          >
            <div>
              <p className="text-[18px] font-semibold text-[#B0548A]">
                {entry.mood}
              </p>
              <p className="mt-1 text-[16px] text-[#444444]">{entry.note}</p>
            </div>
            <span className="text-[14px] font-medium text-[#535353] shrink-0">
              {entry.date}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
