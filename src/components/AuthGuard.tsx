'use client';
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWallet } from './WalletProvider';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isConnected } = useWallet();

  useEffect(() => {
    if (!isConnected) {
      // client-side redirect for unauthenticated users
      router.push('/login');
    }
  }, [isConnected, router]);

  if (!isConnected) return null; // render nothing while redirecting

  return <>{children}</>;
}
