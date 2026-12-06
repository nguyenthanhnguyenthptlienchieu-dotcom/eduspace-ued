# Hợp đồng giao tiếp MVC

## Model → Controller

- Model trả object/array dữ liệu hoặc Promise.
- Model ném `Error` khi thất bại.
- Model không truy cập DOM, modal hoặc toast.

## Controller → View

- Controller truyền dữ liệu đã kiểm tra cho hàm `render...`.
- Controller lắng nghe event và gọi Model.
- Controller không tự tạo HTML dài ngoài form modal nhỏ.

## View → Controller

- View dùng ID và `data-*` ổn định.
- View không import Model và không gọi API.
- Khi đổi ID DOM, Thuỷ báo Nguyên trước khi merge.

## Interface đã chốt

```text
AuthModel.signIn(email, password) -> Promise<session>
ProfileModel.update(profile) -> Promise<profile>
CourseModel.search(query) -> Course[]
TaskModel.toggle(id, done) -> Task
DashboardView.renderCourses(courses) -> void
DashboardView.renderTasks(tasks, counts) -> void
CommonView.showToast(message) -> void
```
