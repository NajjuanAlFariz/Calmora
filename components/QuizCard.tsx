import React from "react";
import Link from "next/link";
import type { QuizItem } from "@/lib/calmora-data";

export function QuizCard({ quiz }: { quiz: QuizItem }) {
  return (
    <Link
      href={`/quiz/${quiz.slug}`}
      className="group flex flex-col items-center rounded-[25px] bg-white px-5 pt-8 pb-10 min-h-[340px] sm:min-h-[370px] text-center calmora-shadow transition-transform duration-200 hover:-translate-y-1"
    >
      <div className="h-[168px] w-[168px] sm:h-[188px] sm:w-[188px] shrink-0 rounded-full bg-[#D05D97] transition-transform duration-200 group-hover:scale-[1.03]" />
      <h3 className="mt-7 text-[19px] sm:text-[20px] font-semibold leading-[1.35] text-black">
        {quiz.cardTitle}
      </h3>
    </Link>
  );
}
