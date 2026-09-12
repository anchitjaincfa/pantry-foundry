import type { Metadata } from "next";
import "./globals.css";
import { DemoBanner } from "@/components/pf/demo-banner";
import { SiteHeader } from "@/components/pf/site-header";

export const metadata: Metadata = {
  title: "Pantry Foundry — Turn a family recipe into a retail-ready brand",
  description:
    "Pantry Foundry is a demo family-recipe holding company: recipe intake, co-packer matching, unit-economics modeling, and launch, all in one operator dashboard.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        <DemoBanner />
        <SiteHeader />
        <main>{children}</main>
      </body>
    </html>
  );
}
