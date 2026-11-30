export type Evidence = {
  id: number;
  title: string;
  publisher?: string | null;
  published_at?: string | null;
  url: string;
  excerpt: string;
  relation: string;
};

export type Claim = {
  id: number;
  text: string;
  category: string;
  status: string;
  status_label: string;
  evidence_summary: string;
  explanation: string;
  confidence: number;
  evidence: Evidence[];
};

export type Report = {
  id: number;
  article: {
    id: number;
    title: string;
    source_name?: string | null;
    url?: string | null;
    category: string;
    is_demo: boolean;
  };
  summary: string;
  warnings: { label: string; explanation: string }[];
  mode: string;
  created_at: string;
  claims: Claim[];
};

export type Stats = {
  articles_analyzed: number;
  claims_extracted: number;
  supported: number;
  contradicted: number;
  partially_supported: number;
  insufficient_evidence: number;
  opinion: number;
  distribution: { status: string; label: string; count: number }[];
  recent: Report[];
};

const API_BASE = import.meta.env.VITE_API_BASE ?? "";
let guestSessionPromise: Promise<{ token: string; user: { id: number; name: string; email: string } }> | null = null;

export async function getGuestSession(): Promise<{ token: string; user: { id: number; name: string; email: string } }> {
  const existingToken = localStorage.getItem("verityai_token");
  if (existingToken) {
    try {
      const response = await fetch(`${API_BASE}/api/auth/me`, { headers: { Authorization: `Bearer ${existingToken}` } });
      if (response.ok) return { token: existingToken, user: await response.json() };
    } catch {
      localStorage.removeItem("verityai_token");
    }
    localStorage.removeItem("verityai_token");
  }
  if (!guestSessionPromise) {
    guestSessionPromise = fetch(`${API_BASE}/api/auth/guest`, { method: "POST" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not start a private demo workspace.");
        const session = await response.json();
        localStorage.setItem("verityai_token", session.token);
        return session;
      })
      .finally(() => { guestSessionPromise = null; });
  }
  return guestSessionPromise;
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  let token = localStorage.getItem("verityai_token");
  if (!token && !path.startsWith("/auth/")) {
    token = (await getGuestSession()).token;
  }
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const response = await fetch(`${API_BASE}/api${path}`, { ...init, headers });
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.detail ?? `Request failed (${response.status})`);
  }
  return response.json() as Promise<T>;
}

export const statusLabel: Record<string, string> = {
  supported: "Supported",
  contradicted: "Contradicted",
  partially_supported: "Partially supported",
  insufficient_evidence: "Needs more evidence",
  opinion: "Opinion",
};

export const statusClass: Record<string, string> = {
  supported: "status-supported",
  contradicted: "status-contradicted",
  partially_supported: "status-partial",
  insufficient_evidence: "status-insufficient",
  opinion: "status-opinion",
};

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(date));
}
