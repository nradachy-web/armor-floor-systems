import Link from "next/link";

type Variant = "primary" | "outline" | "ghost" | "light";
type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 font-[family-name:var(--font-display)] font-bold uppercase tracking-wide text-[0.92rem] px-7 py-3.5 transition-all duration-200 select-none";

const variants: Record<Variant, string> = {
  // crimson armor plate — the one loud action
  primary:
    "bg-armor text-white hover:bg-armor-bright active:translate-y-px shadow-[0_2px_0_var(--color-armor-deep)] hover:shadow-[0_2px_0_var(--color-armor-strong)]",
  // steel outline on dark
  outline:
    "border border-steel-600 text-steel-200 hover:border-steel-400 hover:text-white",
  // quiet text action
  ghost: "text-steel-300 hover:text-white",
  // dark plate on light sections
  light:
    "bg-ink text-white hover:bg-steel-800 active:translate-y-px shadow-[0_2px_0_#000]",
};

export function Button({ href, children, variant = "primary", className = "" }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (/^https?:|^tel:|^mailto:/.test(href)) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
