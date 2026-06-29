import Link from "next/link";

/**
 * Forged wordmark. The client's supplied logo is only 427×242 (soft on retina),
 * so the header/footer use this crisp SVG mark + type. Swap to their vector when
 * provided. Mark = crimson shield with a steel diagonal (echoes their floor graphic).
 */
export function Logo({
  variant = "light",
  className = "",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const word = variant === "light" ? "#f4f5f6" : "#14161a";
  const sub = variant === "light" ? "#969ca3" : "#686d74";
  return (
    <Link href="/" aria-label="Armor Floors Systems — home" className={`group inline-flex items-center gap-3 ${className}`}>
      <svg width="34" height="34" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="shrink-0">
        <path
          d="M16 1.5l12 4.2v8.1c0 7.6-5.1 12.4-12 14.7C9.1 26.2 4 21.4 4 13.8V5.7L16 1.5z"
          fill="#d23b3c"
        />
        <path
          d="M16 1.5l12 4.2v8.1c0 7.6-5.1 12.4-12 14.7C9.1 26.2 4 21.4 4 13.8V5.7L16 1.5z"
          stroke="#7e2021"
          strokeWidth="1"
        />
        <path d="M10 19.5L20.5 7" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity="0.9" />
        <path d="M13.2 21L22 11" stroke="#0b0c0e" strokeWidth="1.6" strokeLinecap="round" opacity="0.35" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className="font-[family-name:var(--font-display)] font-extrabold uppercase tracking-tight text-[1.18rem]"
          style={{ color: word }}
        >
          Armor
        </span>
        <span
          className="font-[family-name:var(--font-mono)] uppercase tracking-[0.28em] text-[0.55rem] mt-0.5"
          style={{ color: sub }}
        >
          Floors Systems
        </span>
      </span>
    </Link>
  );
}
