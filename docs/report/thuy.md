# Phần báo cáo của Thuỷ

## Mục phụ trách

1. Phân tích giao diện và hệ màu.
2. Thiết kế View theo dashboard.
3. Responsive desktop, tablet, mobile.
4. Accessibility: nhãn, tương phản, bàn phím, thông báo lỗi.
5. Ánh xạ dữ liệu View và ID DOM dùng cho Controller.

## File minh chứng

- `public/index.html`
- `public/styles.css`
- `src/views/common.view.js`
- `src/views/dashboard.view.js`

## Nội dung giải thích

View chỉ nhận dữ liệu và render, không gọi Supabase. Các ID và `data-view` là hợp đồng với Controller; thay đổi phải được thông báo trước. Media query chuyển sidebar thành menu trượt và lưới thành một cột trên mobile.
