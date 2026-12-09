import { BaseModel } from './base.model.js';
import { SUPABASE_CONFIG } from '../config/supabase.config.js';

export class AuthModel extends BaseModel {
  static async signUp(email, password, metadata) {
    return this.request('/auth/v1/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, data: metadata }),
    });
  }

  static async signIn(email, password) {
    const session = await this.request('/auth/v1/token?grant_type=password', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    this.saveSession(session);
    return session;
  }

  static async restoreSession() {
    const session = this.getSession();
    if (!session) return null;
    if (!session.expires_at || session.expires_at * 1000 > Date.now()) return session;
    if (!session.refresh_token) return this.clearSession();
    try {
      const refreshed = await this.request('/auth/v1/token?grant_type=refresh_token', {
        method: 'POST',
        body: JSON.stringify({ refresh_token: session.refresh_token }),
      });
      this.saveSession(refreshed);
      return refreshed;
    } catch {
      return this.clearSession();
    }
  }

  static async signOut() {
    const session = this.getSession();
    if (session?.access_token) {
      fetch(`${SUPABASE_CONFIG.url}/auth/v1/logout`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_CONFIG.publishableKey,
          Authorization: `Bearer ${session.access_token}`,
        },
      }).catch(() => {});
    }
    this.clearSession();
  }

  static saveSession(session) {
    localStorage.setItem(SUPABASE_CONFIG.sessionKey, JSON.stringify(session));
  }

  static clearSession() {
    localStorage.removeItem(SUPABASE_CONFIG.sessionKey);
    return null;
  }
}
