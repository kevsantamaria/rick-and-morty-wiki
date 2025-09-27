import type { Metadata } from 'next';
import { nunitoSans } from '@/app/fonts';
import './globals.css';
import NavBar from '@/components/NavBar';

export const metadata: Metadata = {
  title: 'Rick & Morty Wiki',
  description: 'Rick and Mory Wiki',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${nunitoSans.className}`}>
        <header className='border-b-4 border-gray-300 rounded-2xl'>
          <NavBar />
        </header>
        <main className='max-w-7xl mx-auto p-4'>
          {children}
        </main>
      </body>
    </html>
  );
}
