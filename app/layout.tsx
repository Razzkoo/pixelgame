import type { Metadata } from 'next';
import { Press_Start_2P } from 'next/font/google';
import { GameProvider } from '@/contexts/GameContext';
import './globals.css';

const pressStart2P = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-pixel',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'RPG Card Game',
  description:
    '2D pixel game with card battle mechanics.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={pressStart2P.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <GameProvider>{children}</GameProvider>
      </body>
    </html>
  );
}