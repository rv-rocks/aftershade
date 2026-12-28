"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { track, type AnalyticsEvent } from "@/lib/analytics";

type Variant =
  | "primary"
  | "light"
  | "accent"
  | "outline"
  | "outline-light"
  | "ghost";
type Size = "sm" | "md" | "lg";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2";

const variantStyles: Record<Variant, string> = {
  primary: "bg-ink text-cream hover:bg-accent hover:text-white",
  // Main action on dark sections, where "primary" would disappear.
  light: "bg-cream text-ink hover:bg-accent-light",
  accent: "bg-accent text-white hover:bg-ink",
  outline:
    "border border-line bg-transparent text-ink hover:border-accent hover:text-accent",
  "outline-light":
    "border border-cream/70 bg-transparent text-cream hover:border-white hover:bg-white/10",
  ghost: "bg-transparent text-ink hover:text-accent",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

type TrackOptions = {
  trackEvent?: AnalyticsEvent;
  trackParams?: Record<string, string | number | boolean>;
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
} & TrackOptions;

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
};

type ButtonAsButton = CommonProps &
  Omit<ComponentProps<"button">, "className" | "children"> & {
    href?: undefined;
    external?: undefined;
  };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  const handleClick = (userOnClick?: () => void) => {
    if (props.trackEvent) track(props.trackEvent, props.trackParams);
    userOnClick?.();
  };

  if (props.href !== undefined) {
    const { href, external = false, onClick, trackEvent: _e, trackParams: _p } =
      props;
    void _e;
    void _p;
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          onClick={() => handleClick(onClick)}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} onClick={() => handleClick(onClick)}>
        {children}
      </Link>
    );
  }

  const {
    variant: _variant,
    size: _size,
    className: _className,
    children: _children,
    trackEvent: _e,
    trackParams: _p,
    onClick,
    ...buttonProps
  } = props;
  void _variant;
  void _size;
  void _className;
  void _children;
  void _e;
  void _p;
  return (
    <button
      className={classes}
      onClick={(event) => {
        if (props.trackEvent) track(props.trackEvent, props.trackParams);
        onClick?.(event);
      }}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
