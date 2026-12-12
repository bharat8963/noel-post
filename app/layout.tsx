import type { Metadata, Viewport } from 'next';
import './globals.css';
import Ambience from '@/components/Ambience';

const host = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');
const description = 'Step into a little winter world, create a personal Christmas card and share the magic with one beautiful link.';
export const metadata: Metadata = {
  metadataBase: new URL(host), title: 'Noël Post — A Christmas worth remembering', description,
  openGraph: { title: 'Noel Post', description, type: 'website' }, twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#0b2b20' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500&family=Jost:wght@400;500&display=swap" /></head>
      <body className="font-body"><Ambience />{children}</body>
    </html>
  );
}
