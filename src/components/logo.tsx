import { cn } from "@/lib/utils"

export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id="mitl-mark" x1="4" y1="20" x2="60" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1E9BF0" />
          <stop offset=".55" stopColor="#5B5BF0" />
          <stop offset="1" stopColor="#22C3D6" />
        </linearGradient>
      </defs>
      <path
        d="M32 37C27 29 21 25 15 25 9.5 25 5.5 29.5 5.5 35.5S9.5 46 15 46c6 0 12-4 17-9s11-12 17-12c5.5 0 9.5 4.5 9.5 10.5S54.5 46 49 46c-6 0-12-4-17-9Z"
        fill="none"
        stroke="url(#mitl-mark)"
        strokeWidth="5.5"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="15.5" r="6" fill="#F5B83D" />
      <circle cx="32" cy="37" r="2.6" fill="#fff" />
    </svg>
  )
}

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark className="size-9 shrink-0" />
      <span className="text-lg font-extrabold tracking-tight">
        <span className={inverted ? "text-white" : "text-sky-ink"}>minds</span>
        <span className={inverted ? "text-sky-300" : "text-primary"}>intheloop</span>
        <span className={cn("font-semibold", inverted ? "text-white/60" : "text-muted-foreground")}>.dev</span>
      </span>
    </span>
  )
}
