import { Link } from "@tanstack/react-router";
import lockup from "@/assets/skillway-lockup.png.asset.json";
import lockupWhite from "@/assets/skillway-lockup-white.png.asset.json";

export function Logo({ variant = "dark", className = "" }: { variant?: "dark" | "white"; className?: string }) {
  return (
    <Link to="/" className={`inline-flex shrink-0 items-center ${className}`} aria-label="Skillway — English for Your Future">
      <img
        src={variant === "white" ? lockupWhite.url : lockup.url}
        alt="Skillway — English for Your Future"
        className={`w-auto ${className.includes("h-") ? "" : "h-16 sm:h-20"}`}
        width={400}
        height={273}
      />
    </Link>
  );
}
