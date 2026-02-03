'use client';
import React from 'react';
import { useWallet } from './WalletProvider';

function short(addr?: string | null) {
  if (!addr) return '';
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

export default function Topbar() {
  const { address, chainId, connect, disconnect, isConnected } = useWallet();

  const isBase = chainId === 8453; // Base mainnet chain id

  return (
    <div className="flex items-center justify-between mb-6">
      <div></div>
      <div className="flex items-center gap-4">
        <div className="text-sm text-muted">Network:
          <span className={`ml-2 ${isBase ? 'text-green-400' : 'text-yellow-400'}`}>{isBase ? 'Base' : chainId ? `Wrong network (${chainId})` : 'Unknown'}</span>
        </div>

        {isConnected ? (
          <div className="flex items-center gap-3">
            <div className="text-sm text-muted">{short(address)}</div>
            <button className="py-1 px-3 text-sm rounded border border-white/6" onClick={disconnect}>Disconnect</button>
          </div>
        ) : (
          <button className="py-1 px-3 text-sm rounded border border-white/6" onClick={connect}>Connect wallet</button>
        )}
      </div>
    </div>
  );
}
