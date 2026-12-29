"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CalmoraLogo } from "./CalmoraLogo";

interface NavbarProps {
  variant?: "guest" | "profile";
}

const SERVICES_LEFT = [
  { label: "Quiz", href: "/quiz" },
  { label: "Council", href: "/council" },
];

const SERVICES_MIDDLE = [
  { label: "Article", href: "/articles" },
  { label: "Chatbot", href: "/chatbot" },
];

const SERVICES_RIGHT = [{ label: "Mood Tracker", href: "/mood-tracker" }];

export function Navbar({ variant = "guest" }: NavbarProps) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full bg-white calmora-navbar-shadow"
    >
      <div className="mx-auto flex h-[84px] md:h-[96px] max-w-[1440px] items-center justify-between px-6 md:px-14">
        <Link href="/" className="shrink-0" aria-label="Calmora home">
          <CalmoraLogo size="sm" />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-10 lg:gap-12">
          <button
            type="button"
            onClick={() => setServicesOpen((prev) => !prev)}
            aria-expanded={servicesOpen}
            className="inline-flex items-center gap-2.5 text-[20px] font-semibold text-black hover:text-[#CD5390] transition-colors cursor-pointer"
          >
            Services
            <svg
              viewBox="0 0 19 12"
              fill="none"
              className={`w-[15px] h-[10px] transition-transform duration-200 ${
                servicesOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            >
              <path
                d="M1.5 1.5L9.5 10.5L17.5 1.5"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <Link
            href="/#specialities"
            className="text-[20px] font-semibold text-black hover:text-[#CD5390] transition-colors"
          >
            About us
          </Link>

          {variant === "profile" ? (
            <Link
              href="/profile"
              className="text-[20px] font-semibold text-black hover:text-[#CD5390] transition-colors"
            >
              Profile
            </Link>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="text-[20px] font-semibold text-black hover:text-[#CD5390] transition-colors"
              >
                Log in
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex h-[56px] min-w-[164px] items-center justify-center rounded-[14px] border-2 border-[#D05D97] bg-white px-7 text-[20px] font-semibold text-[#D05D97] hover:bg-[#FEF0F7] transition-colors"
              >
                Get Started
              </Link>
            </>
          )}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-black hover:bg-[#FEF0F7]"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Desktop Services dropdown matching FigCraft "navbar menu " frame */}
      {servicesOpen && (
        <div className="hidden md:block absolute left-0 right-0 top-full z-50 bg-white pb-6 pt-3 shadow-md">
          <div className="mx-auto max-w-[1440px] px-6 md:px-14">
            <div className="rounded-[25px] bg-[#EAEAEA] px-14 py-10">
              <div className="grid grid-cols-3 max-w-[680px] gap-x-12 gap-y-6">
                <div className="flex flex-col gap-6">
                  {SERVICES_LEFT.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setServicesOpen(false)}
                      className="text-[20px] font-medium text-black hover:text-[#B0548A] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
                <div className="flex flex-col gap-6">
                  {SERVICES_MIDDLE.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setServicesOpen(false)}
                      className="text-[20px] font-medium text-black hover:text-[#B0548A] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
                <div className="flex flex-col gap-6">
                  {SERVICES_RIGHT.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setServicesOpen(false)}
                      className="text-[20px] font-medium text-black hover:text-[#B0548A] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#EAEAEA] bg-white px-6 py-5 shadow-md">
          <div className="flex flex-col gap-4">
            <div className="rounded-[18px] bg-[#EAEAEA] p-4 grid grid-cols-2 gap-3">
              {[...SERVICES_LEFT, ...SERVICES_MIDDLE, ...SERVICES_RIGHT].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-[16px] font-medium text-black hover:text-[#B0548A]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <Link
              href="/#specialities"
              onClick={() => setMobileOpen(false)}
              className="text-[17px] font-semibold text-black"
            >
              About us
            </Link>
            {variant === "profile" ? (
              <Link
                href="/profile"
                onClick={() => setMobileOpen(false)}
                className="text-[17px] font-semibold text-black"
              >
                Profile
              </Link>
            ) : (
              <div className="flex items-center gap-3 pt-1">
                <Link
                  href="/sign-in"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 inline-flex h-[46px] items-center justify-center rounded-[14px] border-2 border-[#D05D97] text-[16px] font-semibold text-[#D05D97]"
                >
                  Log in
                </Link>
                <Link
                  href="/sign-up"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 inline-flex h-[46px] items-center justify-center rounded-[14px] bg-[#D05D97] text-[16px] font-semibold text-white"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
