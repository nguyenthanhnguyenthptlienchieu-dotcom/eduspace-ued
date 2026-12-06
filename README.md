# EduSpace UED MVC

Website quản lý học tập cho sinh viên UED được tái cấu trúc theo mô hình MVC và có cấu hình triển khai Render.

## Công nghệ

- View: HTML5, CSS3, JavaScript ES Modules.
- Controller: JavaScript ES6+.
- Model: JavaScript, Supabase Auth, REST API.
- Cơ sở dữ liệu: PostgreSQL trên Supabase, Row Level Security.
- Cloud: Node.js/Express trên Render, tự động deploy từ GitHub.

## Chạy cục bộ

```bash
npm install
npm start
```

Mở `http://localhost:3000`. Endpoint kiểm tra: `http://localhost:3000/health`.

## Cấu trúc MVC

```text
public/                 View tĩnh và CSS
src/views/              Hàm render giao diện
src/controllers/        Điều phối sự kiện và nghiệp vụ
src/models/             Dữ liệu, Auth và REST API
src/config/             Cấu hình dùng chung
database/               PostgreSQL schema và RLS
tests/                  Kiểm thử tự động
docs/                   Phân công, quy trình GitHub, báo cáo, deploy
members/                Hồ sơ bàn giao của từng thành viên
server.js               Web server cho Render
render.yaml             Blueprint Render
```

## Nhóm và ownership

| Thành viên | Phần sở hữu |
|---|---|
| Nguyên | Trưởng nhóm, tích hợp, `src/app.js`, `src/config`, tài liệu tổng hợp |
| Trung | `src/controllers` |
| Hảo | `src/models`, `database` |
| Thuỷ | `public`, `src/views` |
| Long | `server.js`, `package.json`, `render.yaml`, `tests`, deploy |

Không sửa trực tiếp thư mục của thành viên khác. Chi tiết xem `docs/GIT_WORKFLOW.md`.

## Trạng thái sản phẩm

Supabase Auth chạy thật. Các dữ liệu môn, lịch, nhóm và điểm vẫn chủ yếu là prototype; schema mở rộng đã được chuẩn bị cho giai đoạn kết nối dữ liệu.

## Tài liệu chính thức

- Render Node/Express: https://render.com/docs/deploy-node-express-app
- Render Blueprint: https://render.com/docs/blueprint-spec
- Supabase RLS: https://supabase.com/docs/guides/database/postgres/row-level-security
