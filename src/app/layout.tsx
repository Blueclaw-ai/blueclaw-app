import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Blueclaw Dashboard',
  description: 'Control Blueclaw agents (developer UI)'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <div className="min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
