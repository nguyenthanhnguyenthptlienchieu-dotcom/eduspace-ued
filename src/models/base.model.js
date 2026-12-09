import { SUPABASE_CONFIG } from '../config/supabase.config.js';

export class BaseModel {
  static async request(path, options = {}) {
    const session = this.getSession();
    const response = await fetch(`${SUPABASE_CONFIG.url}${path}`, {
      method: 'GET',
      ...options,
      headers: {
        apikey: SUPABASE_CONFIG.publishableKey,
        'Content-Type': 'application/json',
        ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}),
        ...(options.headers || {}),
      },
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(payload.msg || payload.message || payload.error_description || 'Không thể kết nối hệ thống.');
      error.status = response.status;
      throw error;
    }
    return payload;
  }

  static getSession() {
    try {
      return JSON.parse(localStorage.getItem(SUPABASE_CONFIG.sessionKey) || 'null');
    } catch {
      return null;
    }
  }
}
