import './globals.css';
import type { ReactNode } from 'react';
import { WalletProvider } from '../components/WalletProvider';

export const metadata = {
  title: 'Blueclaw Dashboard',
  description: 'Control Blueclaw agents (developer UI)'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <WalletProvider>
          <div className="min-h-screen">{children}</div>
        </WalletProvider>
      </body>
    </html>
  );
}
