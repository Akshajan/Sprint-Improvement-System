import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { getSession } from "@/lib/session";
import { logout } from "@/actions/auth";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sprint Improvement System",
  description: "Modern, dynamic tracking for athletes. Kerala diet, sprints, and stretching.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getSession();

  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-slate-950 text-slate-50 min-h-screen flex flex-col overflow-x-hidden relative`}>
        
        {/* Animated Background Elements */}
        <div className="fixed inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#0ea5e9_100%)] opacity-40"></div>
        <div className="absolute top-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none -z-10"></div>

        <nav className="glass sticky top-0 z-50 w-full px-6 py-4 flex justify-between items-center border-b border-white/10">
          <Link href="/" className="text-xl font-bold tracking-tight text-white flex gap-2 items-center group">
            <span className="bg-cyan-500 w-8 h-8 rounded-lg flex items-center justify-center text-slate-900 group-hover:scale-110 transition-transform">⚡</span>
            Sprint System
          </Link>
          <div className="flex gap-4 items-center">
            {session?.userId ? (
              <>
                <Link href="/dashboard" className="text-slate-300 hover:text-white transition-colors">Dashboard</Link>
                <form action={logout}>
                  <button type="submit" className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-sm font-medium">
                    Log out
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Sign In</Link>
                <Link href="/login" className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-900 transition-colors text-sm font-semibold shadow-lg shadow-cyan-500/30">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </nav>
        
        <main className="flex-1 flex flex-col relative z-10 w-full max-w-7xl mx-auto p-6 md:p-12">
          {children}
        </main>

        <footer className="border-t border-white/10 mt-auto py-8 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Sprint Improvement System.</p>
        </footer>
      </body>
    </html>
  );
}
