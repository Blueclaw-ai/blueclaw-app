import React from 'react';
import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-white/6 min-h-screen p-6 flex flex-col">
      <div className="mb-8">
        <div className="text-lg font-bold">Blueclaw</div>
        <div className="text-sm text-muted">Agent control center</div>
      </div>

      <nav className="flex flex-col gap-2 text-sm">
        <Link href="/dashboard" className="py-2 px-3 rounded bg-white/2">Dashboard</Link>
        <Link href="/agents" className="py-2 px-3 rounded hover:bg-white/2">Agents</Link>
        <Link href="/skills" className="py-2 px-3 rounded hover:bg-white/2">Skills</Link>
        <Link href="/channels" className="py-2 px-3 rounded hover:bg-white/2">Channels</Link>
        <Link href="/terminal" className="py-2 px-3 rounded hover:bg-white/2">Terminal</Link>
        <Link href="/settings" className="py-2 px-3 rounded hover:bg-white/2">Settings</Link>
      </nav>

      <div className="mt-auto text-xs text-muted pt-6">Base network • Privy auth (configured)</div>
    </aside>
  );
}
