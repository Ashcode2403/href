import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Harikrishnan & Reshma | Wedding Invitation',
  description: 'Join Harikrishnan and Reshma as they begin their forever. Wedding celebrations, 29–31 January 2027.',
  openGraph: { title: 'Harikrishnan & Reshma', description: 'A celebration of love, family and forever — 31 January 2027.' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
