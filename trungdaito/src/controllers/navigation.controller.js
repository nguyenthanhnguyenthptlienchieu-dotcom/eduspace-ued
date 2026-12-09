import { $, $$ } from '../views/common.view.js';

export class NavigationController {
  constructor(dashboardView, commonView, onViewChanged) {
    this.dashboardView = dashboardView;
    this.commonView = commonView;
    this.onViewChanged = onViewChanged;
  }

  init() {
    $$('.nav-item[data-view]').forEach(item => item.addEventListener('click', () => this.go(item.dataset.view)));
    $('#mobileMenu').addEventListener('click', () => $('#sidebar').classList.toggle('open'));
    $('#profileTrigger').addEventListener('click', () => this.go('profile'));
    $('#profileMenuBtn').addEventListener('click', () => this.go('profile'));
    $('#notificationBtn').addEventListener('click', () => this.commonView.showToast('Bạn có 3 thông báo mới'));
    $('#modalBackdrop').addEventListener('click', event => {
      if (event.target.id === 'modalBackdrop') this.commonView.closeModal();
    });
  }

  go(view) {
    this.dashboardView.setActiveView(view);
    this.onViewChanged?.(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
