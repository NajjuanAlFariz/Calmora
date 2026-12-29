"use client";

import React, { useState } from "react";
import { THERAPISTS, type Therapist } from "@/lib/calmora-data";

export function CouncilList() {
  const [selected, setSelected] = useState<Therapist | null>(null);
  const [chosenSlot, setChosenSlot] = useState<string>("");
  const [booked, setBooked] = useState(false);

  function openBooking(therapist: Therapist) {
    setSelected(therapist);
    setChosenSlot(therapist.schedule[0] ?? "");
    setBooked(false);
  }

  function closeModal() {
    setSelected(null);
    setBooked(false);
  }

  return (
    <>
      <div className="mt-14 space-y-12">
        {THERAPISTS.map((therapist) => (
          <article
            key={therapist.id}
            className="rounded-[25px] bg-[#B0548A] px-8 sm:px-12 py-10 sm:py-12 text-white calmora-shadow"
          >
            <h2 className="text-[28px] sm:text-[32px] font-extrabold leading-tight">
              {therapist.name}
            </h2>
            <p className="mt-1 text-[20px] sm:text-[22px] font-medium text-[#F5F5F5]">
              {therapist.specialty}
            </p>

            <p className="mt-8 max-w-[1120px] text-[20px] sm:text-[24px] font-semibold leading-[1.45] text-white">
              {therapist.bio}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <p className="text-[24px] sm:text-[28px] font-extrabold text-white">
                {therapist.price}
              </p>
              <button
                type="button"
                onClick={() => openBooking(therapist)}
                className="inline-flex h-[68px] sm:h-[76px] min-w-[196px] items-center justify-center rounded-[14px] bg-white px-8 text-[21px] sm:text-[23px] font-semibold text-[#D05D97] hover:bg-[#FEF0F7] transition-colors cursor-pointer"
              >
                Beli Sesi
              </button>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={closeModal}
        >
          <div
            className="w-full max-w-[540px] rounded-[25px] bg-white p-8 sm:p-10 calmora-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            {booked ? (
              <div className="text-center py-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FEE8F3] text-[#B0548A]">
                  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.8">
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="mt-5 text-[24px] font-bold text-black">
                  Sesi Berhasil Dipesan!
                </h3>
                <p className="mt-3 text-[16px] text-[#535353]">
                  Jadwal dummy Anda bersama{" "}
                  <span className="font-semibold text-[#B0548A]">{selected.name}</span>{" "}
                  pada <span className="font-semibold text-black">{chosenSlot}</span> telah tersimpan.
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-7 inline-flex h-[52px] min-w-[180px] items-center justify-center rounded-[25px] bg-[#D05D97] px-8 text-[17px] font-semibold text-white hover:bg-[#B0548A] transition-colors cursor-pointer"
                >
                  Selesai
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-[24px] font-bold text-black">
                  Booking Sesi Konseling
                </h3>
                <p className="mt-1 text-[17px] font-semibold text-[#B0548A]">
                  {selected.name} — {selected.specialty}
                </p>
                <p className="mt-1 text-[16px] font-medium text-[#535353]">
                  Biaya: {selected.price}
                </p>

                <div className="mt-6">
                  <p className="text-[15px] font-semibold text-black mb-3">
                    Pilih Jadwal Sesi
                  </p>
                  <div className="flex flex-col gap-2.5">
                    {selected.schedule.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setChosenSlot(slot)}
                        className={`flex items-center gap-3 rounded-[14px] border px-4 py-3 text-left text-[16px] font-medium transition-colors cursor-pointer ${
                          chosenSlot === slot
                            ? "border-[#D05D97] bg-[#FEF0F7] text-[#B0548A]"
                            : "border-[#929292] bg-white text-black hover:bg-[#FEF0F7]/50"
                        }`}
                      >
                        <span
                          className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${
                            chosenSlot === slot
                              ? "border-[#D05D97]"
                              : "border-[#444444]"
                          }`}
                        >
                          {chosenSlot === slot && (
                            <span className="h-2 w-2 rounded-full bg-[#D05D97]" />
                          )}
                        </span>
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-col-reverse sm:flex-row items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="w-full sm:w-auto inline-flex h-[50px] items-center justify-center rounded-[25px] border border-[#444444] bg-white px-7 text-[16px] font-medium text-black hover:bg-[#EAEAEA] transition-colors cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={() => setBooked(true)}
                    className="w-full sm:w-auto inline-flex h-[50px] items-center justify-center rounded-[25px] bg-[#D05D97] px-7 text-[16px] font-semibold text-white hover:bg-[#B0548A] transition-colors cursor-pointer"
                  >
                    Konfirmasi Sesi
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
