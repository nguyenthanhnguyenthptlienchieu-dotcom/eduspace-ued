# Dọn mã nguồn phiên bản cũ sau khi ghép MVC

Repository GitHub hiện có bốn file frontend cũ ở thư mục gốc: `index.html`, `styles.css`, `app.js`, `supabase-schema.sql`.

Sau khi PR của Hảo, Thuỷ, Trung và Long đã merge, Nguyên thực hiện trong PR tích hợp:

1. Xác nhận bản MVC chạy bằng `npm start`.
2. Xác nhận `npm run check` và `npm test` đạt.
3. Giữ schema mới ở `database/schema.sql`.
4. Xóa bốn file legacy ở root hoặc chuyển vào `legacy/` nếu giảng viên muốn đối chiếu.
5. Không xóa lịch sử Git; việc di chuyển/xóa phải nằm trong Pull Request tích hợp.
6. Long chỉ kết nối Render sau khi PR này merge.

Lệnh gợi ý trong branch Nguyên:

```bash
git rm index.html styles.css app.js supabase-schema.sql
git add src/app.js src/config README.md docs
git commit -m "chore(integration): switch main entry point to MVC application"
```
