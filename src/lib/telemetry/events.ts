// First-party, cookieless usage telemetry event registry.
// Follows a strict allowlist: props are closed enums, route templates, slugs,
// and short identifiers — never free text, IPs, User-Agents, or PII.

export const TELEMETRY_EVENT_NAME = "elopenmike_usage";
export const MAX_TELEMETRY_BYTES = 2048;

export const ALLOWED_ROUTES = [
  "/",
  "/projects",
  "/projects/[slug]",
  "/blog",
  "/blog/[slug]",
  "/blog/tag/[slug]",
  "/comedy",
  "/other",
] as const;

export type TelemetryRoute = (typeof ALLOWED_ROUTES)[number];

export const RESUME_PLACEMENTS = [
  "hero",
  "experience",
  "how_i_work",
  "contact",
  "footer",
] as const;

export const PROJECT_OPEN_SURFACES = [
  "home",
  "casefile",
  "about",
  "blog",
  "project_nav",
  "not_found",
] as const;

export const PROJECT_LIVE_SURFACES = ["home", "casefile", "detail"] as const;
export const CASEFILE_CATEGORIES = [
  "all",
  "products",
  "developer-tools",
  "games",
] as const;
export const THEME_MODES = ["brand-new-day", "spider-verse"] as const;
export const THEME_TRIGGERS = ["pill", "footer", "konami", "escape"] as const;
export const EXPERIENCE_TARGETS = ["role", "all", "collapse_all"] as const;
export const EMAIL_PLACEMENTS = [
  "hero",
  "contact",
  "footer",
  "blog",
  "error",
] as const;
export const COPY_OUTCOMES = ["copied", "error"] as const;
export const COMEDY_SURFACES = ["home", "comedy", "project_detail"] as const;
export const CAROUSEL_DIRECTIONS = [
  "next",
  "prev",
  "dot",
  "swipe",
  "key",
] as const;
export const SOCIAL_CHANNELS = ["github", "linkedin", "youtube", "rss"] as const;
export const SOCIAL_PLACEMENTS = ["hero", "footer", "comedy", "blog"] as const;
export const EVIDENCE_KINDS = ["external", "internal", "pdf"] as const;

export type TelemetryActionPayload =
  | {
      action: "resume_download";
      placement: (typeof RESUME_PLACEMENTS)[number];
    }
  | {
      action: "project_open";
      slug: string;
      surface: (typeof PROJECT_OPEN_SURFACES)[number];
    }
  | {
      action: "project_live_click";
      slug: string;
      surface: (typeof PROJECT_LIVE_SURFACES)[number];
    }
  | {
      action: "project_source_click";
      slug: string;
      surface: "detail";
    }
  | {
      action: "casefile_filter";
      category: (typeof CASEFILE_CATEGORIES)[number];
    }
  | {
      action: "theme_toggle";
      theme: (typeof THEME_MODES)[number];
      trigger: (typeof THEME_TRIGGERS)[number];
    }
  | {
      action: "experience_expand";
      target: (typeof EXPERIENCE_TARGETS)[number];
      role?: string;
    }
  | {
      action: "contact_email_click";
      placement: (typeof EMAIL_PLACEMENTS)[number];
    }
  | {
      action: "email_copy";
      outcome: (typeof COPY_OUTCOMES)[number];
    }
  | {
      action: "code_copy";
      language: string;
      outcome: (typeof COPY_OUTCOMES)[number];
    }
  | {
      action: "comedy_play";
      clip: string;
      surface: (typeof COMEDY_SURFACES)[number];
    }
  | {
      action: "carousel_step";
      gallery: string;
      direction: (typeof CAROUSEL_DIRECTIONS)[number];
    }
  | {
      action: "outbound_social_click";
      channel: (typeof SOCIAL_CHANNELS)[number];
      placement: (typeof SOCIAL_PLACEMENTS)[number];
    }
  | {
      action: "evidence_click";
      surface: "how_i_work";
      kind: (typeof EVIDENCE_KINDS)[number];
    };

export type TelemetryInput = TelemetryActionPayload & {
  route?: string;
};

export type ValidatedTelemetryEvent = TelemetryActionPayload & {
  route: TelemetryRoute;
};

const SAFE_ID = /^[a-z0-9][a-z0-9._-]{0,63}$/i;

export function normalizeRoute(pathname: unknown): TelemetryRoute {
  if (typeof pathname !== "string") return "/other";
  const clean = pathname.split("?")[0]?.split("#")[0]?.replace(/\/+$/, "") || "/";
  if (clean === "/") return "/";
  if (clean === "/projects") return "/projects";
  if (/^\/projects\/[^/]+$/.test(clean)) return "/projects/[slug]";
  if (clean === "/blog") return "/blog";
  if (/^\/blog\/tag\/[^/]+$/.test(clean)) return "/blog/tag/[slug]";
  if (/^\/blog\/[^/]+$/.test(clean)) return "/blog/[slug]";
  if (clean === "/comedy") return "/comedy";
  return "/other";
}

function isOneOf<const T extends readonly string[]>(
  value: unknown,
  allowed: T,
): value is T[number] {
  return typeof value === "string" && (allowed as readonly string[]).includes(value);
}

function isSafeId(value: unknown): value is string {
  return typeof value === "string" && SAFE_ID.test(value);
}

