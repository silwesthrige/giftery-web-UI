import Link from "next/link";

/** The Giftery "G" mark, redrawn as SVG from the brand logo so it stays crisp at any size. */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        d="M88 12H33A21 21 0 0 0 12 33V88H64A24 24 0 0 0 88 64V51"
        fill="none"
        stroke="#F7931E"
        strokeWidth="13.5"
        strokeLinecap="round"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="Giftery home">
      <LogoMark className="h-9 w-9 transition-transform duration-500 group-hover:rotate-[-8deg]" />
      <span
        className={`text-[1.35rem] font-light tracking-[0.28em] ${light ? "text-white" : "text-[#7c7c7c]"}`}
      >
        GIFTERY
      </span>
    </Link>
  );
}
