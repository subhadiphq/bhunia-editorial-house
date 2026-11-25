import { Link } from "@tanstack/react-router";

export function Wordmark({ size = "sm" }: { size?: "sm" | "lg" }) {
  return (
    <Link to="/" aria-label="BHUNIA Fashion House — home" className="inline-flex flex-col items-start leading-none">
      <span className={size === "lg" ? "font-serif text-[clamp(3.5rem,14vw,12rem)] font-light tracking-[0.08em]" : "font-serif text-2xl font-normal tracking-[0.28em]"}>
        BHUNIA
      </span>
      <span className={size === "lg" ? "eyebrow mt-3" : "mt-1 text-[0.5rem] font-medium tracking-[0.42em] uppercase"}>
        Fashion House
      </span>
    </Link>
  );
}
