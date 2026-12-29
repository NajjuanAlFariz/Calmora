import React from "react";
import { Navbar } from "@/components/Navbar";
import { ArticlesClient } from "@/components/ArticlesClient";

export default function ArticlesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FEF0F7]">
      <Navbar />
      <main className="flex-1 w-full bg-[#FEF0F7]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-16 py-16 md:py-24">
          <h1 className="text-center text-[36px] sm:text-[48px] lg:text-[56px] font-extrabold leading-[1.2] text-black">
            Curated &amp; Brewed Over Coffee!
          </h1>
          <p className="mx-auto mt-6 max-w-[920px] text-center text-[18px] sm:text-[21px] font-medium leading-[1.55] text-black">
            Immerse yourself in articles and be swept away to a world that is
            separate from yours. Thus, unraveling from all the dilemmas, stress
            &amp; problems you might have.
          </p>
          <ArticlesClient />
        </div>
      </main>
    </div>
  );
}
