"use client";

import React, { useState } from "react";
import { ARTICLES, type Article } from "@/lib/calmora-data";

export function ArticlesClient() {
  const [active, setActive] = useState<Article | null>(null);

  return (
    <>
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {ARTICLES.map((article) => (
          <article
            key={article.slug}
            id={article.slug}
            className="flex flex-col items-center justify-between rounded-[19px] bg-[#D05D97] px-7 py-12 min-h-[390px] text-center text-white calmora-shadow scroll-mt-28"
          >
            <div className="my-auto flex flex-col items-center">
              <span className="rounded-full bg-white/20 px-4 py-1 text-[13px] font-semibold tracking-wide text-white">
                {article.category}
              </span>
              <h2 className="mt-5 text-[24px] sm:text-[28px] font-semibold leading-[1.3]">
                {article.title}
              </h2>
              <p className="mt-5 text-[17px] font-normal text-[#F5F5F5]">
                {article.date}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActive(article)}
              className="mt-8 inline-flex h-[52px] min-w-[172px] items-center justify-center rounded-[14px] border-2 border-white bg-transparent px-6 text-[18px] font-semibold text-white hover:bg-white hover:text-[#D05D97] transition-colors cursor-pointer"
            >
              Read Article
            </button>
          </article>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setActive(null)}
        >
          <article
            className="w-full max-w-[720px] max-h-[85vh] overflow-y-auto rounded-[25px] bg-white p-8 sm:p-12 calmora-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="inline-block rounded-full bg-[#FEE8F3] px-4 py-1.5 text-[14px] font-semibold text-[#B0548A]">
              {active.category} • {active.readTime}
            </span>
            <h2 className="mt-4 text-[28px] sm:text-[34px] font-extrabold leading-tight text-black">
              {active.title}
            </h2>
            <p className="mt-2 text-[15px] font-medium text-[#535353]">
              {active.date}
            </p>
            <div className="mt-6 space-y-4 text-[17px] leading-[1.7] text-[#444444]">
              {active.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
            <div className="mt-9 flex justify-end">
              <button
                type="button"
                onClick={() => setActive(null)}
                className="inline-flex h-[52px] min-w-[150px] items-center justify-center rounded-[14px] bg-[#D05D97] px-8 text-[17px] font-semibold text-white hover:bg-[#B0548A] transition-colors cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </article>
        </div>
      )}
    </>
  );
}
