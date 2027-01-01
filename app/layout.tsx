import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { siteData } from '@/content/site';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { MotionProvider } from '@/components/MotionProvider';
import './globals.css';

// Fonts are bundled rather than loaded with next/font/google: Google sometimes
// returns font URLs without a file extension, which crashes the Next.js build.
const sora = localFont({
  src: './fonts/sora-latin.woff2',
  weight: '600 700',
  variable: '--font-sora',
  display: 'swap',
});

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '400 600',
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteData.seo.siteUrl),
  title: {
    default: siteData.seo.title,
    template: `%s | ${siteData.brandName}`,
  },
  description: siteData.seo.description,
  openGraph: {
    type: 'website',
    siteName: siteData.brandName,
    title: siteData.seo.title,
    description: siteData.seo.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteData.seo.title,
    description: siteData.seo.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-bg text-text">
        <a href="#main-content" className="skip-link mono-label">
          Skip to main content
        </a>
        <MotionProvider>
          <Nav />
          <main id="main-content" className="relative z-10 flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
