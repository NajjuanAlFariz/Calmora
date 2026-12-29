import React from "react";
import { Navbar } from "@/components/Navbar";
import { QuizCard } from "@/components/QuizCard";
import { QUIZZES } from "@/lib/calmora-data";

export default function QuizListPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#B0548A]">
      <Navbar />
      <main className="flex-1 w-full bg-[#B0548A] text-white">
        <div className="mx-auto max-w-[1440px] px-6 md:px-14 lg:px-16 pt-14 md:pt-20 pb-24">
          <h1 className="text-center text-[34px] sm:text-[46px] lg:text-[54px] font-extrabold leading-[1.2]">
            Quizzes to Discover Your True Self
          </h1>
          <p className="mx-auto mt-6 max-w-[960px] text-center text-[17px] sm:text-[21px] font-medium leading-[1.55] text-white">
            Our free quiz can help you take a proactive approach to your mental
            health and wellness!
          </p>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {QUIZZES.map((quiz) => (
              <QuizCard key={quiz.slug} quiz={quiz} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
