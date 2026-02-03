import React from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import AgentList from '../../components/AgentList';

export default function AgentsPage() {
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 p-6">
        <Topbar />
        <main className="container">
          <h1 className="text-2xl font-semibold mb-4">Agents</h1>
          <div className="space-y-4">
            <AgentList />
          </div>
        </main>
      </div>
    </div>
  );
}
