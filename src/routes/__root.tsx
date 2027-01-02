import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";
import appCss from "../styles.css?url";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { ThemeProvider, THEME_INIT_SCRIPT } from "@/components/site/ThemeProvider";
import { SITE_URL } from "@/components/site/constants";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";
import { SERVICE_FEES } from "@/data/serviceFees";
import type { AuthChangeEvent } from "@supabase/supabase-js";

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Newsreader:opsz,wght@6..72,500;6..72,600;6..72,700&display=swap";

const LOGO_URL = SITE_URL + "/painfix-logo.png";
const CLARITY_HOST = new URL(SITE_URL).hostname.replace(/^www\./, "");
const CLARITY_SCRIPT = `(function () {
  var host = window.location.hostname;
  if (host.indexOf("www.") === 0) host = host.slice(4);
  if (host !== ${JSON.stringify(CLARITY_HOST)}) return;

  function loadClarity() {
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r);
      t.async = 1;
      t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0];
      y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", "xkrug632ml");
  }

  function scheduleClarity() {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(loadClarity, { timeout: 6000 });
    } else {
      window.setTimeout(loadClarity, 3000);
    }
  }

  if (document.readyState === "complete") {
    scheduleClarity();
  } else {
    window.addEventListener("load", scheduleClarity, { once: true });
  }
})();`;

