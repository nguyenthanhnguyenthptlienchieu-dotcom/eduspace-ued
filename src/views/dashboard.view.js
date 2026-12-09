import { $, $$, escapeHtml } from './common.view.js';
import { programs } from '../data/mock-data.js';

export class DashboardView {
  renderOverview(profile, courses) {
    $('#view-overview').innerHTML = `
      <div class="page-intro"><div><div class="hello-line"><h1>Chào bạn, ${escapeHtml(profile.name.split(' ').slice(-1)[0])}</h1><span class="wave">✦</span></div><p>Một ngày tốt để tiến thêm một bước trong hành trình học tập.</p></div><span class="date-label">EduSpace UED · MVC</span></div>
      <div class="overview-grid"><div class="card progress-card"><p class="card-kicker">TIẾN ĐỘ HỌC TẬP</p><h2>Bạn đang làm rất tốt!</h2><p>Tiếp tục giữ nhịp học tập ổn định trong tuần này.</p><div class="progress-main"><div class="progress-ring"><span>73%</span></div><div class="progress-meta"><div><strong>5/7</strong><span>mục tiêu tuần</span></div><div><strong>12h 40m</strong><span>thời gian học</span></div></div></div><div class="progress-bar"><i></i></div></div><div class="tip-card"><p class="card-kicker">GỢI Ý HÔM NAY</p><h3>Chia nhỏ để đi xa hơn</h3><p>Hãy dành 25 phút tập trung cho bài tập Lập trình Web.</p><button class="tip-link" id="focusTip">Bắt đầu phiên tập trung →</button></div></div>
      <div class="section-grid"><div class="card section-card"><div class="section-heading"><h3>Môn học đang theo học</h3><button class="view-all" data-view-link="courses">Xem tất cả →</button></div><div class="course-list">${courses.slice(0,4).map(this.courseRow).join('')}</div></div><div class="card section-card"><div class="section-heading"><h3>Lịch sắp tới</h3><button class="view-all" data-view-link="calendar">Mở lịch →</button></div><div class="agenda-list">${this.agenda()}</div></div></div>
      <div class="metric-row"><div class="metric"><div class="metric-label"><span>Điểm trung bình</span><span>↗</span></div><strong>3.42 <small>/ 4.0</small></strong><small>+0.18 so với kỳ trước</small></div><div class="metric"><div class="metric-label"><span>Chuỗi học tập</span><span>✦</span></div><strong>12 ngày</strong><small>Đang ở mức xuất sắc</small></div><div class="metric"><div class="metric-label"><span>Hoàn thành</span><span>✓</span></div><strong>68%</strong><small>+8% trong tháng này</small></div></div>`;
  }

  courseRow(course) {
    return `<div class="course-row"><div class="course-icon ${course.color}">${course.symbol}</div><div><strong>${escapeHtml(course.name)}</strong><small>${escapeHtml(course.code)} · ${escapeHtml(course.teacher)}</small></div><div class="course-percent"><span>${course.progress}%</span><div class="mini-bar"><i style="width:${course.progress}%"></i></div></div></div>`;
  }

  agenda() {
    return `<div class="agenda-item"><div class="agenda-date"><b>16</b><span>Th10</span></div><div class="agenda-info"><strong>Nộp bài tập Lập trình Web</strong><small>Hạn cuối · 23:59</small></div><span class="tag orange">Gấp</span></div><div class="agenda-item"><div class="agenda-date"><b>17</b><span>Th10</span></div><div class="agenda-info"><strong>Học nhóm — Ôn chương 3</strong><small>14:00 · Phòng B204</small></div><span class="tag mint">Nhóm</span></div>`;
  }

