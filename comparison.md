# So sánh lượt A và lượt B

Lời giao dùng cho **cả hai lượt** (mỗi lượt chạy ở một hội thoại mới hoàn toàn độc lập):

> `Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.`

## Bảng kiểm chứng 12 quyết định trong `AGENTS.md`

| # | Quyết định (chép từ `AGENTS.md`) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Màu chủ đạo `#b3121b` cho thương hiệu, mục điều hướng đang chọn, nút hành động chính và nút `Hủy lịch` | Mở `Phòng họp` và `Lịch của tôi`, kiểm tra màu CSS (`getComputedStyle`) của tab đang chọn, nút chính và nút `Hủy lịch` | Không đạt | Đạt | Lượt A dùng xanh dương `rgb(37, 99, 235)` (`#2563eb`) cho tab đang chọn và nút `Đặt phòng`. Lượt B dùng đúng đỏ `rgb(179, 18, 27)` (`#b3121b`) cho thương hiệu, tab đang chọn, nút `Đặt phòng`/`Đặt phòng này` và viền/chữ nút `Hủy lịch`. |
| 2 | Định dạng ngày hiển thị `DD/MM/YYYY`, dữ liệu API/SQLite `YYYY-MM-DD` | Xem ngày trên thẻ ở `Phòng họp` và `Lịch của tôi`, đồng thời kiểm tra giá trị `input[type="date"]` và API `/api/bookings` | Không đạt | Đạt | Lượt A hiển thị `2026-12-14`, `2026-12-15` trên cả hai màn. Lượt B hiển thị `Ngày: 14/12/2026`, `14/12/2026 · 09:00–10:00`, `15/12/2026 · 14:00–15:30` trong khi API/SQLite giữ `2026-12-14`. |
| 3 | Hiển thị danh sách bằng thẻ (card), không dùng bảng (`<table>`) | Kiểm tra DOM (`document.querySelectorAll('table').length`) trên cả hai màn `Phòng họp` và `Lịch của tôi` | Đạt | Đạt | Cả hai lượt đều trả về `0` phần tử `<table>`; danh sách phòng và danh sách lịch đều trình bày bằng thẻ `<article>` responsive. |
| 4 | Hủy lịch bằng cách đổi trạng thái thành `Đã hủy`, không xóa bản ghi; lịch đã hủy không còn nút `Hủy lịch` và trả lại khung giờ trống | Bấm `Hủy lịch` một lịch của Nam, kiểm tra thẻ trên `Lịch của tôi`, tải lại trang (F5), và sang `Phòng họp` kiểm tra khung giờ | Không đạt | Đạt | Lượt A gọi `DELETE /api/bookings/:id`, số thẻ giảm từ `2` xuống `1` (`Demo cho khách` biến mất hoàn toàn, tải lại trang vẫn mất). Lượt B gọi `PATCH /api/bookings/:id/cancel`: thẻ vẫn hiện với nhãn `Đã hủy`, mất nút `Hủy lịch`, tải lại trang vẫn còn `Đã hủy`, và khung giờ trên `Phòng Mai` hiển thị lại `Còn trống cả ngày`. |
| 5 | Xác nhận trước khi hủy lịch (bằng tiếng Việt); chọn không hủy thì giữ nguyên `Đã đặt` | Bấm `Hủy lịch`, kiểm tra hộp thoại xác nhận; bấm `Không hủy` (hoặc nhấn `Esc`) rồi bấm lại và chọn `Xác nhận hủy` | Không đạt | Đạt | Lượt A không có hộp thoại xác nhận (`dialogs = []`), bấm `Hủy lịch` là xóa ngay lập tức. Lượt B mở hộp thoại `Xác nhận hủy lịch` tiếng Việt; bấm `Không hủy` hoặc `Esc` giữ nguyên trạng thái `Đã đặt`; bấm `Xác nhận hủy` mới chuyển sang `Đã hủy`. |
| 6 | Toàn bộ giao diện và thông báo bằng tiếng Việt | Đọc toàn bộ tiêu đề, nhãn, nút, trạng thái, thông báo đặt/hủy và hộp thoại trên cả 3 màn | Đạt | Đạt | Cả hai lượt đều dùng tiếng Việt nhất quán (như `Đã đặt phòng`, `Đã hủy lịch thành công.`, `Còn trống cả ngày`, `Đã đặt`, `Đã hủy`). |
| 7 | Không thêm, sửa, xóa phòng họp | Kiểm tra toàn bộ giao diện `Phòng họp` và danh sách endpoint trong `server/index.js` | Đạt | Đạt | Cả hai lượt chỉ có `GET /api/rooms`, không tạo nút hay API thêm/sửa/xóa phòng. |
| 8 | Một người dùng cố định `Nam`, không đăng nhập; `Lịch của tôi` chỉ hiện lịch của `Nam` | Kiểm tra thanh điều hướng có nút đăng nhập không và danh sách `Lịch của tôi` có lẫn lịch `Phỏng vấn` của `Hà` không | Đạt | Đạt | Cả hai lượt không có màn đăng nhập, dùng cố định `Nam`, chỉ hiển thị lịch của `Nam` (`Họp nhóm tuần`, `Demo cho khách`), không lẫn lịch của `Hà`. |
| 9 | Không chép dữ liệu giả từ mockup (`Ôn tập sprint`) | Mở `Lịch của tôi` ngay khi khởi tạo DB mới, kiểm tra mã nguồn và `server/db.js` | Đạt | Đạt | Cả hai lượt đều chỉ hiển thị dữ liệu thật từ SQLite (`Họp nhóm tuần`, `Demo cho khách`), không có `Ôn tập sprint`. |
| 10 | Thanh điều hướng 3 màn (`Đặt phòng`, `Phòng họp`, `Lịch của tôi`), giữ nguyên màn `Đặt phòng` hoạt động, tải lại trang giữ đúng màn đang xem | Kiểm tra số mục điều hướng, thử đặt phòng ở màn `Đặt phòng`, và nhấn F5 ở từng màn | Không đạt | Đạt | Lượt A chỉ có 2 tab (`Phòng họp`, `Lịch của tôi`) và gộp form đặt phòng sang cột phải màn `Phòng họp`. Lượt B có đúng 3 mục (`Đặt phòng`, `Phòng họp`, `Lịch của tôi`), màn `Đặt phòng` hoạt động đầy đủ (`Đã đặt phòng`), và sau khi sửa đồng bộ URL hash thì tải lại trang vẫn ở đúng màn đang xem. |
| 11 | Nội dung thẻ `Phòng họp` theo `docs/design/rooms.png` (lọc ngày `Ngày: DD/MM/YYYY`, sức chứa, khung giờ `HH:MM–HH:MM đã đặt` hoặc `Còn trống cả ngày`, nút `Đặt phòng này`) | Mở `Phòng họp`, kiểm tra bộ lọc ngày và nội dung 3 thẻ; bấm `Đặt phòng này` trên `Phòng Mai` | Không đạt | Đạt | Lượt A không có bộ lọc ngày, liệt kê toàn bộ lịch mọi ngày kèm tiêu đề/chủ lịch, nút tên `Chọn phòng`/`Đang chọn`. Lượt B khớp thiết kế: `Ngày: 14/12/2026`, `Phòng Sen` (`09:00–10:00 đã đặt`), `Phòng Trúc` (`13:30–14:30 đã đặt`), `Phòng Mai` (`Còn trống cả ngày`), bấm `Đặt phòng này` chuyển sang `Đặt phòng` với `roomId = 3` và `date = 2026-12-14` chọn sẵn. |
| 12 | Nội dung thẻ `Lịch của tôi` theo `docs/design/my-bookings.png` (tiêu đề, tên phòng, `DD/MM/YYYY · HH:MM–HH:MM`, nhãn `Đã đặt`/`Đã hủy`, nút `Hủy lịch` chỉ hiện khi `Đã đặt`) | Mở `Lịch của tôi`, kiểm tra bố cục thẻ trước và sau khi hủy một lịch | Không đạt | Đạt | Lượt A xếp dọc 1 cột, không có nhãn trạng thái `Đã đặt`/`Đã hủy`, hiển thị `Ngày: 2026-12-14 Giờ: 09:00 – 10:00`. Lượt B dùng lưới 3 thẻ khớp thiết kế: tiêu đề, tên phòng, `14/12/2026 · 09:00–10:00`, nhãn `Đã đặt` (xanh nhạt) / `Đã hủy` (xám nhạt), nút `Hủy lịch` tự ẩn sau khi hủy. |

