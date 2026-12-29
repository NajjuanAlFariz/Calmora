import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { QuizCard } from "@/components/QuizCard";
import {
  ARTICLES,
  QUIZZES,
  THERAPIST_SPECIALITIES,
} from "@/lib/calmora-data";

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 37 23"
      fill="none"
      className="h-[18px] w-[26px] shrink-0"
      aria-hidden="true"
    >
      <path
        d="M35.5 1.5L12.125 21.5L1.5 12.409"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HomePage() {
  const featuredQuizzes = QUIZZES.slice(0, 5);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section (Slide 16:9 - 8) */}
        <section className="w-full bg-[#FEF0F7]">
          <div className="mx-auto max-w-[1440px] px-6 md:px-16 lg:px-20 py-16 md:py-24 lg:py-28 min-h-[540px] md:min-h-[600px] flex items-center">
            <div className="max-w-[680px]">
              <h1 className="text-[42px] sm:text-[56px] lg:text-[64px] font-extrabold leading-[1.22] text-black tracking-[-0.01em]">
                Improve your
                <br />
                mental well-being
                <br />
                with Calmora
              </h1>
              <p className="mt-8 text-[18px] sm:text-[21px] font-medium leading-[1.6] text-black max-w-[620px]">
                Take a step to feeling better with the help of a licensed mental
                health professional. benefit from online theraphy sessions and
                self-theraphy tools
              </p>
              <div className="mt-12">
                <Link
                  href="/sign-up"
                  className="inline-flex h-[58px] min-w-[204px] items-center justify-center rounded-[14px] bg-[#D05D97] px-9 text-[20px] font-semibold text-white hover:bg-[#B0548A] transition-colors"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Specialities Section */}
        <section id="specialities" className="w-full bg-[#B0548A] text-white">
          <div className="mx-auto max-w-[1440px] px-6 md:px-16 lg:px-20 py-20 md:py-28">
            <h2 className="text-center text-[34px] sm:text-[46px] lg:text-[54px] font-extrabold leading-[1.2]">
              Specialities of Calmora therapists
            </h2>
            <p className="mx-auto mt-8 max-w-[1060px] text-center text-[17px] sm:text-[21px] font-medium leading-[1.6] text-white">
              Calmora platform can help overcome almost all types of mental
              health issues and be useful for anyone looking to make a change.
              <br className="hidden md:block" /> Our network of therapists covers
              a range of specialities to meet your specific needs. Only evidence
              based therapy and counseling approaches
            </p>

            <div className="mx-auto mt-16 md:mt-20 grid max-w-[1220px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
              {THERAPIST_SPECIALITIES.map((item) => (
                <div key={item} className="flex items-center gap-4">
                  <CheckIcon />
                  <span className="text-[19px] sm:text-[21px] font-medium leading-snug text-white">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Articles Section */}
        <section id="articles" className="w-full bg-[#FEF0F7]">
          <div className="mx-auto max-w-[1440px] px-6 md:px-16 lg:px-20 py-20 md:py-28">
            <h2 className="text-center text-[34px] sm:text-[46px] lg:text-[54px] font-extrabold leading-[1.2] text-black">
              Curated &amp; Brewed Over Coffee!
            </h2>
            <p className="mx-auto mt-7 max-w-[980px] text-center text-[17px] sm:text-[21px] font-medium leading-[1.55] text-black">
              Immerse yourself in articles and be swept away to a world that is
              separate from yours.
              <br className="hidden md:block" /> Thus, unraveling from all the
              dilemmas, stress &amp; problems you might have.
            </p>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {ARTICLES.map((article) => (
                <article
                  key={article.slug}
                  className="flex flex-col items-center justify-between rounded-[19px] bg-[#D05D97] px-7 py-12 min-h-[370px] sm:min-h-[410px] text-center text-white"
                >
                  <div className="my-auto flex flex-col items-center">
                    <h3 className="text-[24px] sm:text-[28px] lg:text-[30px] font-semibold leading-[1.3]">
                      {article.title}
                    </h3>
                    <p className="mt-6 text-[17px] sm:text-[18px] font-normal text-[#F5F5F5]">
                      {article.date}
                    </p>
                  </div>
                  <Link
                    href={`/articles#${article.slug}`}
                    className="mt-8 inline-flex h-[52px] min-w-[172px] items-center justify-center rounded-[14px] border-2 border-white bg-transparent px-6 text-[18px] sm:text-[19px] font-semibold text-white hover:bg-white hover:text-[#D05D97] transition-colors"
                  >
                    Read Article
                  </Link>
                </article>
              ))}
            </div>

            <div className="mt-14 flex justify-center">
              <Link
                href="/articles"
                className="inline-flex h-[58px] min-w-[200px] items-center justify-center rounded-[14px] bg-[#D05D97] px-10 text-[20px] font-semibold text-white hover:bg-[#B0548A] transition-colors"
              >
                View All
              </Link>
            </div>
          </div>
        </section>

        {/* Quizzes Section */}
        <section id="quizzes" className="w-full bg-[#B0548A] text-white">
          <div className="mx-auto max-w-[1440px] px-6 md:px-14 lg:px-16 py-20 md:py-28">
            <h2 className="text-center text-[34px] sm:text-[46px] lg:text-[54px] font-extrabold leading-[1.2]">
              Quizzes to Discover Your True Self
            </h2>
            <p className="mx-auto mt-6 max-w-[960px] text-center text-[17px] sm:text-[21px] font-medium leading-[1.55] text-white">
              Our free quiz can help you take a proactive approach to your
              mental health and wellness!
            </p>

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {featuredQuizzes.map((quiz) => (
                <QuizCard key={quiz.slug} quiz={quiz} />
              ))}
            </div>

            <div className="mt-14 flex justify-center">
              <Link
                href="/quiz"
                className="inline-flex h-[58px] min-w-[280px] items-center justify-center rounded-[14px] border-2 border-white bg-transparent px-8 text-[20px] font-semibold text-white hover:bg-white hover:text-[#B0548A] transition-colors"
              >
                Take More Quizzes
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="w-full bg-[#FEF0F7]">
          <div className="mx-auto max-w-[1440px] px-6 md:px-16 py-28 md:py-40 flex flex-col items-center text-center">
            <h2 className="text-[30px] sm:text-[40px] lg:text-[46px] font-extrabold leading-[1.25] text-[#B0548A] max-w-[1220px]">
              Let&apos;s take the first step to find your inner peace, together
            </h2>
            <Link
              href="/sign-up"
              className="mt-12 inline-flex h-[78px] sm:h-[88px] min-w-[280px] sm:min-w-[320px] items-center justify-center rounded-[14px] bg-[#D05D97] px-12 text-[26px] sm:text-[32px] font-semibold text-white hover:bg-[#B0548A] transition-colors"
            >
              Get Started
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
