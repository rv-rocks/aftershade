import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "accent" | "outline-light" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-ink text-cream hover:bg-ink/85",
  secondary:
    "border border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-ink/5",
  accent: "bg-bronze text-white hover:bg-bronze/85",
  "outline-light":
    "border border-cream/40 bg-transparent text-cream hover:border-cream hover:bg-cream/10",
  ghost: "text-ink underline underline-offset-4 hover:text-bronze",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-[13px]",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-3.5 text-[15px]",
};

interface ButtonProps {
  href?: string;
  external?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  type?: "button" | "submit";
  "aria-label"?: string;
}

export function Button({
  href,
  external,
  variant = "primary",
  size = "md",
  className,
  children,
  onClick,
  type = "button",
  "aria-label": ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-sans font-medium tracking-wide transition-colors duration-200",
    sizeClasses[size],
    variantClasses[variant],
    className,
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </button>
  );
}