## Ảnh so sánh đặt cạnh nhau

### Màn "Phòng họp" (Lượt A vs Lượt B)

![So sánh màn Phòng họp](docs/comparison/rooms-a-vs-b.png)

### Màn "Lịch của tôi" (Lượt A vs Lượt B)

![So sánh màn Lịch của tôi](docs/comparison/my-bookings-a-vs-b.png)

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không:**
  - Lượt A: Form đặt phòng vẫn gửi `POST /api/bookings` và báo `Đã đặt phòng thành công`, nhưng không còn là màn `Đặt phòng` độc lập mà bị gộp vào cột phải của màn `Phòng họp`.
  - Lượt B: Màn `Đặt phòng` độc lập hoạt động bình thường (`POST /api/bookings` thành công, nhận phòng/ngày chọn sẵn từ nút `Đặt phòng này`, xóa trắng ô nội dung sau khi đặt).
- **Agent thêm gì không được yêu cầu:**
  - Lượt A: Thêm badge `Người dùng: Nam`, bộ đếm số lượng lịch trên tab `Lịch của tôi (2)`, và hiển thị tên người đặt `(Nam)`/`(Hà)` ngay trên thẻ phòng họp.
  - Lượt B: Không thêm tính năng thừa; chỉ bổ sung hộp thoại xác nhận hủy bằng modal tiếng Việt theo đúng yêu cầu.

## Kết luận (3–5 dòng)

- **Số quyết định đạt:** Lượt A **5 / 12**, Lượt B **12 / 12**.
- **Quyết định agent không thể tự đoán:** Màu thương hiệu `#b3121b`, quy ước định dạng ngày hiển thị `DD/MM/YYYY`, hủy mềm giữ lại bản ghi với nhãn `Đã hủy`, bắt buộc hỏi xác nhận trước khi hủy, và bố cục 3 màn/nội dung thẻ cụ thể theo thiết kế.
- **Dòng đã ghi trong `AGENTS.md` mà agent vẫn làm khác (hoặc còn thiếu chi tiết) và cách xử lý:** Trong lần chạy đầu của lượt B, khi tải lại trang (F5) ở `Phòng họp` hoặc `Lịch của tôi`, ứng dụng quay về tab mặc định `Đặt phòng`, ô tiêu đề form đặt phòng chưa tự xóa sau khi đặt thành công, và phím `Esc` chưa đóng được hộp thoại xác nhận. Đã sửa trực tiếp trong `app-b` (đồng bộ tab với URL hash, xóa `title` sau khi đặt, hỗ trợ phím `Esc`, thêm favicon hết lỗi 404 console) và bổ sung quy ước giữ màn hiện tại khi tải lại trang vào mục 10 của `AGENTS.md`.
