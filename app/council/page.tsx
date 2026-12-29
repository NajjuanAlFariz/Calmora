import React from "react";
import { Navbar } from "@/components/Navbar";
import { CouncilList } from "@/components/CouncilList";

export default function CouncilPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FEF0F7]">
      <Navbar />
      <main className="flex-1 w-full bg-[#FEF0F7]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-14 lg:px-16 pt-14 pb-24">
          <h1 className="text-center text-[36px] sm:text-[48px] lg:text-[56px] font-extrabold leading-[1.2] text-black">
            Professional Advisory Council
          </h1>
          <CouncilList />
        </div>
      </main>
    </div>
  );
}
