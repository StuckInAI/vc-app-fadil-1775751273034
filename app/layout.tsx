import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Unstuck Labs — VC Portal',
  description: 'Access curated startups from the Unstuck Labs network. Discover founders from Unstuck Tuesday events and our accelerator program.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
