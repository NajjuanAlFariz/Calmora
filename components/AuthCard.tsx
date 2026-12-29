"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalmoraLogo } from "./CalmoraLogo";
import { EyeIcon } from "./EyeIcon";

interface AuthCardProps {
  mode: "sign-in" | "sign-up";
}

export function AuthCard({ mode }: AuthCardProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const isSignUp = mode === "sign-up";

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (typeof window !== "undefined") {
      const savedEmail = email.trim() || "HamidCalmoraRPL@Gmail.com";
      const savedPassword = password.trim() || "Calmora";
      localStorage.setItem(
        "calmora_user",
        JSON.stringify({
          name: "Abdul Hamid",
          email: savedEmail,
          password: savedPassword,
        })
      );
    }
    router.push("/profile");
  }

  return (
    <main className="min-h-screen w-full bg-[#B0548A] flex items-center justify-center p-5 sm:p-10 md:p-14">
      <div className="w-full max-w-[1380px] min-h-[640px] md:min-h-[760px] grid grid-cols-1 lg:grid-cols-[43%_57%] overflow-hidden bg-[#FEF0F7]">
        {/* Left brand panel matching FigCraft #FEE8F3 */}
        <div className="flex items-center justify-center bg-[#FEE8F3] px-10 py-14 lg:py-20">
          <Link href="/" aria-label="Back to Calmora home">
            <CalmoraLogo size="lg" />
          </Link>
        </div>

        {/* Right form panel matching FigCraft #FEF0F7 */}
        <div className="flex flex-col px-8 sm:px-14 md:px-20 pt-8 pb-14">
          {/* Top switch link */}
          <div className="flex flex-wrap items-center justify-end gap-5">
            <span className="text-[16px] sm:text-[18px] font-semibold text-[#444444]">
              {isSignUp ? "Already have an account?" : "Don’t have an account?"}
            </span>
            <Link
              href={isSignUp ? "/sign-in" : "/sign-up"}
              className="inline-flex h-[46px] min-w-[126px] items-center justify-center rounded-[14px] border-2 border-[#D05D97] bg-transparent px-6 text-[17px] font-bold text-[#D05D97] hover:bg-[#FEE8F3] transition-colors"
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </Link>
          </div>

          {/* Form body */}
          <div className="my-auto pt-12 lg:pt-8 max-w-[540px] w-full">
            <h1 className="text-[36px] sm:text-[46px] font-extrabold leading-[1.15] text-black">
              Welcome to Calmora
            </h1>
            <p className="mt-2 text-[19px] sm:text-[21px] font-semibold text-[#444444]">
              {isSignUp ? "Register your account" : "Sign in your account"}
            </p>

            <form onSubmit={handleSubmit} className="mt-10 space-y-6">
              <div>
                <label
                  htmlFor={`${mode}-email`}
                  className="block text-[18px] sm:text-[20px] font-medium text-black mb-2"
                >
                  Email
                </label>
                <input
                  id={`${mode}-email`}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder=""
                  autoComplete="email"
                  className="h-[62px] w-full rounded-[14px] border-[2px] border-[#929292] bg-transparent px-5 text-[18px] text-black outline-none focus:border-[#D05D97] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor={`${mode}-password`}
                  className="block text-[18px] sm:text-[20px] font-medium text-black mb-2"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id={`${mode}-password`}
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder=""
                    autoComplete={isSignUp ? "new-password" : "current-password"}
                    className="h-[62px] w-full rounded-[14px] border-[2px] border-[#929292] bg-transparent pl-5 pr-14 text-[18px] text-black outline-none focus:border-[#D05D97] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-black hover:text-[#B0548A] transition-colors cursor-pointer"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <EyeIcon off={!showPassword} className="w-7 h-7" />
                  </button>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="inline-flex h-[60px] min-w-[162px] items-center justify-center rounded-[14px] bg-[#D05D97] px-10 text-[21px] font-semibold text-white hover:bg-[#B0548A] transition-colors cursor-pointer"
                >
                  Login
                </button>
              </div>
            </form>

            <p className="mt-8 text-[17px] font-semibold text-[#444444]">
              Create account with
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
