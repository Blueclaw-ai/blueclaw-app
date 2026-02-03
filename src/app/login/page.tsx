'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { useWallet } from '../../components/WalletProvider';

export default function LoginPage() {
  const { connect, isConnected, chainId } = useWallet();
  const router = useRouter();

  React.useEffect(() => {
    if (isConnected) router.push('/dashboard');
  }, [isConnected, router]);

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md card">
        <h1 className="text-xl font-semibold mb-4">Sign in with wallet</h1>
        <div className="text-sm text-muted mb-4">Use Privy (configured) or another injected wallet. This interface performs no backend calls.</div>
        <div className="flex flex-col gap-3">
          <button className="px-4 py-2 rounded bg-primary-500 text-black" onClick={connect}>Connect Wallet</button>
          <div className="text-sm text-muted">Detected network: {chainId ?? 'unknown'} — required: 8453 (Base)</div>
          <div className="text-xs text-muted mt-2">If your wallet does not appear, ensure Privy is configured in your environment.</div>
        </div>
      </div>
    </div>
  );
}
