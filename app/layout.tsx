import type { Metadata } from 'next';
import './globals.css';
import { Header, Footer } from './ui';

export const metadata: Metadata = {
  title: 'Sahab Zada Electric & Electronics Store',
  description: 'Solar and electrical equipment from Sahab Zada Electric & Electronics Store in Malakwal.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header />{children}<Footer /></body></html>;
}
