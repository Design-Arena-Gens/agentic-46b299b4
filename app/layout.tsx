import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ElectroFire Editor',
  description: 'A block-based creative coding editor',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
