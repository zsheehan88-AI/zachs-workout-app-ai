import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Image from "next/image";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "G-Pain Workout App",
  description: "Track your workouts and gains",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-zinc-950 text-white">
        <header className="flex items-center gap-3 px-6 py-4 border-b border-zinc-800">
          <Image src="/logo.png" alt="G-Pain Workout App" width={56} height={56} priority />
          <span className="text-xl font-bold tracking-wide text-yellow-400">G-PAIN</span>
        </header>
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
