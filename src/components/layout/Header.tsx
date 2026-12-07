"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, routes } from "@/lib/site";
import { useActiveSection } from "@/lib/useActiveSection";
import { Container } from "@/components/ui/Container";

const ROUTE_FOR_ANCHOR: Record<string, string> = {
  "/#projects": routes.projects,
  "/#comedy": routes.comedy,
};

export function Header() {
  const pathname = usePathname();
  const ids = site.nav
    .map((item) => item.href.split("#")[1])
    .filter((id): id is string => id !== undefined);
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }, []);

  function navState(href: string) {
    const id = href.split("#")[1];
    const mappedRoute = ROUTE_FOR_ANCHOR[href];
    const directRouteActive =
      href === pathname ||
      (!href.includes("#") &&
        href !== routes.home &&
        pathname.startsWith(`${href}/`));
    const mappedRouteActive =
      mappedRoute !== undefined &&
      (pathname === mappedRoute || pathname.startsWith(`${mappedRoute}/`));
    const routeActive = directRouteActive || mappedRouteActive;
    const sectionActive =
      pathname === routes.home && id !== undefined && active === id;
    return { current: routeActive, active: routeActive || sectionActive };
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && open) closeMenu(true);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeMenu]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-panel-border bg-canvas/85 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href={routes.home}
          aria-label="elOpenMike — home"
          className="group inline-flex min-h-11 items-center gap-2.5 rounded-[4px] font-display text-xl font-extrabold tracking-tight text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-web"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-[4px] border-2 border-panel-border bg-spidey text-white transition-transform motion-safe:group-hover:-rotate-6"
            style={{ boxShadow: "var(--shadow-panel-sm)" }}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8.5" r="2" fill="currentColor" stroke="none" />
              <ellipse cx="12" cy="14" rx="2.6" ry="3.5" fill="currentColor" stroke="none" />
              <path d="M9.5 9.5L5.5 6.5M14.5 9.5L18.5 6.5M9 12L4.5 11.5M15 12L19.5 11.5M9.2 14.8L5 16.5M14.8 14.8L19 16.5M10.2 17L8 20M13.8 17L16 20" />
            </svg>
          </span>
          <span>
            <span className="text-web-strong">el</span>Open
            <span className="text-spidey-strong">Mike</span>
          </span>
        </Link>

        <nav aria-label="Site navigation" className="flex items-center gap-2 lg:gap-3.5">
          <ul className="hidden items-center gap-2.5 lg:flex">
            {site.nav.map((item) => {
              const state = navState(item.href);
              const isContact = item.href === "/#contact";
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={state.current ? "page" : undefined}
                    className={`relative inline-flex min-h-11 items-center rounded-[4px] text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-web ${
                      isContact
                        ? "border-2 border-panel-border bg-surface px-3.5 font-display font-bold hover:border-spidey hover:text-spidey-strong"
                        : "px-1.5"
                    } ${
                      state.active
                        ? isContact
                          ? "border-web text-web-strong"
                          : "text-web-strong after:absolute after:inset-x-1.5 after:bottom-2 after:h-[2.5px] after:bg-spidey after:content-['']"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <button
            ref={triggerRef}
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border-2 border-panel-border bg-surface text-ink transition-colors hover:border-spidey focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-web lg:hidden"
          >
            {open ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </nav>
      </Container>
      <div
        aria-hidden="true"
        className="scroll-progress-bar h-[3px] w-full bg-gradient-to-r from-spidey via-amber-rim to-web"
      />

      {open && (
        <>
          <div
            aria-hidden="true"
            onClick={() => closeMenu(false)}
            className="fixed inset-0 top-[66px] z-40 bg-canvas/75 backdrop-blur-xs lg:hidden"
          />
          <div
            id="mobile-nav"
            className="absolute inset-x-0 z-50 max-h-[calc(100dvh-4.125rem)] overflow-y-auto border-b border-panel-border bg-canvas/95 shadow-2xl backdrop-blur-md lg:hidden"
          >
            <Container className="py-4">
              <ul className="flex flex-col divide-y divide-edge/80">
                {site.nav.map((item) => {
                  const state = navState(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={state.current ? "page" : undefined}
                        onClick={() => closeMenu(false)}
                        className={`flex min-h-11 items-center justify-between gap-4 rounded-[4px] px-2 py-3 font-display text-base font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan ${
                          state.active
                            ? "bg-surface text-web-strong"
                            : "text-muted hover:bg-surface hover:text-ink"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span aria-hidden="true" className="text-web-strong">
                          ↗
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Container>
          </div>
        </>
      )}
    </header>
  );
}
