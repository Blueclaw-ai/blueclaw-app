'use client';
import React, { useEffect, useRef, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';
import AuthGuard from '../../components/AuthGuard';

const PLACEHOLDER_LOGS = [
  '[12:00:01] Agent agent-1 started',
  '[12:00:03] Skill watcher attached',
  '[12:01:12] Channel stdout: message emitted',
  '[12:05:45] Agent agent-2 failed to start: missing skill publisher',
  '[12:07:01] Agent agent-1 session ended'
];

export default function TerminalPage() {
  const [logs, setLogs] = useState<string[]>(PLACEHOLDER_LOGS);
  const [connected, setConnected] = useState(false);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // auto-scroll to bottom when logs change
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  function sendCommand() {
    if (!input.trim()) return;
    // Append command as a local log line (UI-only)
    setLogs((l) => [...l, `[${new Date().toLocaleTimeString()}] > ${input.trim()}`]);
    setInput('');
  }

  function clearLogs() {
    setLogs([]);
  }

  return (
    <AuthGuard>
      <div className="min-h-screen flex">
        <Sidebar />
        <div className="flex-1 p-6">
          <Topbar />
          <main className="container">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-semibold">Terminal</h1>

              <div className="flex items-center gap-3">
                <div className="text-sm text-muted">Status:</div>
                <div className={`text-sm px-2 py-1 rounded ${connected ? 'bg-green-600' : 'bg-yellow-700'}`}>{connected ? 'Connected' : 'Idle'}</div>
                <button className="px-3 py-1 rounded border border-white/6 text-sm" onClick={() => setConnected((c) => !c)}>{connected ? 'Disconnect' : 'Connect'}</button>
                <button className="px-3 py-1 rounded bg-white/3 text-sm text-muted" onClick={clearLogs}>Clear</button>
              </div>
            </div>

            <div className="card">
              <div className="bg-black/60 rounded p-3 min-h-[240px] max-h-[420px] overflow-auto font-mono text-sm leading-5">
                {logs.length === 0 ? (
                  <div className="text-muted">No logs yet. Perform actions or connect to stream.</div>
                ) : (
                  logs.map((l, i) => (
                    <div key={i} className="text-sm text-white/90">{l}</div>
                  ))
                )}
                <div ref={endRef} />
              </div>

              <div className="mt-3 flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendCommand()}
                  placeholder="Type command and press Enter (UI-only)"
                  className="flex-1 rounded p-2 bg-transparent border border-white/6 font-mono text-sm"
                />
                <button className="px-3 py-2 rounded bg-primary-500 text-black text-sm" onClick={sendCommand}>Send</button>
              </div>

            </div>

          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
