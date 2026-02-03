'use client';
import React from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import AuthGuard from '../../components/AuthGuard';

export default function TerminalPage() {
  return (
    <AuthGuard>
      <div className="min-h-screen flex">
        <Sidebar />
        <div className="flex-1 p-6">
          <Topbar />
          <main className="container">
            <h1 className="text-2xl font-semibold mb-4">Terminal</h1>
            <div className="card text-sm text-muted">Interactive terminal UI will be added when backend contracts are available.</div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
