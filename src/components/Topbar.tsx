'use client';
import React from 'react';

export default function Topbar() {
  // Minimal placeholder for Privy wallet auth UI (Privy is assumed configured externally)
  const connect = async () => {
    try {
      // The real Privy flow is configured elsewhere. We only show UI and attempt a ping.
      const res = await fetch('/api/auth/status');
      if (!res.ok) throw new Error('Not connected');
      const data = await res.json();
      alert(`Connected: ${data?.message ?? 'OK'}`);
    } catch (err) {
      alert('Wallet not connected (backend action required)');
    }
  };

  return (
    <div className="flex items-center justify-between mb-6">
      <div></div>
      <div className="flex items-center gap-4">
        <div className="text-sm text-muted">Network: <span className="text-white ml-1">Base</span></div>
        <button
          className="py-1 px-3 text-sm rounded border border-white/6"
          onClick={connect}
        >
          Connect wallet
        </button>
      </div>
    </div>
  );
}
