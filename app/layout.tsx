import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Ghostwriter with Teeth',
  description: 'An AI that tells you where your writing sucks, before investors or clients do.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        {/* Header */}
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Ghostwriter with Teeth
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  An AI that tells you where your writing sucks, before investors or clients do.
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Main content */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <p className="text-sm text-gray-500 text-center">
              Ghostwriter with Teeth &copy; {new Date().getFullYear()}.
              Helping you write better by being brutally honest.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
