'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import AgentCard from './AgentCard';
import Skeleton from './Skeleton';

type Agent = {
  id: string;
  name: string;
  status: string;
  lastSeen?: string;
};

export default function AgentList() {
  const [agents, setAgents] = useState<Agent[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch('/api/agents')
      .then(async (r) => {
        if (!r.ok) throw new Error(await r.text());
        return r.json();
      })
      .then((data) => setAgents(data?.agents ?? []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card">
          <Skeleton className="h-6 w-1/2 mb-3" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-full" />
        </div>
        <div className="card">
          <Skeleton className="h-6 w-1/2 mb-3" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-full" />
        </div>
        <div className="card">
          <Skeleton className="h-6 w-1/2 mb-3" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-full" />
        </div>
      </div>
    );

  if (error)
    return (
      <div className="card">
        <div className="text-red-400">Unable to load agents: {error}</div>
        <div className="text-sm mt-2">Ensure backend API is available at <code>/api/agents</code>.</div>
      </div>
    );

  if (!agents || agents.length === 0)
    return (
      <div className="card">
        <div className="text-muted">No agents found.</div>
        <div className="mt-2 text-sm">Create an agent to get started.</div>
        <div className="mt-3">
          <Link href="/agents" className="px-3 py-1 rounded bg-primary-500 text-black text-sm">New Agent</Link>
        </div>
      </div>
    );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {agents.map((a) => (
        <AgentCard key={a.id} agent={a} />
      ))}
    </div>
  );
}
