'use client';
import React from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import AuthGuard from '../../components/AuthGuard';

const SKILLS = [
  { id: 'core', name: 'core', description: 'Essential runtime utilities and helpers', version: '0.1.0' },
  { id: 'watcher', name: 'watcher', description: 'Monitors agent activity and emits events', version: '0.2.3' },
  { id: 'publisher', name: 'publisher', description: 'Publishes messages to channels and external systems', version: '0.0.9' },
  { id: 'echo', name: 'echo', description: 'Simple echo skill for testing and debugging', version: '0.1.1' }
];

export default function SkillsPage() {
  return (
    <AuthGuard>
      <div className="min-h-screen flex">
        <Sidebar />
        <div className="flex-1 p-6">
          <Topbar />
          <main className="container">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-semibold">Skills</h1>
              <div className="text-sm text-muted">Registry (static)</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SKILLS.map((s) => (
                <div key={s.id} className="card flex flex-col gap-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-medium">{s.name}</div>
                      <div className="text-sm text-muted mt-1">{s.description}</div>
                    </div>
                    <div className="text-xs bg-white/6 px-2 py-1 rounded">v{s.version}</div>
                  </div>

                  <div className="text-xs text-muted">Maps to blueclaw-skills:{s.id} (placeholder)</div>
                </div>
              ))}
            </div>

          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
