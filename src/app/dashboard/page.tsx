'use client';
import React from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import AuthGuard from '../../components/AuthGuard';

export default function DashboardPage() {
  return (
    <AuthGuard>
      <div className="min-h-screen flex">
        <Sidebar />
        <div className="flex-1 p-6">
          <Topbar />
          <main className="container">
            <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="card">Agents <div className="text-sm text-muted mt-2">Connect backend to show counts</div></div>
              <div className="card">Recent activity</div>
              <div className="card">System status</div>
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
