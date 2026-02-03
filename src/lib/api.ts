/* Minimal Dockyard API client scaffold
 * - Uses NEXT_PUBLIC_DOCKYARD_URL
 * - Exports: health(), runAgent(), fetchLogs()
 *
 * Notes:
 * - These are UI-side helper functions (no server-side logic).
 * - They are intentionally minimal and return raw responses or throw on network/error.
 * - Do NOT call them from UI until your backend endpoints are available and contract-stable.
 */

type HealthResponse = {
  status: string;
  [key: string]: unknown;
};

type RunAgentResult = {
  message?: string;
  [key: string]: unknown;
};

type LogsResponse = {
  logs: string[];
  [key: string]: unknown;
};

const BASE = process.env.NEXT_PUBLIC_DOCKYARD_URL ?? '';

function ensureBase() {
  if (!BASE) throw new Error('NEXT_PUBLIC_DOCKYARD_URL is not set');
  return BASE.replace(/\/$/, '');
}

async function checkResponse(res: Response) {
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`API error ${res.status}: ${text}`);
  }
  return res;
}

export async function health(): Promise<HealthResponse> {
  const url = `${ensureBase()}/health`;
  const res = await fetch(url, { method: 'GET' });
  await checkResponse(res);
  return (await res.json()) as HealthResponse;
}

export async function runAgent(agentId: string, payload?: Record<string, unknown>): Promise<RunAgentResult> {
  const url = `${ensureBase()}/agents/${encodeURIComponent(agentId)}/run`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload ?? {})
  });
  await checkResponse(res);
  return (await res.json()) as RunAgentResult;
}

export async function fetchLogs(agentId?: string, options?: { limit?: number; tail?: boolean }): Promise<LogsResponse> {
  const base = ensureBase();
  const params = new URLSearchParams();
  if (agentId) params.set('agentId', agentId);
  if (options?.limit) params.set('limit', String(options.limit));
  if (options?.tail) params.set('tail', '1');

  const url = `${base}/logs${params.toString() ? `?${params.toString()}` : ''}`;
  const res = await fetch(url, { method: 'GET' });
  await checkResponse(res);
  return (await res.json()) as LogsResponse;
}