const GA4_MEASUREMENT_ID = "G-91JS1V1T9E";
const GA4_SCRIPT = `(function () {
  var host = window.location.hostname;
  if (host.indexOf("www.") === 0) host = host.slice(4);
  if (host !== ${JSON.stringify(CLARITY_HOST)}) return;
  if (/^\\/(admin|patient|portal|sign-in|login)(\\/|$)/.test(window.location.pathname)) return;
  if (document.querySelector('script[data-ga4-measurement="G-91JS1V1T9E"]')) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", "${GA4_MEASUREMENT_ID}", { send_page_view: false });

  var ga4Requested = false;
  function loadGA4() {
    if (ga4Requested) return;
    ga4Requested = true;
    if (document.querySelector('script[data-ga4-measurement="G-91JS1V1T9E"]')) return;
    var script = document.createElement("script");
    script.async = true;
    script.dataset.ga4Measurement = "${GA4_MEASUREMENT_ID}";
    script.src = "https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}";
    document.head.appendChild(script);
  }

  function scheduleGA4() {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(loadGA4, { timeout: 5000 });
    } else {
      window.setTimeout(loadGA4, 2500);
    }
  }

  if (document.readyState === "complete") {
    scheduleGA4();
  } else {
    window.addEventListener("load", scheduleGA4, { once: true });
  }

  // Load the external analytics library earlier when the visitor starts using the page.
  ["pointerdown", "keydown", "touchstart", "scroll"].forEach(function (type) {
    window.addEventListener(type, loadGA4, { once: true, passive: true });
  });

  // Track contact and appointment intent without collecting form values or other
  // patient-identifying information. Events use GA4's recommended generate_lead.
  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!(target instanceof Element)) return;
    var link = target.closest("a[href]");
    if (!link) return;
    var href = link.getAttribute("href") || "";
    var contactMethod = "";
    if (/^tel:/i.test(href)) contactMethod = "phone";
    else if (href.includes("wa.me") || href.includes("api.whatsapp.com")) contactMethod = "whatsapp";

    // A click starts contact intent; it does not prove that a call connected or
    // that a WhatsApp message was sent. Keep it separate from submitted leads.
    if (contactMethod) {
      window.gtag("event", "contact_click", {
        contact_method: contactMethod,
        cta_location: link.dataset.ctaLocation || "unspecified",
        page_path: window.location.pathname,
        transport_type: "beacon"
      });
      return;
    }

    if (href.includes("calendly.com") || href.includes("/book-appointment")) {
      window.gtag("event", "appointment_cta_click", {
        booking_destination: href.includes("calendly.com") ? "calendly" : "website_form",
        cta_location: link.dataset.ctaLocation || "unspecified",
        page_path: window.location.pathname,
        transport_type: "beacon"
      });
    }
  }, true);

  document.addEventListener("submit", function (event) {
    var form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    var path = window.location.pathname;
    // This form only validates and prepares details; it does not submit a booking.
    if (path !== "/book-appointment") return;
    window.gtag("event", "appointment_details_ready", {
      page_path: path,
      transport_type: "beacon"
    });
  }, true);
})();`;

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#032E61" },
      { name: "author", content: "PainFix Physiotherapy Clinic" },
      { name: "google-site-verification", content: "3bV8F81i2VTJdIbqGuC217jQ4AaSTxmLIKHuNJzc16U" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "PainFix Physiotherapy Clinic" },
      { property: "og:image", content: `${SITE_URL}/painfix-logo.png` },
      { property: "og:image:secure_url", content: `${SITE_URL}/painfix-logo.png` },
      { property: "og:image:alt", content: "PainFix Physiotherapy Clinic in Multan" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/painfix-logo.png` },
      { name: "twitter:image:alt", content: "PainFix Physiotherapy Clinic in Multan" },
      { title: "PainFix Physiotherapy Clinic — Multan" },
      { property: "og:title", content: "PainFix Physiotherapy Clinic — Multan" },
      { name: "twitter:title", content: "PainFix Physiotherapy Clinic — Multan" },
      {
        name: "description",
        content:
          "PainFix Physiotherapy Clinic in Multan, Pakistan — evidence-based physiotherapy and rehabilitation for lasting pain relief, injury recovery, and restored movement.",
      },
      {
        property: "og:description",
        content:
          "PainFix Physiotherapy Clinic in Multan, Pakistan — evidence-based physiotherapy and rehabilitation for lasting pain relief, injury recovery, and restored movement.",
      },
      {
        name: "twitter:description",
        content:
          "PainFix Physiotherapy Clinic in Multan, Pakistan — evidence-based physiotherapy and rehabilitation for lasting pain relief, injury recovery, and restored movement.",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", sizes: "180x180", href: "/painfix-icon-180.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/painfix-icon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      // Preload the font CSS as a resource so it is discovered early, but load
      // it non-render-blocking (the swap happens in RootShell) so FCP isn't
      // gated on a cross-origin stylesheet round-trip. font-display:swap in the
      // URL keeps text visible with the fallback until the webfont arrives.
      { rel: "preload", as: "style", href: FONT_HREF },
      // DNS prefetch for third-party origins that load lazily (on scroll,
      // interaction, or idle). Cheaper than preconnect and avoids reserving
      // sockets for origins that may never be needed on a given visit.
      { rel: "dns-prefetch", href: "https://www.clarity.ms" },
      { rel: "dns-prefetch", href: "https://assets.calendly.com" },
      { rel: "dns-prefetch", href: "https://www.google.com" },
      { rel: "dns-prefetch", href: "https://maps.googleapis.com" },
    ],

    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["MedicalClinic", "LocalBusiness"],
          "@id": SITE_URL + "/#clinic",
          name: "PainFix Physiotherapy Clinic",
          url: SITE_URL,
          logo: LOGO_URL,
          image: LOGO_URL,
          description:
            "Evidence-based physiotherapy and rehabilitation in Multan, Pakistan. Personalized treatment plans for pain relief, injury recovery, and restored movement.",
          telephone: "+92-314-3039582",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Usman Raja Market, Near Khair Ul Maarif School, Shalimar Colony",
            addressLocality: "Multan",
            addressRegion: "Punjab",
            addressCountry: "PK",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 30.239469,
            longitude: 71.4856386,
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              opens: "11:00",
              closes: "16:00",
            },
          ],
          medicalSpecialty: "Physiotherapy",
          hasMap: "https://maps.google.com/?cid=8626724576429817038",
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Confirmed Physiotherapy Fees",
            itemListElement: Object.values(SERVICE_FEES).map((fee) => ({
              "@type": "Offer",
              name: fee.name,
              description: fee.description,
              price: fee.amount,
              priceCurrency: fee.currency,
            })),
          },
          sameAs: [
            "https://facebook.com/painfixphysiotherapy1",
            "https://instagram.com/painfixphysiotherapy_",
            "https://tiktok.com/@painfixphysiotherapy",
            "https://www.linkedin.com/company/painfix-physiotherapy-clinic1/",
            "https://www.youtube.com/@painfixphysiotherapy1",
          ],
        }),
      },
      {
        // Microsoft Clarity — load only on the official PainFix host (and its
        // www alias), never on local or deployment previews. Defer until idle.
        children: CLARITY_SCRIPT,
      },
      {
        // Google Analytics 4 — official PainFix host only; private routes are excluded.
        children: GA4_SCRIPT,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {/* Non-render-blocking web fonts: load with media="print" then flip to
            "all" once the stylesheet arrives, so FCP isn't gated on the
            cross-origin font CSS. The inline script performs the swap (React
            strips string event handlers, so this is more reliable than onload).
            <noscript> keeps fonts for no-JS clients. */}
        <link id="gfont-css" rel="stylesheet" href={FONT_HREF} media="print" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var g=document.getElementById('gfont-css');if(!g)return;function a(){g.media='all';}if(g.sheet){a();}else{g.addEventListener('load',a,{once:true});}})();",
          }}
        />
        <noscript>
          <link rel="stylesheet" href={FONT_HREF} />
        </noscript>
      </head>
      <body>
        {children}
        <Scripts />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}

function NavigationProgress() {
  const isLoading = useRouterState({ select: (state) => state.isLoading });

  if (!isLoading) return null;

  return (
    <div
      role="progressbar"
      aria-label="Loading page"
      className="fixed inset-x-0 top-0 z-[100] h-1 overflow-hidden bg-primary/15"
    >
      <div className="h-full w-1/3 animate-pulse rounded-r-full bg-secondary" />
    </div>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    if (/^\/(admin|patient|portal|sign-in|login)(\/|$)/.test(pathname)) return;
    const analyticsWindow = window as Window & {
      gtag?: (command: string, eventName: string, params: Record<string, string>) => void;
    };
    analyticsWindow.gtag?.("event", "page_view", {
      page_path: pathname,
      page_location: window.location.origin + pathname,
      page_title: document.title,
    });
  }, [pathname]);

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;
    // Defer the Supabase client (auth + realtime) off the initial bundle; the
    // marketing pages never need it before hydration completes.
    void import("@/integrations/supabase/client").then(({ supabase }) => {
      if (!active) return;
      const { data } = supabase.auth.onAuthStateChange((event: AuthChangeEvent) => {
        if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
        router.invalidate();
        if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
      });
      unsubscribe = () => data.subscription.unsubscribe();
    });
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [router, queryClient]);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          <NavigationProgress />
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
          <WhatsAppFab />
          <Toaster position="top-center" richColors />
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
