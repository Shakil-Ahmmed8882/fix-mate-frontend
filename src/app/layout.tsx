import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import { QueryProvider } from "./providers/QueryProvider";
import { ToastProvider } from "@/design-system/feedback/toast/ToastProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FixMate — Book trusted home-service technicians",
  description:
    "FixMate connects you with vetted plumbers, electricians, cleaners, and painters — request, pay, and track every job in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <Script id="fixmate-theme-preference" strategy="beforeInteractive">
          {`try {
            const savedTheme = localStorage.getItem("fixmate-theme");
            document.documentElement.classList.toggle("dark", savedTheme === "dark");
          } catch {}
          `}
        </Script>
        <QueryProvider>
          <ToastProvider>{children}</ToastProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