function onlyKeys(obj: Record<string, unknown>, allowed: string[]): boolean {
  return Object.keys(obj).every((key) => allowed.includes(key));
}

export function validateTelemetryEvent(
  raw: unknown,
): ValidatedTelemetryEvent | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;
  const route = normalizeRoute(obj.route ?? "/");

  switch (obj.action) {
    case "resume_download":
      if (
        onlyKeys(obj, ["action", "route", "placement"]) &&
        isOneOf(obj.placement, RESUME_PLACEMENTS)
      ) {
        return { action: "resume_download", placement: obj.placement, route };
      }
      return null;

    case "project_open":
      if (
        onlyKeys(obj, ["action", "route", "slug", "surface"]) &&
        isSafeId(obj.slug) &&
        isOneOf(obj.surface, PROJECT_OPEN_SURFACES)
      ) {
        return {
          action: "project_open",
          slug: obj.slug.toLowerCase(),
          surface: obj.surface,
          route,
        };
      }
      return null;

    case "project_live_click":
      if (
        onlyKeys(obj, ["action", "route", "slug", "surface"]) &&
        isSafeId(obj.slug) &&
        isOneOf(obj.surface, PROJECT_LIVE_SURFACES)
      ) {
        return {
          action: "project_live_click",
          slug: obj.slug.toLowerCase(),
          surface: obj.surface,
          route,
        };
      }
      return null;

    case "project_source_click":
      if (
        onlyKeys(obj, ["action", "route", "slug", "surface"]) &&
        isSafeId(obj.slug) &&
        obj.surface === "detail"
      ) {
        return {
          action: "project_source_click",
          slug: obj.slug.toLowerCase(),
          surface: "detail",
          route,
        };
      }
      return null;

    case "casefile_filter":
      if (
        onlyKeys(obj, ["action", "route", "category"]) &&
        isOneOf(obj.category, CASEFILE_CATEGORIES)
      ) {
        return { action: "casefile_filter", category: obj.category, route };
      }
      return null;

    case "theme_toggle":
      if (
        onlyKeys(obj, ["action", "route", "theme", "trigger"]) &&
        isOneOf(obj.theme, THEME_MODES) &&
        isOneOf(obj.trigger, THEME_TRIGGERS)
      ) {
        return {
          action: "theme_toggle",
          theme: obj.theme,
          trigger: obj.trigger,
          route,
        };
      }
      return null;

    case "experience_expand":
      if (
        onlyKeys(obj, ["action", "route", "target", "role"]) &&
        isOneOf(obj.target, EXPERIENCE_TARGETS) &&
        (obj.role === undefined || isSafeId(obj.role))
      ) {
        return obj.role !== undefined
          ? {
              action: "experience_expand",
              target: obj.target,
              role: obj.role.toLowerCase(),
              route,
            }
          : { action: "experience_expand", target: obj.target, route };
      }
      return null;

    case "contact_email_click":
      if (
        onlyKeys(obj, ["action", "route", "placement"]) &&
        isOneOf(obj.placement, EMAIL_PLACEMENTS)
      ) {
        return {
          action: "contact_email_click",
          placement: obj.placement,
          route,
        };
      }
      return null;

    case "email_copy":
      if (
        onlyKeys(obj, ["action", "route", "outcome"]) &&
        isOneOf(obj.outcome, COPY_OUTCOMES)
      ) {
        return { action: "email_copy", outcome: obj.outcome, route };
      }
      return null;

    case "code_copy":
      if (
        onlyKeys(obj, ["action", "route", "language", "outcome"]) &&
        isSafeId(obj.language) &&
        isOneOf(obj.outcome, COPY_OUTCOMES)
      ) {
        return {
          action: "code_copy",
          language: obj.language.toLowerCase(),
          outcome: obj.outcome,
          route,
        };
      }
      return null;

    case "comedy_play":
      if (
        onlyKeys(obj, ["action", "route", "clip", "surface"]) &&
        isSafeId(obj.clip) &&
        isOneOf(obj.surface, COMEDY_SURFACES)
      ) {
        return {
          action: "comedy_play",
          clip: obj.clip,
          surface: obj.surface,
          route,
        };
      }
      return null;

    case "carousel_step":
      if (
        onlyKeys(obj, ["action", "route", "gallery", "direction"]) &&
        isSafeId(obj.gallery) &&
        isOneOf(obj.direction, CAROUSEL_DIRECTIONS)
      ) {
        return {
          action: "carousel_step",
          gallery: obj.gallery.toLowerCase(),
          direction: obj.direction,
          route,
        };
      }
      return null;

    case "outbound_social_click":
      if (
        onlyKeys(obj, ["action", "route", "channel", "placement"]) &&
        isOneOf(obj.channel, SOCIAL_CHANNELS) &&
        isOneOf(obj.placement, SOCIAL_PLACEMENTS)
      ) {
        return {
          action: "outbound_social_click",
          channel: obj.channel,
          placement: obj.placement,
          route,
        };
      }
      return null;

    case "evidence_click":
      if (
        onlyKeys(obj, ["action", "route", "surface", "kind"]) &&
        obj.surface === "how_i_work" &&
        isOneOf(obj.kind, EVIDENCE_KINDS)
      ) {
        return {
          action: "evidence_click",
          surface: "how_i_work",
          kind: obj.kind,
          route,
        };
      }
      return null;

    default:
      return null;
  }
}
