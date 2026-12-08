import { useState } from "react";
import { Link } from "@tanstack/react-router";
import lockup from "@/assets/skillway-lockup.png.asset.json";
import lockupWhite from "@/assets/skillway-lockup-white.png.asset.json";

const useStaticFallback = import.meta.env["VITE_GITHUB_PAGES"] === "true";

export function Logo({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "white";
  className?: string;
}) {
  const [failed, setFailed] = useState(useStaticFallback);

  return (
    <Link
      to="/"
      className={`inline-flex shrink-0 items-center gap-3 ${className}`}
      aria-label="Skillway — English for Your Future"
    >
      {failed ? (
        <span className="inline-flex items-center gap-2.5">
          <img
            src={`${import.meta.env.BASE_URL}favicon.png`}
            alt=""
            aria-hidden="true"
            className={`h-9 w-9 shrink-0 object-contain ${variant === "white" ? "rounded-lg bg-white p-1" : "rounded-md"}`}
            width={36}
            height={36}
          />
          <span className="flex flex-col leading-none">
            <span
              className={`text-xl font-extrabold tracking-tight ${variant === "white" ? "text-white" : "text-navy"}`}
            >
              Skillway
            </span>
            <span
              className={`mt-0.5 font-mono text-[0.5625rem] font-semibold tracking-[0.14em] uppercase ${variant === "white" ? "text-white/70" : "text-slate"}`}
            >
              English for Your Future
            </span>
          </span>
        </span>
      ) : (
        <img
          src={variant === "white" ? lockupWhite.url : lockup.url}
          alt="Skillway — English for Your Future"
          className={`w-auto ${className.includes("h-") ? "" : "h-16 sm:h-20"}`}
          width={400}
          height={273}
          onError={() => setFailed(true)}
        />
      )}
    </Link>
  );
}
