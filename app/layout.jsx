import { Cairo, Fraunces, Inter } from 'next/font/google';
import { LanguageProvider } from '@/components/providers/LanguageProvider';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  // Fraunces is a variable font with an optical-size axis. Without it the
  // browser would use the widest text cut and the hero name would not match
  // the original Google Fonts import.
  axes: ['opsz'],
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
});

export const metadata = {
  title: 'Ahmed Ramzy | Full-Stack Web Developer',
  description:
    'Ahmed Ramzy - Full-Stack Web Developer. React, TypeScript, Laravel, .NET. View projects and download my CV.',
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/favicon.svg` },
  openGraph: {
    title: 'Ahmed Ramzy | Full-Stack Web Developer',
    description:
      'Full-stack web developer building products with Next.js, React, TypeScript, Laravel and .NET.',
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'ar_EG',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

// Applies ?lang=ar before the first paint so the RTL layout never flashes.
const langScript = `try{if(new URLSearchParams(location.search).get('lang')==='ar'){document.documentElement.lang='ar';document.documentElement.dir='rtl';}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${fraunces.variable} ${cairo.variable}`}
    >
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