  renderCourses(courses) {
    $('#view-courses').innerHTML = `<div class="page-intro"><div><h1>Môn học của tôi</h1><p>Học kỳ 1 · Năm học 2026–2027</p></div><button class="primary-small" id="addCourseBtn">+ Thêm môn học</button></div><div class="view-toolbar"><div class="search-box"><span>⌕</span><input id="courseSearch" placeholder="Tìm kiếm môn học..." /></div><select class="filter-select"><option>Tất cả trạng thái</option><option>Đang học</option></select></div><div class="courses-grid" id="coursesGrid">${courses.map(course => this.courseCard(course)).join('')}</div>`;
  }

  courseCard(course) {
    return `<article class="course-card"><div class="course-banner ${course.color}"><span class="course-code">${escapeHtml(course.code)}</span><span class="course-symbol">${course.symbol}</span></div><div class="course-content"><h3>${escapeHtml(course.name)}</h3><p>${escapeHtml(course.teacher)}</p><div class="card-progress"><div class="mini-bar"><i style="width:${course.progress}%"></i></div><span>${course.progress}%</span></div><div class="course-footer"><small>12 bài học · 3 tài liệu</small><button class="continue-link">Tiếp tục →</button></div></div></article>`;
  }

  renderTasks(tasks, counts) {
    $('#view-tasks').innerHTML = `<div class="page-intro"><div><h1>Việc cần làm</h1><p>Theo dõi bài tập, mục tiêu và những việc quan trọng.</p></div><button class="primary-small" id="addTaskBtn">+ Tạo việc mới</button></div><div class="tasks-layout"><div class="card task-panel"><div class="task-tabs"><button class="task-tab active" data-task-filter="all">Tất cả (${counts.all})</button><button class="task-tab" data-task-filter="open">Chưa hoàn thành (${counts.open})</button><button class="task-tab" data-task-filter="done">Đã xong (${counts.done})</button></div><div class="task-timeline" id="taskTimeline">${tasks.map(this.taskRow).join('')}</div></div><div class="card task-panel"><div class="section-heading"><h3>Mục tiêu tuần này</h3><span class="tag mint">73%</span></div><div class="progress-bar" style="margin:0;max-width:none"><i style="width:73%"></i></div></div></div>`;
  }

  taskRow(task) {
    return `<div class="task-item ${task.done ? 'done' : ''}" data-task-id="${task.id}"><input class="task-check" type="checkbox" ${task.done ? 'checked' : ''} aria-label="Đánh dấu hoàn thành"><div class="task-copy"><strong>${escapeHtml(task.title)}</strong><small>${escapeHtml(task.course)}</small></div><span class="task-date ${task.urgent ? '' : 'good'}">${escapeHtml(task.date)}</span></div>`;
  }

  renderCalendar(calendar) {
    let cells = '';
    for (let i = 0; i < calendar.offset; i++) cells += '<div class="calendar-day muted"></div>';
    for (let day = 1; day <= calendar.days; day++) cells += `<div class="calendar-day ${day === 16 ? 'today' : ''}">${day}${day === 16 ? '<span class="event">Nộp bài</span>' : ''}</div>`;
    $('#view-calendar').innerHTML = `<div class="page-intro"><div><h1>Lịch học</h1><p>Tháng ${calendar.monthIndex + 1}, ${calendar.year}</p></div><button class="primary-small" id="addEventBtn">+ Thêm lịch</button></div><div class="tasks-layout"><div class="card calendar-card"><div class="calendar-head"><h3>Tháng ${calendar.monthIndex + 1} ${calendar.year}</h3></div><div class="calendar-grid">${['T2','T3','T4','T5','T6','T7','CN'].map(d => `<div class="weekday">${d}</div>`).join('')}${cells}</div></div><div class="card schedule-side"><h3>Lịch hôm nay</h3><div class="class-item"><span class="class-time">08:00</span><div><strong>Lập trình Web</strong><small>Phòng A301</small></div></div><div class="class-item"><span class="class-time">14:00</span><div><strong>Học nhóm</strong><small>Phòng B204</small></div></div></div></div>`;
  }

