import type { Metadata } from "next";
import "@/styles/globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";

export const metadata: Metadata = {
  title: {
    default: "Saif Ali Portfolio",
    template: "%s | Saif Ali Portfolio",
  },
  description:
    "Portfolio of Saif Ali — Solo developer, UI/UX & brand designer, and automation specialist crafting fast websites, brands, and intelligent workflows.",
  keywords: [
    "Saif Ali",
    "Web Developer",
    "UI/UX Designer",
    "Brand Design",
    "Workflow Automation",
    "AI Automation",
    "Next.js Developer",
    "Product Design",
  ],
  authors: [{ name: "Saif Ali" }],
  openGraph: {
    title: "Saif Ali Portfolio",
    description:
      "Solo developer, designer & automation specialist building websites, brands, and workflows brick by brick.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=Cormorant+Garamond:ital,wght@1,500;1,600;1,700&family=Playfair+Display:ital,wght@1,400;1,500;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
