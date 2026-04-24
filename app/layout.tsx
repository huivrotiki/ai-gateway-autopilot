import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AI Autopilot',
  description: 'Single-endpoint AI chat powered by Vercel AI Gateway'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${inter.className} h-full bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]`}
      >
        {children}
      </body>
    </html>
  );
}
