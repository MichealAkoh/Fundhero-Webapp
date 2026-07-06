import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "FundHero - Crowdfunding & Everyday Fundraising Platform",
  description: "FundHero makes every donor a hero. Start team campaigns, raise funds on behalf of others, manage direct bank withdrawals, and track progress using milestone-based escrow trust roadmaps.",
  keywords: ["crowdfunding", "donation platform", "community fundraising", "wedding registry", "music funding", "gofundme alternative", "fundhero"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans bg-background text-foreground">
        <Header />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
