import { initialData } from '../data/initialData';

const API_BASE = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5000/api' : '/api');

function getAuthHeaders(includeJson = true): Record<string, string> {
  const headers: Record<string, string> = {};
  if (includeJson) headers['Content-Type'] = 'application/json';
  try {
    const token = localStorage.getItem('shed_admin_token');
    if (token) headers['Authorization'] = `Bearer ${token}`;
  } catch {
    // ignore storage errors
  }
  return headers;
}

async function fetchWithFallback<T>(endpoint: string, fallbackData: T): Promise<T> {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return json.data || fallbackData;
  } catch (err) {
    return fallbackData;
  }
}

async function parseJsonResponse(res: Response) {
  let body: any = null;
  try {
    body = await res.json();
  } catch {
    body = null;
  }
  if (!res.ok) {
    return {
      success: false,
      status: res.status,
      message: body?.message || body?.error || `Request failed (HTTP ${res.status})`,
      data: body?.data
    };
  }
  return body || { success: true };
}

export const ApiService = {
  async getHealth() {
    try {
      const res = await fetch(`${API_BASE}/health`);
      if (!res.ok) return { online: false, status: 'offline' };
      const json = await res.json();
      return { online: true, ...json };
    } catch {
      return { online: false, status: 'offline' };
    }
  },

  async verifyAdminSession() {
    try {
      const res = await fetch(`${API_BASE}/admin/verify`, { headers: getAuthHeaders(false) });
      return await parseJsonResponse(res);
    } catch {
      return { success: false, status: 0, message: 'Unable to reach backend server.' };
    }
  },

  async getStats() {
    return fetchWithFallback('/stats', initialData.stats);
  },

  async updateStats(newStats: typeof initialData.stats) {
    try {
      const res = await fetch(`${API_BASE}/stats`, {
        method: 'PUT',
        headers: getAuthHeaders(true),
        body: JSON.stringify(newStats)
      });
      return await parseJsonResponse(res);
    } catch {
      return { success: false, message: 'Unable to reach backend server.' };
    }
  },

  async getUnits() {
    return fetchWithFallback('/units', initialData.universityUnits);
  },

  async getUnitById(id: string) {
    const units = await this.getUnits();
    return units.find((u: any) => u.id === id || u.code.toLowerCase() === id.toLowerCase()) || null;
  },

  async getInitiatives() {
    return fetchWithFallback('/initiatives', initialData.initiatives);
  },

  async getPatrons() {
    return fetchWithFallback('/patrons', initialData.patrons);
  },

  async addPatron(patronData: any, file?: File | null) {
    try {
      if (file) {
        const fd = new FormData();
        fd.append('image', file);
        Object.entries(patronData).forEach(([k, v]) => {
          if (k !== 'image' && v !== undefined && v !== null) fd.append(k, String(v));
        });
        const res = await fetch(`${API_BASE}/patrons`, {
          method: 'POST',
          headers: getAuthHeaders(false),
          body: fd
        });
        return await parseJsonResponse(res);
      }
      const res = await fetch(`${API_BASE}/patrons`, {
        method: 'POST',
        headers: getAuthHeaders(true),
        body: JSON.stringify(patronData)
      });
      return await parseJsonResponse(res);
    } catch {
      return { success: false, message: 'Unable to reach backend server.' };
    }
  },

  async updatePatron(id: string, patronData: any, file?: File | null) {
    try {
      if (file) {
        const fd = new FormData();
        fd.append('image', file);
        Object.entries(patronData).forEach(([k, v]) => {
          if (k !== 'image' && v !== undefined && v !== null) fd.append(k, String(v));
        });
        const res = await fetch(`${API_BASE}/patrons/${id}`, {
          method: 'PUT',
          headers: getAuthHeaders(false),
          body: fd
        });
        return await parseJsonResponse(res);
      }
      const res = await fetch(`${API_BASE}/patrons/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(true),
        body: JSON.stringify(patronData)
      });
      return await parseJsonResponse(res);
    } catch {
      return { success: false, message: 'Unable to reach backend server.' };
    }
  },

  async deletePatron(id: string) {
    try {
      const res = await fetch(`${API_BASE}/patrons/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(false)
      });
      return await parseJsonResponse(res);
    } catch {
      return { success: false, message: 'Unable to reach backend server.' };
    }
  },

  async updateEvent(id: string, eventData: any) {
    try {
      const res = await fetch(`${API_BASE}/events/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(true),
        body: JSON.stringify(eventData)
      });
      return await parseJsonResponse(res);
    } catch {
      return { success: false, message: 'Unable to reach backend server.' };
    }
  },

  async updateGalleryItem(id: string, itemData: any) {
    try {
      const res = await fetch(`${API_BASE}/gallery/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(true),
        body: JSON.stringify(itemData)
      });
      return await parseJsonResponse(res);
    } catch {
      return { success: false, message: 'Unable to reach backend server.' };
    }
  },

  async getEvents() {
    return fetchWithFallback('/events', initialData.events);
  },

  async addEvent(eventData: any) {
    try {
      const res = await fetch(`${API_BASE}/events`, {
        method: 'POST',
        headers: getAuthHeaders(true),
        body: JSON.stringify(eventData)
      });
      return await parseJsonResponse(res);
    } catch {
      return { success: false, message: 'Unable to reach backend server.' };
    }
  },

  async deleteEvent(id: string) {
    try {
      const res = await fetch(`${API_BASE}/events/${id}`, { method: 'DELETE', headers: getAuthHeaders(false) });
      return await parseJsonResponse(res);
    } catch {
      return { success: false, message: 'Unable to reach backend server.' };
    }
  },

  async getGallery(): Promise<any[]> {
    return fetchWithFallback<any[]>('/gallery', initialData.gallery);
  },

  async addGalleryItem(item: any, file?: File | null) {
    try {
      if (file) {
        const formData = new FormData();
        formData.append('image', file);
        formData.append('title', item.title || '');
        formData.append('unit', item.unit || 'general');
        formData.append('category', item.category || 'Campus Life');
        formData.append('eventTag', item.eventTag || 'Unit Gathering');
        formData.append('caption', item.caption || '');
        formData.append('isHero', item.isHero ? 'true' : 'false');
        if (item.url) formData.append('url', item.url);

        const res = await fetch(`${API_BASE}/gallery`, {
          method: 'POST',
          headers: getAuthHeaders(false),
          body: formData
        });
        return await parseJsonResponse(res);
      }

      const res = await fetch(`${API_BASE}/gallery`, {
        method: 'POST',
        headers: getAuthHeaders(true),
        body: JSON.stringify(item)
      });
      return await parseJsonResponse(res);
    } catch {
      return { success: false, message: 'Unable to reach backend server.' };
    }
  },

  async uploadImage(file: File) {
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await fetch(`${API_BASE}/upload`, {
        method: 'POST',
        headers: getAuthHeaders(false),
        body: formData
      });
      return await parseJsonResponse(res);
    } catch {
      return { success: false, message: 'Upload failed — unable to reach server.' };
    }
  },

  async deleteGalleryItem(id: string) {
    try {
      const res = await fetch(`${API_BASE}/gallery/${id}`, { method: 'DELETE', headers: getAuthHeaders(false) });
      return await parseJsonResponse(res);
    } catch {
      return { success: false, message: 'Unable to reach backend server.' };
    }
  },

  async submitContact(data: any) {
    try {
      const res = await fetch(`${API_BASE}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return await res.json();
    } catch (e) {
      const sub = { id: Date.now().toString(), ...data, createdAt: new Date().toISOString() };
      (initialData as any).contactSubmissions.unshift(sub);
      return { success: true, message: 'Submitted successfully', data: sub };
    }
  },

  async getContactSubmissions() {
    try {
      const res = await fetch(`${API_BASE}/contact`, { headers: getAuthHeaders(false) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      return json.data || [];
    } catch {
      return [];
    }
  },

  async updateContactStatus(id: string, status: string) {
    try {
      const res = await fetch(`${API_BASE}/contact/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(true),
        body: JSON.stringify({ status })
      });
      return await res.json();
    } catch {
      return { success: false };
    }
  },

  async deleteContactSubmission(id: string) {
    try {
      const res = await fetch(`${API_BASE}/contact/${id}`, { method: 'DELETE', headers: getAuthHeaders(false) });
      return await res.json();
    } catch {
      return { success: false };
    }
  },

  async setHeroImage(id: string) {
    try {
      const res = await fetch(`${API_BASE}/gallery/${id}/hero`, { method: 'PUT', headers: getAuthHeaders(false) });
      return await res.json();
    } catch {
      return { success: false };
    }
  },

  async setHeroByUrl(url: string, title?: string) {
    try {
      const res = await fetch(`${API_BASE}/gallery/set-hero`, {
        method: 'PUT',
        headers: getAuthHeaders(true),
        body: JSON.stringify({ url, title })
      });
      return await res.json();
    } catch {
      return { success: false };
    }
  },

  async getTicker() {
    return fetchWithFallback('/ticker', {
      enabled: true,
      category: 'CUET 2026 ALERT',
      text: 'CUET UG/PG 2026 Free Online Entrance Preparation Batch Registrations Now Open across all 7 University Units!',
      link: '/centre'
    });
  },

  async updateTicker(tickerData: any) {
    try {
      const res = await fetch(`${API_BASE}/ticker`, {
        method: 'PUT',
        headers: getAuthHeaders(true),
        body: JSON.stringify(tickerData)
      });
      return await parseJsonResponse(res);
    } catch {
      return { success: false, message: 'Unable to reach backend server.' };
    }
  },

  async getNgoSettings() {
    return fetchWithFallback('/settings', {
      helplinePhone: '+91 77372-80758',
      helplineEmail: 'theshedforum@gmail.com',
      whatsappGroupUrl: 'https://chat.whatsapp.com/TheShEDForum',
      delhiOffice: 'Batla House, Jamia Nagar, Okhla, New Delhi 110025',
      biharOffice: 'Kishanganj City Center, Line Mohalla, Kishanganj 855107',
      registrationNo: 'S-712/NGO/2018 (Registered Educational Society)'
    });
  },

  async updateNgoSettings(settingsData: any) {
    try {
      const res = await fetch(`${API_BASE}/settings`, {
        method: 'PUT',
        headers: getAuthHeaders(true),
        body: JSON.stringify(settingsData)
      });
      return await parseJsonResponse(res);
    } catch {
      return { success: false, message: 'Unable to reach backend server.' };
    }
  },

  async adminLogin(password: string) {
    try {
      const res = await fetch(`${API_BASE}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      return await res.json();
    } catch {
      return { success: false, message: 'Unable to reach authentication server.' };
    }
  }
};
