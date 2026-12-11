import { $, escapeHtml } from '../views/common.view.js';
import { programs } from '../data/mock-data.js';

export class AuthController {
  constructor({ authModel, profileModel, commonView, onAuthenticated }) {
    this.authModel = authModel;
    this.profileModel = profileModel;
    this.commonView = commonView;
    this.onAuthenticated = onAuthenticated;
  }

  init() {
    $('#loginForm').addEventListener('submit', event => this.login(event));
    $('#demoLogin').addEventListener('click', () => this.demo());
    $('#registerBtn').addEventListener('click', () => this.openRegister());
    $('#forgotBtn').addEventListener('click', () => this.openForgotPassword());
    $('#logoutBtn').addEventListener('click', () => this.logout());
    $('#passwordToggle').addEventListener('click', () => this.togglePassword());
    this.authModel.restoreSession().then(session => {
      if (session?.user) this.finishAuthentication(session.user);
    });
  }

  async login(event) {
    event.preventDefault();
    try {
      const session = await this.authModel.signIn($('#email').value.trim().toLowerCase(), $('#password').value);
      this.finishAuthentication(session.user);
      this.commonView.showToast('Đăng nhập thành công');
    } catch (error) {
      this.commonView.showToast(this.authError(error));
    }
  }

  demo() {
    this.finishAuthentication({ email: 'demo@ued.udn.vn', user_metadata: { full_name: 'Minh Anh', program: 'Công nghệ thông tin', student_id: '24CNTT3' } });
    this.commonView.showToast('Đang xem bản demo');
  }

  openRegister() {
    this.commonView.openModal('Đăng ký tài khoản sinh viên', `<form id="registerModalForm" class="modal-form"><label>Email sinh viên</label><input id="registerEmail" type="email" placeholder="ten.sinhvien@ued.udn.vn" required><label>Ngành đào tạo</label><select id="registerProgram">${programs.map(program => `<option>${escapeHtml(program)}</option>`).join('')}</select><label>Mật khẩu</label><input id="registerPassword" type="password" minlength="6" required><label>Nhập lại mật khẩu</label><input id="registerPasswordConfirm" type="password" minlength="6" required><div class="modal-actions"><button type="button" class="secondary-btn close-modal-btn">Hủy</button><button type="submit" class="primary-small">Tạo tài khoản</button></div></form>`);
    $('#registerModalForm').addEventListener('submit', event => this.register(event));
  }

  async register(event) {
    event.preventDefault();
    const email = $('#registerEmail').value.trim().toLowerCase();
    const password = $('#registerPassword').value;
    if (password !== $('#registerPasswordConfirm').value) return this.commonView.showToast('Mật khẩu nhập lại chưa khớp');
    const fullName = email.split('@')[0].replace(/[._-]+/g, ' ').split(' ').filter(Boolean).map(word => word[0].toUpperCase() + word.slice(1)).join(' ');
    try {
      const data = await this.authModel.signUp(email, password, { full_name: fullName, program: $('#registerProgram').value });
      this.commonView.closeModal();
      $('#email').value = email;
      if (data.access_token) {
        this.authModel.saveSession(data);
        this.finishAuthentication(data.user);
        this.commonView.showToast('Đăng ký thành công');
      } else {
        this.commonView.showToast('Đăng ký thành công. Hãy xác nhận email.');
      }
    } catch (error) {
      this.commonView.showToast(this.authError(error));
    }
  }

  openForgotPassword() {
    this.commonView.openModal('Khôi phục mật khẩu', '<div class="modal-form"><label>Email sinh viên</label><input type="email" placeholder="ten.sinhvien@ued.udn.vn"><p>Tính năng gửi email reset được giao cho giai đoạn tiếp theo.</p><div class="modal-actions"><button class="secondary-btn close-modal-btn">Đóng</button></div></div>');
  }

  async logout() {
    await this.authModel.signOut();
    this.commonView.setLoggedIn(false);
    this.commonView.showToast('Bạn đã đăng xuất');
  }

  togglePassword() {
    const input = $('#password');
    input.type = input.type === 'password' ? 'text' : 'password';
    $('#passwordToggle').textContent = input.type === 'password' ? 'Hiện' : 'Ẩn';
  }

  finishAuthentication(authUser) {
    const profile = this.profileModel.fromAuthUser(authUser);
    this.commonView.setLoggedIn(true);
    this.onAuthenticated(profile);
  }

  authError(error) {
    const message = (error?.message || '').toLowerCase();
    if (message.includes('invalid login credentials')) return 'Email hoặc mật khẩu chưa đúng.';
    if (message.includes('email not confirmed')) return 'Bạn cần xác nhận email trước khi đăng nhập.';
    if (message.includes('already registered')) return 'Email này đã được đăng ký.';
    return error?.message || 'Không thể kết nối hệ thống tài khoản.';
  }
}
