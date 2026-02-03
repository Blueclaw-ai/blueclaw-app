'use client';
import React from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import AuthGuard from '../../components/AuthGuard';

const recentEvents = [
  { id: '1', type: 'Wallet Login', address: '0xAbC123...9fF1', time: '2026-02-03 12:34:56' },
  { id: '2', type: 'Wallet Login', address: '0xDeF456...2aB3', time: '2026-02-03 11:20:10' }
];

export default function DashboardPage() {
  return (
    <AuthGuard>
      <div className="min-h-screen flex">
        <Sidebar />
        <div className="flex-1 p-6">
          <Topbar />
          <main className="container">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-semibold">Dashboard</h1>
              <div className="flex items-center gap-3">
                <button
                  className="px-3 py-1 rounded bg-primary-500 text-black text-sm"
                  onClick={() => alert('New Agent action not implemented')}
                >
                  New Agent
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="card">
                <div className="text-sm text-muted">Active Agents</div>
                <div className="text-2xl font-semibold mt-2">0</div>
              </div>

              <div className="card">
                <div className="text-sm text-muted">Active Sessions</div>
                <div className="text-2xl font-semibold mt-2">0</div>
              </div>

              <div className="card">
                <div className="text-sm text-muted">Channels</div>
                <div className="text-2xl font-semibold mt-2">0 / 0</div>
              </div>

              <div className="card">
                <div className="text-sm text-muted">Status</div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
                  <div className="font-medium">Online</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="card">
                <div className="flex items-center justify-between mb-3">
                  <div className="font-medium">Recent activity</div>
                  <div className="text-sm text-muted">Wallet Login events</div>
                </div>
                <div className="space-y-3">
                  {recentEvents.map((ev) => (
                    <div key={ev.id} className="flex items-center justify-between">
                      <div>
                        <div className="text-sm">{ev.type}</div>
                        <div className="text-xs text-muted">{ev.address}</div>
                      </div>
                      <div className="text-xs text-muted">{ev.time}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <div className="font-medium mb-3">Quick actions</div>
                <div className="flex flex-col gap-2">
                  <button className="px-4 py-2 rounded bg-primary-500 text-black text-sm" onClick={() => alert('New Agent action not implemented')}>Create new agent</button>
                  <button className="px-4 py-2 rounded bg-white/3 text-sm text-muted" onClick={() => alert('Other action not implemented')}>Import skill</button>
                </div>
              </div>
            </div>

          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
