import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ferry Times — Washington State Ferries',
  description:
    'Plan WSF sailings the way you plan flights. Search any route, any day, in seconds.',
};

export const viewport: Viewport = {
  themeColor: '#0c6cb5',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
