'use client';
import React from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import AuthGuard from '../../components/AuthGuard';

const AVAILABLE = [
  { id: 'stdout', name: 'stdout', description: 'Console output for agents', status: 'disconnected' },
  { id: 'webhook', name: 'webhook', description: 'HTTP webhooks to external services', status: 'disconnected' }
];

export default function ChannelsPage() {
  return (
    <AuthGuard>
      <div className="min-h-screen flex">
        <Sidebar />
        <div className="flex-1 p-6">
          <Topbar />
          <main className="container">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-semibold">Channels</h1>
              <div className="text-sm text-muted">Manage integrations and outputs</div>
            </div>

            <section className="mb-6">
              <div className="font-medium mb-3">Available channels</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {AVAILABLE.map((c) => (
                  <div key={c.id} className="card flex items-start justify-between">
                    <div>
                      <div className="font-medium">{c.name}</div>
                      <div className="text-sm text-muted mt-1">{c.description}</div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="text-xs px-2 py-1 rounded bg-red-600">{c.status}</div>
                      <button className="text-sm px-3 py-1 rounded border border-white/6" onClick={() => alert('Configure channel: not implemented')}>Configure</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="font-medium mb-3">Configured channels</div>
              <div className="card">
                <div className="text-muted">No channels configured yet.</div>
                <div className="mt-3">
                  <button className="px-3 py-1 rounded bg-primary-500 text-black" onClick={() => alert('Add channel: not implemented')}>Add channel</button>
                </div>
              </div>
            </section>

          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
