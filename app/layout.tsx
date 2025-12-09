import type { Metadata } from "next";
import "./globals.css";
import { PageHeader } from "@/components/general/PageHeader";
import { Footer } from "@/components/general/Footer";

export const metadata: Metadata = {
  title: "Where's My Path? - Government Career Launchpad",
  description: "Discover state, city, and county careers that match your strengths and interests.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <PageHeader />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
