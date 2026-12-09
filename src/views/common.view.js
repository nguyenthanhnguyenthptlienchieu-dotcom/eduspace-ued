export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

export const escapeHtml = value => String(value).replace(/[&<>'"]/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', "'":'&#039;', '"':'&quot;'
}[char]));

export class CommonView {
  #toastTimer;

  showToast(message) {
    $('#toastText').textContent = message;
    $('#toast').classList.add('show');
    clearTimeout(this.#toastTimer);
    this.#toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 2800);
  }

  setLoggedIn(value) {
    $('#authView').classList.toggle('hidden', value);
    $('#dashboardView').classList.toggle('hidden', !value);
  }

  updateUser(profile) {
    $('#sideStudentName').textContent = profile.name;
    $('#topStudentName').textContent = profile.name;
    $('#topAvatar').textContent = profile.initials;
    $('.student-mini .avatar').textContent = profile.initials;
  }

  openModal(title, body) {
    $('#modalContent').innerHTML = `<div class="modal-head"><div><h3>${escapeHtml(title)}</h3><p>Thông tin sẽ được lưu trong không gian học tập của bạn.</p></div><button class="close-modal" aria-label="Đóng">×</button></div>${body}`;
    $('#modalBackdrop').classList.remove('hidden');
    $$('.close-modal,.close-modal-btn').forEach(button => button.addEventListener('click', () => this.closeModal()));
  }

  closeModal() { $('#modalBackdrop').classList.add('hidden'); }
}
