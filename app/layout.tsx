import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Awareness Video Agent',
  description: 'Generate 5-6 minute awareness video scripts and editing plans tailored for your channel.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
