import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AnimatedCursor } from '@/components/animated-cursor';

export const metadata: Metadata = {
  title: "Nitesh's Digital Canvas",
  description: "A creative portfolio for Nitesh, showcasing skills in web development, engineering, and innovation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-headline antialiased">
        <AnimatedCursor />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
