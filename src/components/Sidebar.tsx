'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname() ?? '';
  const nav = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/agents', label: 'Agents' },
    { href: '/skills', label: 'Skills' },
    { href: '/channels', label: 'Channels' },
    { href: '/terminal', label: 'Terminal' },
    { href: '/settings', label: 'Settings' }
  ];

  return (
    <aside className="w-64 border-r border-white/6 min-h-screen p-6 flex flex-col">
      <div className="mb-8">
        <div className="text-lg font-bold">Blueclaw</div>
        <div className="text-sm text-muted">Agent control center</div>
      </div>

      <nav className="flex flex-col gap-2 text-sm">
        {nav.map((n) => {
          const active = pathname === n.href || pathname.startsWith(n.href + '/');
          return (
            <Link
              key={n.href}
              href={n.href}
              className={`py-2 px-3 rounded ${active ? 'bg-white/3 font-medium' : 'hover:bg-white/2'}`}
            >
              {n.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto text-xs text-muted pt-6">Base network • Privy auth (configured)</div>
    </aside>
  );
}
