import Script from 'next/script';
import { Inter } from 'next/font/google';
import { Metadata } from 'next';

import './globals.css';
import Header from '@/components/layout/header';
import { Providers } from '@/lib/providers';
import Footer from '@/components/layout/footer';

const inter = Inter({ subsets: ['latin'] });

const title = 'Om Ahir | Cloud & AI Engineer in Pune, India';
const description =
  'Cloud & AI Engineer and Software Engineer III at Allvue Systems with 4.5+ years of experience in AWS, Amazon Bedrock, SageMaker, RAG, Terraform, Python and Node.js.';
const url = 'https://omahir.com';

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  keywords: [
    'Cloud Engineer',
    'AI Engineer',
    'AWS',
    'Amazon Bedrock',
    'SageMaker',
    'RAG',
    'Terraform',
    'Serverless',
    'DevOps',
    'Python',
  ],
  creator: 'Om Ahir',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
  openGraph: {
    type: 'website',
    url,
    title,
    description,
    siteName: title,
    images: [
      {
        url: '/images/logos/om-pic.jpg',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title,
    description,
    creator: '@om_ahirr',
    images: '/images/logos/om-pic.jpg',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

const googleAnalyticsId = process.env.GOOGLE_ANALYTICS_ID;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
      {googleAnalyticsId ? (
        <head>
          <Script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
          ></Script>
          <Script id="google-anayltics-script">
            {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          
            gtag('config', '${googleAnalyticsId}');
          `}
          </Script>
        </head>
      ) : null}
      <body className={`${inter.className} bg-gray text-gray-600 antialiased`}>
        <Providers>
          <Header />
          <main className="flex min-h-screen w-full flex-col">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
