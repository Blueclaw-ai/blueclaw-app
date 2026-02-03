'use client';
import React from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import AuthGuard from '../../components/AuthGuard';

export default function SettingsPage() {
  return (
    <AuthGuard>
      <div className="min-h-screen flex">
        <Sidebar />
        <div className="flex-1 p-6">
          <Topbar />
          <main className="container">
            <h1 className="text-2xl font-semibold mb-4">Settings</h1>
            <div className="card text-sm text-muted">Settings UI (auth, network, storage) to be added.</div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
