'use client';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

type WalletContext = {
  address: string | null;
  chainId: number | null;
  isConnected: boolean;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
};

const WalletCtx = createContext<WalletContext | undefined>(undefined);

export function useWallet() {
  const ctx = useContext(WalletCtx);
  if (!ctx) throw new Error('useWallet must be used within WalletProvider');
  return ctx;
}

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [chainId, setChainId] = useState<number | null>(null);

  const setFromAccounts = useCallback(async (accounts: string[] | undefined) => {
    if (accounts && accounts.length > 0) {
      setAddress(accounts[0]);
    } else {
      setAddress(null);
    }
  }, []);

  const handleChainChanged = useCallback((raw: string | number) => {
    try {
      const num = typeof raw === 'string' && raw.startsWith('0x') ? parseInt(raw, 16) : Number(raw);
      setChainId(Number.isFinite(num) ? num : null);
    } catch (_e) {
      setChainId(null);
    }
  }, []);

  const connect = useCallback(async () => {
    if (typeof window === 'undefined') return;

    try {
      // Prefer Privy if exposed
      const anyWin: any = window;
      if (anyWin.privy && typeof anyWin.privy.connect === 'function') {
        await anyWin.privy.connect();
        const accounts = (await anyWin.privy.request({ method: 'eth_accounts' })) as string[];
        await setFromAccounts(accounts);
        const chain = (await anyWin.privy.request({ method: 'eth_chainId' })) as string;
        handleChainChanged(chain);
        return;
      }

      // Fallback to standard window.ethereum (MetaMask / injected wallets)
      if (anyWin.ethereum && typeof anyWin.ethereum.request === 'function') {
        const accounts = (await anyWin.ethereum.request({ method: 'eth_requestAccounts' })) as string[];
        await setFromAccounts(accounts);
        const chain = (await anyWin.ethereum.request({ method: 'eth_chainId' })) as string;
        handleChainChanged(chain);
        return;
      }

      // No wallet provider detected
      alert('No wallet provider detected. Privy should be configured in the browser.');
    } catch (err: any) {
      console.error('connect error', err);
      alert('Connection failed. Open console for details.');
    }
  }, [handleChainChanged, setFromAccounts]);

  const disconnect = useCallback(async () => {
    // We don't invent backend logout behavior — just clear local state
    setAddress(null);
    setChainId(null);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const anyWin: any = window;

    async function init() {
      try {
        if (anyWin.privy && typeof anyWin.privy.request === 'function') {
          const accounts = (await anyWin.privy.request({ method: 'eth_accounts' })) as string[];
          setFromAccounts(accounts);
          const chain = (await anyWin.privy.request({ method: 'eth_chainId' })) as string;
          handleChainChanged(chain);
        } else if (anyWin.ethereum && typeof anyWin.ethereum.request === 'function') {
          const accounts = (await anyWin.ethereum.request({ method: 'eth_accounts' })) as string[];
          setFromAccounts(accounts);
          const chain = (await anyWin.ethereum.request({ method: 'eth_chainId' })) as string;
          handleChainChanged(chain);
        }
      } catch (err) {
        // ignore
      }
    }

    init();

    function onAccountsChanged(accounts: string[]) {
      setFromAccounts(accounts);
    }

    function onChainChanged(chain: string) {
      handleChainChanged(chain);
    }

    if (anyWin.privy && anyWin.privy.on) {
      anyWin.privy.on('accountsChanged', onAccountsChanged);
      anyWin.privy.on('chainChanged', onChainChanged);
    }

    if (anyWin.ethereum && anyWin.ethereum.on) {
      anyWin.ethereum.on('accountsChanged', onAccountsChanged);
      anyWin.ethereum.on('chainChanged', onChainChanged);
    }

    return () => {
      if (anyWin.privy && anyWin.privy.removeListener) {
        anyWin.privy.removeListener('accountsChanged', onAccountsChanged);
        anyWin.privy.removeListener('chainChanged', onChainChanged);
      }
      if (anyWin.ethereum && anyWin.ethereum.removeListener) {
        anyWin.ethereum.removeListener('accountsChanged', onAccountsChanged);
        anyWin.ethereum.removeListener('chainChanged', onChainChanged);
      }
    };
  }, [handleChainChanged, setFromAccounts]);

  const value = {
    address,
    chainId,
    isConnected: !!address,
    connect,
    disconnect
  };

  return <WalletCtx.Provider value={value}>{children}</WalletCtx.Provider>;
}
