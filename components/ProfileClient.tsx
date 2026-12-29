"use client";

import React, { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { DEFAULT_USER } from "@/lib/calmora-data";
import { EyeIcon } from "./EyeIcon";

const DEFAULT_SNAPSHOT = JSON.stringify(DEFAULT_USER);

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getSnapshot() {
  try {
    return localStorage.getItem("calmora_user") || DEFAULT_SNAPSHOT;
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

function getServerSnapshot() {
  return DEFAULT_SNAPSHOT;
}

export function ProfileClient() {
  const router = useRouter();
  const rawUser = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const user = (() => {
    try {
      const parsed = JSON.parse(rawUser) as Partial<typeof DEFAULT_USER>;
      return {
        name: parsed.name || DEFAULT_USER.name,
        email: parsed.email || DEFAULT_USER.email,
        password: parsed.password || DEFAULT_USER.password,
      };
    } catch {
      return DEFAULT_USER;
    }
  })();

  const [showPassword, setShowPassword] = useState(false);

  function handleLogout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("calmora_user");
    }
    router.push("/sign-in");
  }

  return (
    <main className="flex-1 w-full bg-white">
      <div className="mx-auto max-w-[1220px] px-6 md:px-14 pt-12 md:pt-16 pb-20">
        <h1 className="text-center text-[38px] sm:text-[52px] lg:text-[62px] font-semibold leading-[1.15] text-black">
          Account Information
        </h1>

        {/* Top row: Avatar card + General Information card */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-[310px_1fr] lg:grid-cols-[340px_1fr] gap-8 lg:gap-12">
          {/* Avatar Card matching Profile pej */}
          <div className="flex flex-col items-center justify-center rounded-[25px] border border-[#525252] bg-white px-8 py-10 min-h-[260px]">
            <div
              className="h-[138px] w-[138px] rounded-full"
              style={{
                background:
                  "repeating-linear-gradient(-45deg, #d5d5d5, #d5d5d5 6px, #f2f2f2 6px, #f2f2f2 12px)",
              }}
              aria-label={`Avatar of ${user.name}`}
            />
            <p className="mt-6 text-[22px] font-semibold text-[#CD5390]">
              {user.name}
            </p>
          </div>

          {/* General Information Card matching Profile pej */}
          <div className="rounded-[25px] border border-[#525252] bg-white px-8 sm:px-10 py-8 sm:py-10 min-h-[260px] flex flex-col justify-center">
            <h2 className="text-[22px] font-semibold text-[#1E1E1E]">
              General Information
            </h2>
            <div className="mt-5 rounded-[25px] border border-[#525252] bg-white px-7 py-5">
              <span className="block text-[15px] font-medium text-[#535353]">
                Nama
              </span>
              <span className="mt-1 block text-[21px] sm:text-[22px] font-semibold text-[#1E1E1E]">
                {user.name}
              </span>
            </div>
          </div>
        </div>

        {/* Security Card matching Profile pej / Profile pej 3 */}
        <div className="mt-10 rounded-[25px] border border-[#525252] bg-white px-8 sm:px-10 py-9 sm:py-11">
          <h2 className="text-[22px] font-semibold text-[#1E1E1E]">Security</h2>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-[1.45fr_1fr] gap-6 lg:gap-10">
            <div className="rounded-[25px] border border-[#525252] bg-white px-7 py-5">
              <span className="block text-[15px] font-medium text-[#535353]">
                Email
              </span>
              <span className="mt-1 block break-all text-[19px] sm:text-[21px] font-semibold text-[#1E1E1E]">
                {user.email}
              </span>
            </div>

            <div className="relative rounded-[25px] border border-[#525252] bg-white pl-7 pr-16 py-5">
              <span className="block text-[15px] font-medium text-[#535353]">
                Password
              </span>
              <span className="mt-1 block text-[19px] sm:text-[21px] font-semibold text-[#1E1E1E]">
                {showPassword ? user.password : "*******"}
              </span>
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-6 top-1/2 -translate-y-1/2 text-black hover:text-[#CD5390] transition-colors cursor-pointer"
              >
                <EyeIcon off={showPassword} className="w-7 h-7" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom-right Log out button */}
        <div className="mt-10 flex justify-end">
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex h-[68px] min-w-[200px] items-center justify-center rounded-[14px] bg-[#D05D97] px-10 text-[22px] font-semibold text-white hover:bg-[#B0548A] transition-colors cursor-pointer"
          >
            Log out
          </button>
        </div>
      </div>
    </main>
  );
}
