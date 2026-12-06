import { BaseModel } from './base.model.js';

export class ProfileModel extends BaseModel {
  static fromAuthUser(user = {}) {
    const metadata = user.user_metadata || {};
    const email = user.email || '';
    const words = (metadata.full_name || email.split('@')[0] || 'Sinh viên UED')
      .replace(/[._-]+/g, ' ').split(' ').filter(Boolean);
    const name = metadata.full_name || words.map(word => word[0].toUpperCase() + word.slice(1)).join(' ');
    return {
      id: user.id || 'demo',
      name,
      initials: words.slice(-2).map(word => word[0]).join('').toUpperCase() || 'SV',
      email,
      program: metadata.program || 'Công nghệ thông tin',
      studentId: metadata.student_id || '24CNTT3',
    };
  }

  static async update(profile) {
    if (!profile.id || profile.id === 'demo') return profile;
    await this.request(`/rest/v1/profiles?id=eq.${encodeURIComponent(profile.id)}`, {
      method: 'PATCH',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify({
        full_name: profile.name,
        program: profile.program,
        student_id: profile.studentId,
        updated_at: new Date().toISOString(),
      }),
    });
    return profile;
  }
}
