import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Cultural Hip Hop | EDUC 218 Multimodal Media Project · UMass Amherst',
  description:
    'Multimodal Media Project for EDUC 218 (Dr. Kofi-Charu Nat Turner, Fall 2026) at UMass Amherst College of Education examining how hip-hop connects lived experience, critical literacy, visual culture, and education.',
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
