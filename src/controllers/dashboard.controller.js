import { $, $$ } from '../views/common.view.js';

export class DashboardController {
  constructor({ commonView, dashboardView, courseModel, taskModel, scheduleModel, groupModel, gradeModel, profileModel }) {
    Object.assign(this, { commonView, dashboardView, courseModel, taskModel, scheduleModel, groupModel, gradeModel, profileModel });
    this.profile = null;
  }

  start(profile) {
    this.profile = profile;
    this.commonView.updateUser(profile);
    this.renderAll();
  }

  renderAll() {
    this.dashboardView.renderOverview(this.profile, this.courseModel.all());
    this.dashboardView.renderCourses(this.courseModel.all());
    this.dashboardView.renderTasks(this.taskModel.all('all'), this.taskModel.counts());
    this.dashboardView.renderCalendar(this.scheduleModel.month());
    this.dashboardView.renderGroups(this.groupModel.all());
    this.dashboardView.renderGrades(this.gradeModel.all(), this.gradeModel.gpa());
    this.dashboardView.renderProfile(this.profile);
    this.dashboardView.renderSettings();
    this.dashboardView.setActiveView('overview');
    this.bindAll();
  }

  renderTasks(filter) {
    this.dashboardView.renderTasks(this.taskModel.all(filter), this.taskModel.counts());
    this.bindTaskEvents();
  }

  bindAll() {
    this.bindCourseEvents();
    this.bindTaskEvents();
    $$('[data-view-link]').forEach(button => button.addEventListener('click', () => {
      this.dashboardView.setActiveView(button.dataset.viewLink);
      this.bindView(button.dataset.viewLink);
    }));
    $('#focusTip')?.addEventListener('click', () => this.commonView.showToast('Đã bắt đầu phiên tập trung 25 phút'));
    $('#focusBtn')?.addEventListener('click', () => this.commonView.showToast('Đã bật chế độ tập trung'));
    $('#saveProfileBtn')?.addEventListener('click', () => this.saveProfile());
    $('#addEventBtn')?.addEventListener('click', () => this.simpleModal('Thêm lịch học'));
    $('#createGroupBtn')?.addEventListener('click', () => this.simpleModal('Tạo nhóm học tập'));
    $('#aiHelperBtn')?.addEventListener('click', () => this.aiModal());
  }

  bindCourseEvents() {
    $('#courseSearch')?.addEventListener('input', event => {
      const query = event.target.value;
      this.dashboardView.renderCourses(this.courseModel.search(query));
      this.bindCourseEvents();
      $('#courseSearch').value = query;
      $('#courseSearch').focus();
    });
    $('#addCourseBtn')?.addEventListener('click', () => this.simpleModal('Thêm môn học'));
  }

  bindTaskEvents() {
    $$('.task-check').forEach(input => input.addEventListener('change', event => {
      const id = event.target.closest('.task-item').dataset.taskId;
      const task = this.taskModel.toggle(id, event.target.checked);
      this.renderTasks('all');
      this.commonView.showToast(task.done ? 'Đã hoàn thành nhiệm vụ' : 'Đã mở lại nhiệm vụ');
    }));
    $$('.task-tab').forEach(button => button.addEventListener('click', () => this.renderTasks(button.dataset.taskFilter)));
    $('#addTaskBtn')?.addEventListener('click', () => this.openTaskModal());
  }

  openTaskModal() {
    this.commonView.openModal('Tạo việc mới', `<form id="taskForm" class="modal-form"><label>Tên việc</label><input id="taskTitle" required><label>Môn học</label><select id="taskCourse">${this.courseModel.all().map(c => `<option>${c.name}</option>`).join('')}</select><label>Hạn hoàn thành</label><input id="taskDate" type="date" required><div class="modal-actions"><button type="button" class="secondary-btn close-modal-btn">Hủy</button><button class="primary-small" type="submit">Tạo việc</button></div></form>`);
    $('#taskForm').addEventListener('submit', event => {
      event.preventDefault();
      this.taskModel.add({ title: $('#taskTitle').value, course: $('#taskCourse').value, date: $('#taskDate').value });
      this.commonView.closeModal();
      this.renderTasks('all');
      this.commonView.showToast('Đã tạo nhiệm vụ');
    });
  }

  async saveProfile() {
    const words = $('#profileName').value.trim().split(' ').filter(Boolean);
    this.profile = {
      ...this.profile,
      name: $('#profileName').value.trim() || this.profile.name,
      program: $('#profileProgram').value,
      studentId: $('#profileStudentId').value.trim(),
      initials: words.slice(-2).map(word => word[0]).join('').toUpperCase() || 'SV',
    };
    try {
      await this.profileModel.update(this.profile);
      this.commonView.updateUser(this.profile);
      this.commonView.showToast('Đã lưu hồ sơ');
    } catch (error) {
      this.commonView.showToast(error.message);
    }
  }

  simpleModal(title) {
    this.commonView.openModal(title, '<div class="modal-form"><p>Biểu mẫu đã sẵn sàng ở mức prototype MVC. Dữ liệu sẽ được nối PostgreSQL ở giai đoạn tiếp theo.</p><div class="modal-actions"><button class="secondary-btn close-modal-btn">Đóng</button></div></div>');
  }

  aiModal() {
    this.commonView.openModal('Trợ lý học tập', '<div class="modal-form"><label>Câu hỏi</label><textarea id="aiQuestion" placeholder="Lập kế hoạch ôn tập..."></textarea><button class="primary-small" id="askAiBtn">Nhận gợi ý</button><p id="aiReply" class="hidden">Hãy chia mục tiêu thành phiên 25 phút, ôn một chương và làm 5 câu luyện tập.</p></div>');
    $('#askAiBtn').addEventListener('click', () => $('#aiReply').classList.remove('hidden'));
  }
}
