import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Cultural Hip Hop | UMass Amherst Multimodal Media Project',
  description:
    'An exploration of how hip-hop connects personal experiences, cultural identity, education, and social change. Created for EDUC 218 at UMass Amherst.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#101012] text-[#F4F0EB] antialiased">
        {children}
      </body>
    </html>
  );
}
