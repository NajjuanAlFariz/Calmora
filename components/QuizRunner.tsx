"use client";

import React, { useState } from "react";
import type { QuizItem } from "@/lib/calmora-data";

export function QuizRunner({ quiz }: { quiz: QuizItem }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResult, setShowResult] = useState(false);
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  const maxScore = quiz.questions.length * 4;

  // Higher score for healthier/first options (4 down to 1), matching 10/40..40/40 range from Frame 6
  const score = quiz.questions.reduce((total, _, qIdx) => {
    const picked = answers[qIdx];
    if (picked === undefined) return total;
    return total + (4 - picked);
  }, 0);

  function selectOption(qIdx: number, oIdx: number) {
    setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
  }

  function handleGetResult() {
    setEmailSent(false);
    setShowResult(true);
  }

  function handleRetake() {
    setAnswers({});
    setEmail("");
    setEmailSent(false);
    setShowResult(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleSendEmail(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEmailSent(true);
  }

  return (
    <>
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 md:px-14 pt-12 md:pt-16 pb-24">
        <h1 className="text-center text-[32px] sm:text-[46px] lg:text-[56px] font-extrabold leading-[1.2] text-white">
          {quiz.title}
        </h1>
        <p className="mx-auto mt-5 max-w-[900px] text-center text-[17px] sm:text-[22px] font-medium text-white">
          {quiz.subtitle}
        </p>

        {/* Large white quiz card matching FigCraft QUIZ 1 */}
        <div className="mx-auto mt-12 md:mt-16 max-w-[1280px] rounded-[25px] bg-white px-5 sm:px-12 md:px-16 py-12 md:py-16">
          <div className="space-y-12 md:space-y-14">
            {quiz.questions.map((item, qIdx) => {
              const selectedOpt = answers[qIdx];
              return (
                <div key={qIdx}>
                  <h2 className="text-[19px] sm:text-[22px] font-semibold text-black leading-snug">
                    {qIdx + 1}. {item.question}
                  </h2>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:pl-8">
                    {item.options.map((opt, oIdx) => {
                      const active = selectedOpt === oIdx;
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => selectOption(qIdx, oIdx)}
                          className={`flex min-h-[60px] items-center gap-4 rounded-[14px] border px-5 py-3 text-left transition-colors cursor-pointer ${
                            active
                              ? "border-[#D05D97] bg-[#FEF0F7] text-[#B0548A]"
                              : "border-[#444444] bg-white text-black hover:bg-[#FEF0F7]/50"
                          }`}
                        >
                          <span
                            className={`h-[26px] w-[26px] shrink-0 rounded-full border-[2px] flex items-center justify-center transition-colors ${
                              active ? "border-[#D05D97]" : "border-[#444444]"
                            }`}
                          >
                            {active && (
                              <span className="h-[13px] w-[13px] rounded-full bg-[#D05D97]" />
                            )}
                          </span>
                          <span className="text-[16px] sm:text-[18px] font-semibold leading-snug">
                            {opt}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 flex justify-center">
            <button
              type="button"
              onClick={handleGetResult}
              className="h-[62px] w-full max-w-[920px] rounded-[14px] bg-[#D05D97] px-8 text-[21px] font-semibold text-white hover:bg-[#B0548A] transition-colors cursor-pointer"
            >
              Get Result
            </button>
          </div>
        </div>
      </section>

      {/* Quiz Result Modal matching FigCraft "Frame 6" pixel-for-pixel */}
      {showResult && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          onClick={() => setShowResult(false)}
        >
          <div
            className="w-full max-w-[780px] rounded-[25px] bg-white px-7 sm:px-14 py-12 sm:py-14 text-center calmora-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-[22px] sm:text-[26px] font-semibold text-black">
              Hasil Quiz Mental Health
            </h2>

            <p className="mt-8 text-[56px] sm:text-[68px] font-bold leading-none text-black">
              {Object.keys(answers).length === 0 ? `10/${maxScore}` : `${score}/${maxScore}`}
            </p>
            <p className="mt-5 text-[21px] sm:text-[24px] font-semibold text-[#535353]">
              Skor Quiz Anda
            </p>

            <form onSubmit={handleSendEmail} className="mt-10">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Masukkan Email Anda"
                className="h-[64px] w-full rounded-[25px] border border-[#444444] bg-white px-7 text-[19px] sm:text-[22px] font-medium text-black placeholder:text-[#929292] outline-none focus:border-[#D05D97]"
              />
              <p className="mt-4 text-[17px] sm:text-[20px] font-medium text-[#535353]">
                {emailSent
                  ? `Hasil lengkap berhasil dikirim ke ${email}! (simulasi dummy)`
                  : "Kami Akan Mengirim Hasil Lengkap Ke Email Anda"}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-10">
                <button
                  type="submit"
                  className="inline-flex h-[66px] w-full items-center justify-center rounded-[25px] bg-[#D05D97] px-6 text-[20px] sm:text-[22px] font-medium text-white hover:bg-[#B0548A] transition-colors cursor-pointer"
                >
                  Kirim Hasil
                </button>
                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex h-[66px] w-full items-center justify-center rounded-[25px] border border-[#444444] bg-white px-6 text-[20px] sm:text-[22px] font-medium text-black hover:bg-[#FEF0F7] transition-colors cursor-pointer"
                >
                  Ulangi Quiz
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
