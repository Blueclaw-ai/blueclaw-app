'use client';
import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import AgentList from '../../components/AgentList';
import AuthGuard from '../../components/AuthGuard';
import NewAgentModal from '../../components/NewAgentModal';

export default function AgentsPage() {
  const [open, setOpen] = useState(false);

  return (
    <AuthGuard>
      <div className="min-h-screen flex">
        <Sidebar />
        <div className="flex-1 p-6">
          <Topbar />
          <main className="container">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-semibold">Agents</h1>
              <div>
                <button className="px-3 py-1 rounded bg-primary-500 text-black text-sm" onClick={() => setOpen(true)}>New Agent</button>
              </div>
            </div>

            <div className="space-y-4">
              {/* AgentList will show an empty state if there are no agents */}
              <AgentList />
            </div>

            <NewAgentModal open={open} onClose={() => setOpen(false)} />
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
