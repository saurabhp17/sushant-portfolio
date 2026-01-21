import { cn } from "@/lib/utils";

interface LogoProps {
    className?: string;
}

export function Logo({ className }: LogoProps) {
    return (
        <svg
            viewBox="0 0 100 100"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            className={cn("w-10 h-10", className)}
            aria-label="Sushant Deshmukh Logo"
        >
            {/* Architectural minimal SD monogram */}
            <path d="M20 20 H80 V40 H40 V60 H80 V80 H20 V60 H60 V40 H20 V20 Z" fillOpacity="0.8" />
            <rect x="15" y="15" width="70" height="70" stroke="currentColor" strokeWidth="4" fill="none" />
        </svg>
    );
}
