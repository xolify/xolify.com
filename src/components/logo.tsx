import { cn } from "@/lib/utils"

/** The Xolify cube, redrawn as a crisp vector from the original mark. */
export function Cube({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.6}
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden
      className={className}
    >
      <path d="M16 4.5 26.5 10.25v11.5L16 27.5 5.5 21.75v-11.5Z" />
      <path d="M5.5 10.25 16 16l10.5-5.75M16 16v11.5" />
    </svg>
  )
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex size-7 items-center justify-center rounded-[7px] bg-brand text-white",
        className
      )}
    >
      <Cube className="size-[70%]" />
    </span>
  )
}

// "Xolify" in Roboto Slab 500, outlined to paths (generated with the files in public/brand).
const WORDMARK_D = "M7.36 25.24L0.69 25.24L0.69 23.29L2.30 22.98L7.74 15.99L2.65 9.03L1.10 8.73L1.10 6.76L7.81 6.76L7.81 8.73L6.06 8.89L9.62 13.87L13.09 8.89L11.34 8.73L11.34 6.76L18.00 6.76L18.00 8.73L16.34 9.03L11.49 15.80L16.91 22.98L18.61 23.29L18.61 25.24L11.77 25.24L11.77 23.29L13.46 23.12L9.62 17.88L5.75 23.12L7.36 23.29L7.36 25.24ZM26.08 25.51L26.08 25.51Q24.10 25.51 22.67 24.62Q21.25 23.73 20.49 22.15Q19.73 20.57 19.73 18.51L19.73 18.51L19.73 18.25Q19.73 16.20 20.49 14.63Q21.25 13.05 22.67 12.15Q24.10 11.25 26.05 11.25L26.05 11.25Q28.03 11.25 29.45 12.15Q30.88 13.04 31.64 14.62Q32.40 16.19 32.40 18.25L32.40 18.25L32.40 18.51Q32.40 20.57 31.64 22.15Q30.88 23.73 29.46 24.62Q28.04 25.51 26.08 25.51ZM26.08 23.05L26.08 23.05Q27.14 23.05 27.83 22.47Q28.53 21.89 28.87 20.87Q29.21 19.85 29.21 18.51L29.21 18.51L29.21 18.25Q29.21 16.93 28.87 15.91Q28.53 14.90 27.83 14.31Q27.13 13.73 26.05 13.73L26.05 13.73Q25.00 13.73 24.30 14.31Q23.60 14.90 23.26 15.91Q22.93 16.93 22.93 18.25L22.93 18.25L22.93 18.51Q22.93 19.85 23.26 20.87Q23.60 21.89 24.31 22.47Q25.01 23.05 26.08 23.05ZM40.76 25.24L33.74 25.24L33.74 23.29L35.66 22.91L35.66 7.79L33.63 7.41L33.63 5.44L38.85 5.44L38.85 22.91L40.76 23.29L40.76 25.24ZM49.11 25.24L42.11 25.24L42.11 23.29L44.01 22.91L44.01 13.85L42.00 13.47L42.00 11.51L47.21 11.51L47.21 22.91L49.11 23.29L49.11 25.24ZM47.21 8.40L43.89 8.40L43.89 5.44L47.21 5.44L47.21 8.40ZM58.14 25.24L50.64 25.24L50.64 23.29L52.56 22.91L52.56 13.79L50.46 13.79L50.46 11.51L52.56 11.51L52.56 9.89Q52.56 7.63 53.81 6.40Q55.06 5.17 57.31 5.17L57.31 5.17Q57.83 5.17 58.42 5.25Q59.02 5.34 59.52 5.46L59.52 5.46L59.20 7.86Q58.93 7.80 58.54 7.75Q58.14 7.71 57.76 7.71L57.76 7.71Q56.75 7.71 56.25 8.27Q55.75 8.83 55.75 9.89L55.75 9.89L55.75 11.51L58.82 11.51L58.82 13.79L55.75 13.79L55.75 22.91L58.14 23.29L58.14 25.24ZM63.76 30.79L63.76 30.79Q63.36 30.79 62.85 30.71Q62.33 30.64 61.95 30.52L61.95 30.52L62.31 28.12Q62.54 28.16 62.86 28.19Q63.18 28.21 63.38 28.21L63.38 28.21Q64.17 28.21 64.72 27.71Q65.27 27.21 65.61 26.32L65.61 26.32L66.03 25.22L61.33 13.70L59.73 13.47L59.73 11.51L66.38 11.51L66.38 13.47L64.70 13.73L67.08 20.13L67.50 21.32L67.58 21.32L70.40 13.71L68.71 13.47L68.71 11.51L75.02 11.51L75.02 13.47L73.53 13.69L68.21 27.31Q67.83 28.28 67.27 29.07Q66.70 29.86 65.84 30.33Q64.99 30.79 63.76 30.79Z"

export function Wordmark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 76 32" fill="currentColor" aria-hidden className={cn("h-7 w-auto", className)}>
      <path transform="translate(-0.69 0)" d={WORDMARK_D} />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)} aria-label="Xolify" role="img">
      <LogoMark />
      <Wordmark className="-ml-0.5" />
    </span>
  )
}
