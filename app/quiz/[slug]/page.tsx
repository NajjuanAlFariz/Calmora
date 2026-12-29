import React from "react";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { QuizRunner } from "@/components/QuizRunner";
import { QUIZZES } from "@/lib/calmora-data";

export function generateStaticParams() {
  return QUIZZES.map((quiz) => ({ slug: quiz.slug }));
}

export default async function QuizDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const quiz = QUIZZES.find((q) => q.slug === slug);

  if (!quiz) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#B0548A]">
      <Navbar />
      <main className="flex-1 w-full bg-[#B0548A]">
        <QuizRunner quiz={quiz} />
      </main>
    </div>
  );
}
