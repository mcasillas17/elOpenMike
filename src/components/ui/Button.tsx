import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary";

const base =
  "pressable inline-flex min-h-11 items-center justify-center rounded-[4px] border-2 px-5 py-2.5 font-display text-sm font-bold tracking-tight transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan";

const variants: Record<Variant, string> = {
  primary:
    "border-panel-border bg-spidey text-white hover:bg-spidey-dark",
  secondary:
    "border-panel-border bg-surface text-ink hover:border-web hover:text-web-strong",
};

const shadowFor: Record<Variant, string> = {
  primary: "var(--shadow-panel-md)",
  secondary: "var(--shadow-panel-sm)",
};

function classesFor(variant: Variant, className: string) {
  return `${base} ${variants[variant]} ${className}`.trim();
}

type AnchorProps = { href: string; variant?: Variant } & Omit<
  ComponentProps<"a">,
  "href"
>;
type NativeButtonProps = { href?: never; variant?: Variant } & ComponentProps<
  "button"
>;

// Renders an <a> (hash links, downloads, external URLs) when href is set,
// otherwise a <button>. Props are forwarded correctly in both modes.
export function Button(props: AnchorProps | NativeButtonProps) {
  if (props.href !== undefined) {
    const {
      href,
      variant = "primary",
      className = "",
      children,
      target,
      rel,
      ...rest
    } = props;
    const safeRel =
      target === "_blank" ? rel ?? "noopener noreferrer" : rel;
    return (
      <a
        href={href}
        target={target}
        rel={safeRel}
        className={classesFor(variant, className)}
        style={{ boxShadow: shadowFor[variant] }}
        {...rest}
      >
        {children}
      </a>
    );
  }

  const { variant = "primary", className = "", children, ...rest } = props;
  return (
    <button
      className={classesFor(variant, className)}
      style={{ boxShadow: shadowFor[variant] }}
      {...rest}
    >
      {children}
    </button>
  );
}

// Internal route button using next/link, with next/link props forwarded.
export function LinkButton({
  href,
  children,
  variant = "primary",
  className = "",
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">) {
  return (
    <Link
      href={href}
      className={classesFor(variant, className)}
      style={{ boxShadow: shadowFor[variant] }}
      {...rest}
    >
      {children}
    </Link>
  );
}