  renderGroups(groups) {
    $('#view-groups').innerHTML = `<div class="page-intro"><div><h1>Nhóm học tập</h1><p>Cùng nhau học tốt hơn.</p></div><button class="primary-small" id="createGroupBtn">+ Tạo nhóm mới</button></div><div class="group-grid">${groups.map(group => `<article class="card group-card"><div class="group-header"><div class="course-icon ${group.color}">${group.code.slice(0,2)}</div><div><h3>${escapeHtml(group.name)}</h3><p>${escapeHtml(group.code)}</p></div></div><p class="group-desc">${escapeHtml(group.description)}</p><div class="group-meta"><span>${group.members} thành viên</span><button class="group-link">Mở nhóm →</button></div></article>`).join('')}</div>`;
  }

  renderGrades(grades, gpa) {
    $('#view-grades').innerHTML = `<div class="page-intro"><div><h1>Kết quả học tập</h1><p>Điểm số và tiến độ của bạn.</p></div></div><div class="grades-layout"><div class="gpa-card card"><h3>ĐIỂM TRUNG BÌNH</h3><div class="gpa-score">${gpa} <span>/ 4.0</span></div><p>Dữ liệu minh họa phục vụ prototype.</p></div><div class="card grades-table-card"><table class="grades-table"><thead><tr><th>Môn học</th><th>Tín chỉ</th><th>Quá trình</th><th>Tổng kết</th></tr></thead><tbody>${grades.map(item => `<tr><td>${escapeHtml(item.course)}</td><td>${item.credits}</td><td>${item.process}</td><td><span class="score good">${item.letter}</span></td></tr>`).join('')}</tbody></table></div></div>`;
  }

  renderProfile(profile) {
    $('#view-profile').innerHTML = `<div class="page-intro"><div><h1>Hồ sơ của tôi</h1><p>Thông tin cá nhân và chương trình đào tạo.</p></div><button class="primary-small" id="saveProfileBtn">Lưu thay đổi</button></div><div class="card profile-card"><div class="profile-header"><div class="profile-avatar">${profile.initials}</div><div><h2>${escapeHtml(profile.name)}</h2><p>${escapeHtml(profile.studentId)}</p></div></div><div class="profile-fields"><div class="field"><label>Họ và tên</label><input id="profileName" value="${escapeHtml(profile.name)}" /></div><div class="field"><label>Email trường</label><p>${escapeHtml(profile.email)}</p></div><div class="field"><label>Ngành đào tạo</label><select id="profileProgram">${programs.map(program => `<option ${program === profile.program ? 'selected' : ''}>${escapeHtml(program)}</option>`).join('')}</select></div><div class="field"><label>Mã sinh viên</label><input id="profileStudentId" value="${escapeHtml(profile.studentId)}" /></div></div></div>`;
  }

  renderSettings() {
    $('#view-settings').innerHTML = `<div class="page-intro"><div><h1>Cài đặt</h1><p>Cá nhân hóa trải nghiệm học tập.</p></div></div><div class="card profile-card"><div class="setting-list"><div class="setting-row"><div><h4>Nhắc hạn nộp bài</h4><p>Nhận thông báo trước 24 giờ.</p></div><label class="switch"><input type="checkbox" checked><span class="slider"></span></label></div><div class="setting-row"><div><h4>Email tổng hợp hàng tuần</h4><p>Nhận bản tóm tắt mỗi Chủ nhật.</p></div><label class="switch"><input type="checkbox"><span class="slider"></span></label></div></div></div>`;
  }

  setActiveView(view) {
    $$('.page-view').forEach(node => node.classList.remove('active-view'));
    $(`#view-${view}`)?.classList.add('active-view');
    $$('.nav-item[data-view]').forEach(node => node.classList.toggle('active', node.dataset.view === view));
    const label = $(`.nav-item[data-view="${view}"] span:nth-child(2)`)?.textContent || 'Tổng quan';
    $('#breadcrumbCurrent').textContent = label;
    $('#sidebar').classList.remove('open');
  }
}
