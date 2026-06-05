import { GlobalSummary, Creator, CreatorAnalytics, DailyMetric, Platform } from '../types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

const getHeaders = () => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

export const api = {
  async login(email: string, password: string): Promise<{ access_token: string }> {
    const formData = new URLSearchParams();
    formData.append('username', email);
    formData.append('password', password);

    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      body: formData,
    });
    if (!res.ok) throw new Error('Invalid credentials');
    const data = await res.json();
    localStorage.setItem('token', data.access_token);
    return data;
  },

  logout() {
    localStorage.removeItem('token');
    window.location.href = '/login';
  },

  async getSummary(platform?: Platform): Promise<GlobalSummary> {
    const url = new URL(`${API_BASE_URL}/analytics/summary`);
    if (platform) url.searchParams.append('platform', platform);
    const res = await fetch(url.toString(), { headers: getHeaders() });
    if (res.status === 401) this.logout();
    if (!res.ok) throw new Error('Failed to fetch summary');
    return res.json();
  },

  async getCreators(): Promise<Creator[]> {
    const res = await fetch(`${API_BASE_URL}/admin/creators`, { headers: getHeaders() });
    if (res.status === 401) this.logout();
    if (!res.ok) throw new Error('Failed to fetch creators');
    return res.json();
  },

  async getCreatorAnalytics(id: number, platform?: Platform): Promise<CreatorAnalytics> {
    const url = new URL(`${API_BASE_URL}/analytics/creator/${id}`);
    if (platform) url.searchParams.append('platform', platform);
    const res = await fetch(url.toString(), { headers: getHeaders() });
    if (res.status === 401) this.logout();
    if (!res.ok) throw new Error('Failed to fetch creator analytics');
    return res.json();
  },

  async getGlobalAnalytics(platform?: Platform): Promise<CreatorAnalytics> {
    const url = new URL(`${API_BASE_URL}/analytics/creators/all`);
    if (platform) url.searchParams.append('platform', platform);
    const res = await fetch(url.toString(), { headers: getHeaders() });
    if (res.status === 401) this.logout();
    if (!res.ok) throw new Error('Failed to fetch global analytics');
    return res.json();
  },

  async getCreatorDaily(id: number, days: number = 7, platform?: Platform): Promise<DailyMetric[]> {
    const url = new URL(`${API_BASE_URL}/analytics/creator/${id}/daily`);
    url.searchParams.append('days', days.toString());
    if (platform) url.searchParams.append('platform', platform);
    const res = await fetch(url.toString(), { headers: getHeaders() });
    if (res.status === 401) this.logout();
    if (!res.ok) throw new Error('Failed to fetch daily metrics');
    return res.json();
  },

  async getGlobalDaily(days: number = 7, platform?: Platform): Promise<DailyMetric[]> {
    const url = new URL(`${API_BASE_URL}/analytics/creators/all/daily`);
    url.searchParams.append('days', days.toString());
    if (platform) url.searchParams.append('platform', platform);
    const res = await fetch(url.toString(), { headers: getHeaders() });
    if (res.status === 401) this.logout();
    if (!res.ok) throw new Error('Failed to fetch global daily metrics');
    return res.json();
  },

  async createCreator(name: string): Promise<Creator> {
    const res = await fetch(`${API_BASE_URL}/admin/creators`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ name }),
    });
    if (res.status === 401) this.logout();
    if (!res.ok) throw new Error('Failed to create creator');
    return res.json();
    },

    async resolvePlatformId(platform: Platform, url: string): Promise<{ platform_account_id: string }> {
      const res = await fetch(`${API_BASE_URL}/admin/resolve-platform-id`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ platform: platform.toUpperCase(), url }),
      });
      if (res.status === 401) this.logout();
      if (!res.ok) throw new Error('Failed to resolve platform ID');
      return res.json();
    },
  async linkAccount(creatorId: number, data: { platform: Platform, platform_account_id: string, access_token: string }): Promise<any> {
    const res = await fetch(`${API_BASE_URL}/admin/creators/${creatorId}/accounts`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        ...data,
        platform: data.platform.toUpperCase()
      }),
    });
    if (res.status === 401) this.logout();
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.detail || 'Failed to link account');
    }
    return res.json();
  }
};
