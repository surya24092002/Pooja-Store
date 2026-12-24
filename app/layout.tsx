import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sri Krishna Pooja Store — Cheruppaloor',
  description: 'Pooja essentials, homam goods, lamps, flowers and devotional items at Amman Temple Junction, Cheruppaloor.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
