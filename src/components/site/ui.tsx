import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Visual variants of the call-to-action links used across the site. */
type ButtonVariant = "primary" | "secondary" | "light";
/** md = 44px (header), lg = 48px (section CTAs), xl = 52px (hero). */
type ButtonSize = "md" | "lg" | "xl";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-brand text-white hover:bg-brand-hover hover:text-white",
  secondary:
    "border border-line-strong bg-white text-ink hover:bg-surface-hover hover:text-ink",
  light: "bg-white text-ink hover:bg-mint hover:text-ink",
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "min-h-11 px-4",
  lg: "min-h-12 px-[22px]",
  xl: "min-h-[52px] px-[26px]",
};

export interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Opens in a new tab with rel="noopener noreferrer". */
  external?: boolean;
  className?: string;
  "aria-label"?: string;
}

/**
 * A link styled as a button. Internal routes ("/podpora") use next/link,
 * in-page anchors ("#kontakt"), tel:, mailto: and external URLs use <a>.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "lg",
  external = false,
  className,
  ...rest
}: ButtonLinkProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-lg text-[15px] font-semibold no-underline transition-[background-color,color,border-color]",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
        <NewTabHint />
      </a>
    );
  }
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...rest}>
      {children}
    </a>
  );
}

/** Underline on hover, as the design's `.hl`. */
export const HOVER_UNDERLINE = "hover:underline hover:decoration-2 hover:underline-offset-[5px]";

/** Screen-reader note for links that open in a new tab. */
export function NewTabHint() {
  return <span className="sr-only"> (otvorí sa v novom okne)</span>;
}

export interface IconProps {
  className?: string;
  size?: number;
}

/** Check mark used in feature lists (the design's `.ck` icon). */
export function CheckIcon({ className, size = 18 }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("mt-[3px] flex-none", className)}
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/** Diagonal arrow for links that leave the site (e-shop, maps). */
export function ExternalArrowIcon({ className, size = 16 }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("flex-none", className)}
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

/** Phone handset, as in the header. */
export function PhoneIcon({ className, size = 18 }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("flex-none", className)}
    >
      <path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z" />
    </svg>
  );
}

/** Headset, used for remote support. */
export function HeadsetIcon({ className, size = 20 }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("flex-none", className)}
    >
      <path d="M5 14v-2a7 7 0 0 1 14 0v2" />
      <rect x="3.5" y="13" width="4" height="6" rx="1.5" />
      <rect x="16.5" y="13" width="4" height="6" rx="1.5" />
      <path d="M18.5 19c0 1.5-2 2.5-5 2.5" />
    </svg>
  );
}

/** Contact facts used in several sections; single source of truth. */
export const CONTACT = {
  phoneDisplay: "+421 949 000 969",
  phoneHref: "tel:+421949000969",
  email: "info@arcomp.sk",
  emailHref: "mailto:info@arcomp.sk",
  shopAddress: "Gen. Svobodu 1, OC Južanka, Trenčín",
  shopStreet: "Gen. Svobodu 1, OC Južanka",
  shopPostalCode: "911 08",
  shopCity: "Trenčín",
  /** Opening hours of the shop, confirmed by the owner (same as the Google Business Profile). */
  shopHours: "Po\u00a0–\u00a0Pi 9:00\u00a0–\u00a018:00",
  /** Opens the shop's Google Business Profile (reviews, hours, route), not a text search. */
  mapsHref: "https://maps.google.com/?cid=12281393249735010955",
  company: "A & R s.r.o.",
  companyAddress: "Liptovská 2719/3, 911 08 Trenčín",
  ico: "36 359 777",
  eshopHref: "https://arcomp.techsaver.sk/?page=",
  supportHref: "/podpora",
} as const;
