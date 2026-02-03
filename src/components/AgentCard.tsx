'use client';
import React, { useState } from 'react';

export default function AgentCard({ agent }: { agent: { id: string; name: string; status: string } }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function runAction(action: 'start' | 'stop' | 'restart') {
    setMessage(null);
    setBusy(true);
    try {
      const res = await fetch(`/api/agents/${agent.id}/actions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action })
      });
      if (!res.ok) throw new Error(await res.text());
      const body = await res.json();
      setMessage(body?.message ?? 'OK');
    } catch (err: any) {
      setMessage(err?.message ?? 'Error');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card">
      <div className="flex items-start justify-between">
        <div>
          <div className="font-medium">{agent.name}</div>
          <div className="text-sm text-muted mt-1">ID: {agent.id}</div>
        </div>
        <div className="text-sm">
          <div className={`px-2 py-0.5 rounded text-xs ${agent.status === 'running' ? 'bg-green-600' : 'bg-yellow-700'}`}>
            {agent.status}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-4">
        <button className="px-3 py-1 rounded bg-green-600 text-sm" onClick={() => runAction('start')} disabled={busy}>Start</button>
        <button className="px-3 py-1 rounded bg-red-600 text-sm" onClick={() => runAction('stop')} disabled={busy}>Stop</button>
        <button className="px-3 py-1 rounded bg-blue-600 text-sm" onClick={() => runAction('restart')} disabled={busy}>Restart</button>
      </div>

      {message && <div className="mt-3 text-sm text-muted">{message}</div>}
    </div>
  );
}
