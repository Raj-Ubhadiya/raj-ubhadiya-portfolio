import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/ui/theme-provider';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Raj Ubhadiya | Frontend Developer & MERN Stack Developer',
  description:
    'I build scalable, performant, and user-friendly web applications using React.js, Next.js, TypeScript, and modern frontend technologies. 2.4+ years of experience.',
  keywords: [
    'Frontend Developer',
    'React.js Developer',
    'MERN Stack Developer',
    'Next.js Developer',
    'TypeScript',
    'Raj Ubhadiya',
    'Portfolio',
  ],
  authors: [{ name: 'Raj Ubhadiya' }],
  creator: 'Raj Ubhadiya',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Raj Ubhadiya | Frontend Developer & MERN Stack Developer',
    description:
      'I build scalable, performant, and user-friendly web applications using React.js, Next.js, TypeScript, and modern frontend technologies.',
    siteName: 'Raj Ubhadiya Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Raj Ubhadiya | Frontend Developer',
    description:
      'Building scalable, performant web applications with React.js, Next.js, and TypeScript.',
  },
  robots: {
    index: true,
    follow: true,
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
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}