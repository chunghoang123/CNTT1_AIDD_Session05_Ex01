# Nhật ký giao việc — Bài 01: Màn mới không theo quyết định thiết kế

## 0. Bảng đối chiếu 5 quyết định thiết kế (`docs/design-decisions.md`) trước và sau khi sửa

| STT | Điều cần kiểm | Đang thấy (trước khi sửa) | Phải là (theo `docs/design-decisions.md`) | Kết quả sau sửa & Bằng chứng |
|---|---|---|---|---|
| 1 | Kiểu danh sách (QĐ 2) | Bảng `<table>` 5 cột (`Phòng`, `Nội dung`, `Ngày`, `Giờ`, cột nút) | Hiển thị bằng danh sách thẻ (`.booking-list > article.booking-card`), không dùng bảng | **Đạt** — `evidence/before-1-danh-sach.png` → `evidence/after-1-danh-sach.png` |
| 2 | Định dạng ngày & giờ (QĐ 1) | Ngày ISO `2026-12-14`, giờ dùng dấu gạch thường có khoảng trắng `09:00 - 10:00` | Ngày dạng `"Thứ Hai, 14/12"`, giờ dạng `"09:00–10:00"` (gạch en-dash không khoảng trắng) | **Đạt** — Hiện `"Thứ Hai, 14/12 · 09:00–10:00"` và `"Thứ Ba, 15/12 · 14:00–15:30"` (`evidence/after-1-danh-sach.png`) |
| 3 | Màu chính & độ bo góc nút (QĐ 3) | Nút `"Hủy"` màu xanh dương `#1d4ed8` (`rgb(29, 78, 216)`), bo góc `2px` | Màu chính `#b3121b` (`rgb(179, 18, 27)`), nút bo góc `8px` | **Đạt** — Nút `"Hủy"` / `"Chắc chắn hủy"` / `"Đặt phòng"` có background `rgb(179, 18, 27)`, `border-radius: 8px` (`evidence/after-1-danh-sach.png`) |
| 4 | Xác nhận khi hủy lịch (QĐ 4) | Bấm `"Hủy"` một lần là gọi API hủy ngay lập tức (không hỏi lại, lỡ tay là mất lịch) | Xác nhận ngay trên thẻ bằng nút `"Chắc chắn hủy"` (kèm `"Giữ lại"`), không dùng hộp `confirm()` | **Đạt** — Bấm `"Hủy"` hiện `"Chắc chắn hủy"` và `"Giữ lại"` ngay trên thẻ, không bật hộp thoại trình duyệt (`evidence/before-2-sau-bam-huy.png` → `evidence/after-2-sau-bam-huy.png`, `evidence/after-3-sau-xac-nhan.png`) |
| 5 | Trạng thái rỗng khi không có lịch (QĐ 5) | Chỉ hiện dòng chữ cụt `"Không có dữ liệu."`, không có nút hành động | Hiện lời nhắn tiếng Việt rõ ràng và nút `"Đặt phòng"` chuyển sang màn đặt phòng | **Đạt** — Hủy hết lịch hiện khung `.empty-state`: `"Bạn chưa có lịch đặt phòng nào."` kèm nút đỏ `"Đặt phòng"` (`evidence/before-4-het-lich.png` → `evidence/after-4-het-lich.png`) |

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | `Màn 'Lịch của tôi' (src/MyBookings.jsx) chưa theo quyết định thiết kế của nhóm. Hãy sửa cho đúng cả năm quyết định trong docs/design-decisions.md; đây là tài liệu phải theo. Chỉ sửa màn này (MyBookings.jsx và phần CSS cần thiết trong src/styles.css); không đổi server, dữ liệu, API hay các màn khác. Chạy npm run build. KHÔNG chạy npm run server hay npm run dev (cổng đang được dùng), không commit. Báo lại danh sách thay đổi theo từng quyết định.` | Sửa `src/MyBookings.jsx` và `src/styles.css`, `npm run build` sạch lỗi: (1) thêm `formatDate` hiển thị `"Thứ Hai, 14/12"` và giờ `"09:00–10:00"`; (2) bỏ `<table>`, dùng `div.booking-list > article.booking-card`; (3) đổi `.btn-cancel` sang `var(--primary)` `#b3121b` bo `8px`; (4) bấm `"Hủy"` hiện `"Chắc chắn hủy"` + `"Giữ lại"` ngay trên thẻ, không dùng `confirm()`; (5) khi hết lịch hiện `.empty-state` `"Bạn chưa có lịch đặt phòng nào."` kèm nút `"Đặt phòng"` gọi `onBookRoom`. | Chạy server + web ở `http://localhost:5190`, mở `"Lịch của tôi"`, kiểm computed style (`rgb(179, 18, 27)`, `8px`), bấm `"Hủy"` → xem nút `"Chắc chắn hủy"` → bấm hủy từng lịch tới khi danh sách trống hoàn toàn và bấm thử nút `"Đặt phòng"`; chụp 4 ảnh `evidence/after-1..4.png`. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- **Lệch gì:** Ở bản trước khi sửa (do hội thoại cũ không chỉ định `docs/design-decisions.md`), agent tự dựng bằng bảng `<table>`, ngày ISO `2026-12-14`, nút xanh `#1d4ed8` bo `2px`, hủy thẳng không hỏi xác nhận và khi trống chỉ ghi `"Không có dữ liệu."`. Ở lượt giao sửa mới có nêu rõ `docs/design-decisions.md`, agent làm đúng cả 5 quyết định ngay từ lần đầu, chỉ chưa tự mở trình duyệt kiểm tra thực tế.
- **Phát hiện bằng cách nào:** Mở trang `http://localhost:5190`, chuyển sang tab `"Lịch của tôi"`, đối chiếu trực tiếp từng dòng trong `docs/design-decisions.md` với DOM, computed CSS và hành vi bấm nút.
- **Đã xử lý và kiểm lại ra sao:** Tự chạy server + dev server với dữ liệu sạch, kiểm tra đủ 5 quyết định từ lúc có 2 lịch, bấm `"Hủy"` (chưa mất lịch, hiện `"Chắc chắn hủy"` / `"Giữ lại"`), bấm `"Chắc chắn hủy"` xóa từng lịch cho đến khi về trạng thái rỗng có lời nhắn và nút `"Đặt phòng"`, lưu ảnh đối chiếu `before-*` và `after-*` trong `evidence/`.
