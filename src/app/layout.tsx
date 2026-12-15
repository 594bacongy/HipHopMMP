import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Cultural Hip Hop | Hip Hop Nation and Literacy',
  description:
    'For our multimodal media project, we wanted to make a digital website using videos, interviews, music analysis, and photos to demonstrate how Hip-hop is not simply entertainment.',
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
