# Phân công nhóm EduSpace UED

## Nguyên tắc

Mỗi người có một vùng sở hữu riêng. Chỉ người sở hữu được sửa trực tiếp vùng đó. Nếu cần thay đổi interface của module khác, người đề xuất tạo issue và Pull Request; chủ module duyệt trước khi Trung merge.

## Ma trận phân công

| Thành viên | Vai trò | Đối tượng phụ trách | Thư mục code | Mục báo cáo phụ trách | Sản phẩm bàn giao |
|---|---|---|---|---|---|
| Nguyên | Trưởng nhóm, Integration | App bootstrap, cấu hình, kiến trúc, tích hợp | `src/app.js`, `src/config`, `README.md`, `docs` | Đặt vấn đề; mục tiêu; kiến trúc MVC; yêu cầu; tích hợp; kết luận | Bản tích hợp chạy được, sơ đồ kiến trúc, báo cáo tổng |
| Trung | Controller Lead | Auth, navigation, dashboard controllers | `src/controllers` | Use case; luồng xử lý; sequence; phân rã chức năng; controller | Controller modules, bảng luồng, test thao tác |
| Hảo | Model và Database Lead | Auth/model, dữ liệu mẫu, entity, PostgreSQL, RLS | `src/models`, `src/data`, `database` | Đối tượng; CRUD; ERD; schema; RLS; bảo mật dữ liệu | Models, data seed, schema SQL, policy và data dictionary |
| Thuỷ | View và UX Lead | HTML/CSS, component, responsive, accessibility | `public`, `src/views` | Giao diện; wireframe; màu sắc; responsive; accessibility | View modules, CSS, ảnh giao diện và checklist UI |
| Long | Cloud và QA Lead | Express, Render, tests, monitoring | `server.js`, `package.json`, `package-lock.json`, `.gitignore`, `render.yaml`, `tests`, `docs/deployment` | Kiểm thử; triển khai cloud; CI/CD; vận hành; rủi ro | Web service, health check, test report, URL cloud |

## Ranh giới chống xung đột

1. Nguyên không viết thay Controller/Model/View; Nguyên chỉ kết nối interface trong `src/app.js`.
2. Trung chỉ import Model và View; không sửa nội dung hai lớp đó.
3. Hảo không thao tác DOM; Model chỉ trả dữ liệu hoặc ném lỗi.
4. Thuỷ không gọi Supabase trực tiếp; View chỉ nhận dữ liệu từ Controller.
5. Long không sửa nghiệp vụ; server chỉ phục vụ file, health check và deploy.
6. File chung chỉ được sửa theo issue và có một người duy nhất chịu trách nhiệm tại một thời điểm.

## Thứ tự ghép code

1. Nguyên mở Pull Request tài liệu nền: ownership, workflow và hợp đồng MVC; chưa đưa `src/app.js` vào.
2. Hảo chốt Model, `src/data` và database.
3. Thuỷ chốt tên hàm View và ID DOM.
4. Trung nối Model–View trong Controller.
5. Long đưa server, package, test và Render; chưa bật deploy production.
6. Nguyên đưa `src/app.js`, config, xóa/di chuyển code legacy, chạy test toàn bộ và merge tích hợp.
7. Long chỉ bật Render sau khi Pull Request tích hợp của Trung đã merge và `main` đạt test.

## Tiêu chí hoàn thành cá nhân

- Code chạy `npm run check` không lỗi.
- Test liên quan đạt.
- Có README cá nhân và mục báo cáo.
- Commit đúng phạm vi file sở hữu.
- Pull Request có mô tả, ảnh/test evidence và người review.
