/**
 * ROOT LAYOUT
 * Global layout with theme provider, header, and footer
 * ES6+ TypeScript
 */

import React from 'react';
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { ThemeProvider } from 'next-themes';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { DeferredCursorEffect } from '@/components/DeferredCursorEffect';
import { SITE_METADATA } from '@/content/site-config';
import './globals.css';

export const metadata: Metadata = {
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  authors: [{ name: SITE_METADATA.author }],
  creator: SITE_METADATA.author,
  keywords: [
    'React',
    'Next.js',
    'Angular',
    'TypeScript',
    'Redux',
    'AG Grid',
    'AI Frontend Engineer',
    'Agentic UI',
    'Agentic AI',
    'RAG Pipelines',
    'React Flow',
    'AI Software Engineer',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://salmankhan.dev',
    siteName: SITE_METADATA.title,
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
};

interface RootLayoutProps {
  readonly children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps): JSX.Element {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)" />
      </head>
      <body className="flex min-h-screen flex-col">
        <Script id="reset-scroll-on-refresh" strategy="beforeInteractive">
          {`
            const navigationEntry = performance.getEntriesByType('navigation')[0];
            if (navigationEntry?.type === 'reload') {
              history.scrollRestoration = 'manual';
              window.addEventListener('pageshow', () => window.scrollTo(0, 0), { once: true });
            }
          `}
        </Script>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem enableColorScheme>
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
          <DeferredCursorEffect />
        </ThemeProvider>
      </body>
    </html>
  );
}
