import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { ToastProvider } from "@/components/motion/toaster";
import { UserMenu } from "@/components/user-menu";
import { getCurrentUser } from "@/lib/session";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });

export const metadata: Metadata = {
  title: "TixNow",
  description: "Buy and sell event tickets with QR entry",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  return (
    <html lang="en" className={`${inter.variable} ${bricolage.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <ToastProvider>
          <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/75 backdrop-blur-xl">
            <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
              <Logo />
              {user ? (
                <div className="flex items-center gap-2">
                  <Link href="/events/new" className="btn btn-ghost hidden !min-h-11 text-sm sm:inline-flex">
                    Create event
                  </Link>
                  <UserMenu name={user.name} email={user.email} />
                </div>
              ) : (
                <div className="flex items-center gap-1">
                  <Link href="/login" className="btn btn-ghost !min-h-11 text-sm">
                    Log in
                  </Link>
                  <Link href="/signup" className="btn btn-ink !min-h-11 text-sm">
                    Sign up
                  </Link>
                </div>
              )}
            </nav>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t border-line">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:px-6">
              <span>© {new Date().getFullYear()} TixNow</span>
              <span>Tickets for the nights you&apos;ll talk about.</span>
            </div>
          </footer>
        </ToastProvider>
      </body>
    </html>
  );
}
