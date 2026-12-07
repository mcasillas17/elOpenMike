import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "ghost";

const VARIANT: Record<Variant, string> = {
  primary:
    "bg-spidey text-white border-panel-border hover:bg-spidey-dark",
  ghost:
    "bg-surface text-ink border-panel-border hover:border-web hover:text-web-strong",
};

const SHADOW: Record<Variant, string> = {
  primary: "var(--shadow-panel-md)",
  ghost: "var(--shadow-panel-sm)",
};

const base =
  "pressable inline-flex min-h-11 items-center justify-center rounded-[4px] border-2 px-5 py-2.5 font-display text-sm font-bold tracking-tight transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan";

// External-URL flavor: renders <a>. Mirrors Button.tsx's target/rel safety.
export function ComicButton(
  props: { href: string; variant?: Variant } & Omit<
    ComponentProps<"a">,
    "href"
  >,
) {
  const {
    href,
    variant = "primary",
    className = "",
    children,
    target,
    rel,
    ...rest
  } = props;
  const safeRel = target === "_blank" ? rel ?? "noopener noreferrer" : rel;
  return (
    <a
      href={href}
      target={target}
      rel={safeRel}
      className={`${base} ${VARIANT[variant]} ${className}`.trim()}
      style={{ boxShadow: SHADOW[variant] }}
      {...rest}
    >
      {children}
    </a>
  );
}

// Internal-route flavor: renders next/link.
export function ComicLinkButton({
  href,
  variant = "primary",
  className = "",
  children,
  ...rest
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">) {
  return (
    <Link
      href={href}
      className={`${base} ${VARIANT[variant]} ${className}`.trim()}
      style={{ boxShadow: SHADOW[variant] }}
      {...rest}
    >
      {children}
    </Link>
  );
}
