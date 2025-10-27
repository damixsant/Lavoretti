import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Lavoretti',
  description: 'On-demand jobs platform',
  themeColor: '#0E0E10',
  manifest: '/manifest.json'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it" className="dark">
      <body>{children}</body>
    </html>
  );
}

