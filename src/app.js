import { APP_CONFIG } from './config/app.config.js';
import { AuthModel } from './models/auth.model.js';
import { ProfileModel } from './models/profile.model.js';
import { CourseModel } from './models/course.model.js';
import { TaskModel } from './models/task.model.js';
import { ScheduleModel } from './models/schedule.model.js';
import { GroupModel } from './models/group.model.js';
import { GradeModel } from './models/grade.model.js';
import { CommonView } from './views/common.view.js';
import { DashboardView } from './views/dashboard.view.js';
import { AuthController } from './controllers/auth.controller.js';
import { DashboardController } from './controllers/dashboard.controller.js';
import { NavigationController } from './controllers/navigation.controller.js';

const commonView = new CommonView();
const dashboardView = new DashboardView();
const dashboardController = new DashboardController({
  commonView,
  dashboardView,
  courseModel: new CourseModel(),
  taskModel: new TaskModel(),
  scheduleModel: new ScheduleModel(),
  groupModel: new GroupModel(),
  gradeModel: new GradeModel(),
  profileModel: ProfileModel,
});

new NavigationController(dashboardView, commonView).init();
new AuthController({
  authModel: AuthModel,
  profileModel: ProfileModel,
  commonView,
  onAuthenticated: profile => dashboardController.start(profile),
}).init();

console.info(`${APP_CONFIG.name} ${APP_CONFIG.version} đã khởi động theo mô hình MVC.`);
