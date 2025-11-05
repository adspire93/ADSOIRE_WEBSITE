import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ADOSIRE - Digital Marketing Agency',
  description: 'Full-cycle digital marketing agency specializing in AI-powered solutions, social media marketing, SEO, and brand development.',
  keywords: ['digital marketing', 'social media', 'SEO', 'branding', 'AI solutions'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
