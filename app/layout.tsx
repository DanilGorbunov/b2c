import type React from "react";
import "@/app/globals.css";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://b2stack.com"),
  title: {
    default: "B2Stack | AI-powered product design and development",
    template: "%s | B2Stack",
  },
  description:
    "B2Stack designs and builds web, mobile and AI products for startups and enterprises: user research, UI/UX design, interactive prototypes, frontend development and AI integration.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "B2Stack",
    url: "https://b2stack.com",
    title: "B2Stack | AI-powered product design and development",
    description:
      "Full-cycle product design and development with AI integration: research, UI/UX, prototypes, frontend.",
  },
  twitter: { card: "summary_large_image" },
  generator: "site_portfolio",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "B2Stack",
  url: "https://b2stack.com",
  logo: "https://b2stack.com/images/logo_favi/b2logo.svg",
  sameAs: ["https://www.linkedin.com/company/b2stacks/"],
  description:
    "Product design and development studio: user research, UI/UX design, interactive prototyping, frontend development and AI integration.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
          forcedTheme="dark"
        >
          <div className="relative flex min-h-screen flex-col bg-[#0A0A0A]">
            {/* <a href="#main-content" className="skip-link">
              Skip to main content
            </a> */}
            <SiteHeader />
            <main id="main-content" className="flex-1 relative z-10" tabIndex={-1}>{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
