import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Preloader } from "@/components/Preloader";

import appCss from "../styles.css?url";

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

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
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
      { title: "Morden Labs | We build the bold web." },
      {
        name: "description",
        content:
          "Morden Labs is a digital studio shipping web, mobile, AI automations, and SEO that actually works. We build software that moves businesses forward.",
      },
      {
        name: "keywords",
        content:
          "Morden Labs, MordenLabs, Miracle Fadahunsi, Fadahunsi Miracle, Dumpit, dumpit.tech, digital engineering studio, custom software, AI automation, web development, Lagos Nigeria, UK",
      },
      { name: "author", content: "Miracle Fadahunsi, Founder at Morden Labs" },
      {
        property: "og:title",
        content: "Morden Labs | We build software that moves businesses forward.",
      },
      {
        property: "og:description",
        content:
          "High-performance digital engineering studio building web platforms, mobile apps, enterprise AI systems, and automation.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content: "https://mordenlabs.com.ng/assets/aistudio/image_9818e303.png",
      },
      { property: "og:image:width", content: "842" },
      { property: "og:image:height", content: "1280" },
      {
        property: "og:image:alt",
        content: "Miracle Fadahunsi - Founder & Lead Engineer at Morden Labs",
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: "https://mordenlabs.com.ng/assets/aistudio/image_9818e303.png",
      },
      {
        name: "twitter:image:alt",
        content: "Miracle Fadahunsi - Founder & Lead Engineer at Morden Labs",
      },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      {
        name: "google-site-verification",
        content: "1U8gZhpzwM9ypOy6pJ-S2a2L0l5B0FKsoveksOC-SZA",
      },
    ],
    links: [
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico", sizes: "48x48 32x32 16x16" },
      { rel: "icon", type: "image/png", sizes: "48x48", href: "/favicon-48x48.png" },
      { rel: "icon", type: "image/png", sizes: "96x96", href: "/favicon-96x96.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/favicon-192x192.png" },
      { rel: "shortcut icon", href: "/favicon.ico" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/favicon-192x192.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const schemaOrgGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://mordenlabs.com.ng/#organization",
        name: "Morden Labs",
        alternateName: ["MordenLabs", "Morden Labs Digital Studio"],
        slogan: "We build software that moves businesses forward.",
        disambiguatingDescription:
          "Morden Labs is an engineering and digital product studio founded by Fadahunsi Miracle, specializing in custom software development, enterprise AI automation, and web platforms in the UK, Nigeria, and worldwide.",
        url: "https://mordenlabs.com.ng",
        logo: "https://mordenlabs.com.ng/morden-logo.png",
        description:
          "High-end digital engineering studio building web platforms, mobile apps, enterprise AI systems, and business automation.",
        areaServed: [
          { "@type": "Country", name: "Nigeria" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "AdministrativeArea", name: "Worldwide" },
        ],
        knowsAbout: [
          "Custom Software Development",
          "Web Engineering",
          "Mobile Applications",
          "Enterprise AI Systems",
          "Business Automation",
        ],
        founder: {
          "@type": "Person",
          "@id": "https://mordenlabs.com.ng/#founder",
          name: "Miracle Fadahunsi",
          alternateName: ["Fadahunsi Miracle", "Miracle Fadahunsi Morden Labs"],
          jobTitle: "Founder & Lead Engineer",
          image: "https://mordenlabs.com.ng/assets/aistudio/image_9818e303.png",
          worksFor: {
            "@id": "https://mordenlabs.com.ng/#organization",
          },
        },
        sameAs: [
          "https://www.linkedin.com/company/mordenlabs",
          "https://www.linkedin.com/in/miracle-fadahunsi-897149295/",
        ],
        owns: [
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.dumpit.tech/#app",
            name: "Dumpit: Gesture-Controlled File Transfer",
            url: "https://www.dumpit.tech/",
          },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://www.dumpit.tech/#app",
        name: "Dumpit",
        alternateName: [
          "Dumpit: Gesture-Controlled File Transfer",
          "Dumpit File Transfer",
          "dumpit.tech",
        ],
        url: "https://www.dumpit.tech/",
        image: "https://mordenlabs.com.ng/dumpit-showcase.png",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Web Browser (Cross-Platform Chrome, Safari, Firefox, Edge)",
        description:
          "A browser-based application that turns file sharing into a visible hand gesture using WebRTC and MediaPipe hand tracking. Users stage files, create a private room, grab with a fist to send, and open hands to catch over local Wi-Fi with no accounts or cloud storage required.",
        author: {
          "@id": "https://mordenlabs.com.ng/#founder",
        },
        creator: {
          "@id": "https://mordenlabs.com.ng/#founder",
        },
        publisher: {
          "@id": "https://mordenlabs.com.ng/#organization",
        },
      },
      {
        "@type": "Person",
        "@id": "https://mordenlabs.com.ng/#founder",
        name: "Miracle Fadahunsi",
        alternateName: ["Fadahunsi Miracle", "Miracle Fadahunsi Morden Labs"],
        jobTitle: "Founder & Lead Engineer",
        image: {
          "@type": "ImageObject",
          "@id": "https://mordenlabs.com.ng/#founder-photo",
          url: "https://mordenlabs.com.ng/assets/aistudio/image_9818e303.png",
          contentUrl: "https://mordenlabs.com.ng/assets/aistudio/image_9818e303.png",
          caption: "Miracle Fadahunsi, Founder of Morden Labs and Creator of Dumpit",
          width: "842",
          height: "1280",
          representativeOfPage: true,
        },
        worksFor: {
          "@id": "https://mordenlabs.com.ng/#organization",
        },
        url: "https://mordenlabs.com.ng/about#leadership",
        email: "mailto:support@mordenlabs.com.ng",
        sameAs: ["https://www.linkedin.com/in/miracle-fadahunsi-897149295/"],
        knowsAbout: [
          "Software Architecture",
          "Artificial Intelligence",
          "Full-Stack Web Development",
          "MediaPipe & Computer Vision",
          "WebRTC & P2P Protocols",
          "Mobile Engineering",
          "Automation & CRM",
        ],
        creator: [
          {
            "@id": "https://www.dumpit.tech/#app",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://mordenlabs.com.ng/#website",
        url: "https://mordenlabs.com.ng",
        name: "Morden Labs",
        alternateName: ["MordenLabs", "Morden Labs Studio", "Morden Labs Digital Studio"],
        publisher: {
          "@id": "https://mordenlabs.com.ng/#organization",
        },
        inLanguage: "en-US",
      },
      {
        "@type": "ItemList",
        "@id": "https://mordenlabs.com.ng/#navigation",
        name: "Main Site Navigation",
        itemListElement: [
          {
            "@type": "SiteNavigationElement",
            position: 1,
            name: "About Us",
            description:
              "Meet Morden Labs, leadership by Fadahunsi Miracle, and our modern engineering approach.",
            url: "https://mordenlabs.com.ng/about",
          },
          {
            "@type": "SiteNavigationElement",
            position: 2,
            name: "Services",
            description:
              "Full-stack web engineering, mobile apps, enterprise AI automations, speed SEO, and CMS integrations.",
            url: "https://mordenlabs.com.ng/services",
          },
          {
            "@type": "SiteNavigationElement",
            position: 3,
            name: "Featured Projects",
            description:
              "Production case studies including UK commercial platforms, healthcare CRMs, and government AI systems.",
            url: "https://mordenlabs.com.ng/work",
          },
          {
            "@type": "SiteNavigationElement",
            position: 4,
            name: "Contact",
            description:
              "Initiate a project conversation or consultation with Morden Labs with a 24-hour reply window.",
            url: "https://mordenlabs.com.ng/contact",
          },
        ],
      },
    ],
  };

  return (
    <html lang="en" className="dark">
      <head>
        <meta
          name="google-site-verification"
          content="1U8gZhpzwM9ypOy6pJ-S2a2L0l5B0FKsoveksOC-SZA"
        />
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrgGraph) }}
        />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-accent-brand selection:text-white">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Preloader />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
