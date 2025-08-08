import { cn } from "@/lib/utils";

interface ChirpLogoProps {
  variant?: "full" | "compact" | "icon";
  className?: string;
}

export default function ChirpLogo({ variant = "full", className }: ChirpLogoProps): JSX.Element {
  const getLogoContent = (): JSX.Element => {
    switch (variant) {
      case "icon":
        return (
          <g>
            <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.1" />
            <path
              d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4-4-1.8-4-4z"
              fill="currentColor"
            />
            <circle cx="10" cy="10" r="1.5" fill="white" />
          </g>
        );
      case "compact":
        return (
          <g>
            <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.1" />
            <path
              d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4-4-1.8-4-4z"
              fill="currentColor"
            />
            <circle cx="10" cy="10" r="1.5" fill="white" />
            <text x="28" y="16" className="fill-current text-lg font-bold">
              Chirp
            </text>
          </g>
        );
      case "full":
      default:
        return (
          <g>
            <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.1" />
            <path
              d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4-4-1.8-4-4z"
              fill="currentColor"
            />
            <circle cx="10" cy="10" r="1.5" fill="white" />
            <text x="28" y="12" className="fill-current text-xl font-bold">
              Chirp
            </text>
            <text x="28" y="20" className="fill-current text-sm opacity-70">
              Elite Club Platform
            </text>
          </g>
        );
    }
  };

  const getViewBox = (): string => {
    switch (variant) {
      case "icon":
        return "0 0 24 24";
      case "compact":
        return "0 0 120 24";
      case "full":
      default:
        return "0 0 180 24";
    }
  };

  return (
    <svg
      viewBox={getViewBox()}
      className={cn("h-8 w-auto", className)}
      role="img"
      aria-label="Chirp Logo"
      data-testid="chirp-logo"
    >
      {getLogoContent()}
    </svg>
  );
}
