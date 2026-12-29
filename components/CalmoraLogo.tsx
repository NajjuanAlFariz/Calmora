import React from "react";

interface CalmoraMarkProps {
  className?: string;
}

export function CalmoraMark({ className = "w-[46px] h-[44px]" }: CalmoraMarkProps) {
  return (
    <svg
      viewBox="0 0 57.305 55.444"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M45.939 37.628C42.365 44.192 35.341 48.649 27.195 48.458C16.949 48.22 8.309 40.355 7.122 30.176C5.706 18.051 14.882 7.5 26.853 7C34.431 6.682 41.229 10.476 45.094 16.401C46.161 18.036 48.351 18.489 49.971 17.401C51.541 16.343 52 14.217 50.967 12.629C45.631 4.418 36.082 -0.745 25.514 0.088C10.916 1.241 -0.37 13.786 0.009 28.427C0.41 43.942 13.43 56.064 28.876 55.419C38.978 54.997 47.583 49.216 52.084 40.938C52.99 39.272 52.352 37.184 50.696 36.259C49.005 35.312 46.868 35.926 45.939 37.628Z"
        fill="#CD5390"
      />
      <path
        transform="translate(39.616 18.018)"
        d="M17.689 19.407C12.267 12.939 6.369 11.853 0 16.15C6.369 11.853 6.844 6.468 1.419 0C6.841 6.468 12.227 6.943 17.569 1.419C12.227 6.943 12.267 12.939 17.689 19.407Z"
        fill="#CD5390"
      />
    </svg>
  );
}

export function CalmoraLogo({
  size = "sm",
}: {
  size?: "sm" | "lg";
}) {
  if (size === "lg") {
    return (
      <div className="flex flex-col items-center justify-center select-none">
        <CalmoraMark className="w-[140px] h-[136px] sm:w-[175px] sm:h-[170px]" />
        <span
          className="mt-6 text-[56px] sm:text-[72px] leading-none text-[#CD5390] tracking-[-0.01em]"
          style={{ fontFamily: "var(--font-quicksand), Quicksand, sans-serif", fontWeight: 500 }}
        >
          Calmora
        </span>
      </div>
    );
  }

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <CalmoraMark className="w-[42px] h-[41px] md:w-[46px] md:h-[45px]" />
      <span
        className="text-[32px] md:text-[38px] leading-none text-[#CD5390] tracking-[-0.01em]"
        style={{ fontFamily: "var(--font-quicksand), Quicksand, sans-serif", fontWeight: 500 }}
      >
        Calmora
      </span>
    </span>
  );
}
