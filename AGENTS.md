# Quy ước dự án Đặt phòng họp

Tham chiếu giao diện mẫu tại `docs/design/rooms.png` và `docs/design/my-bookings.png`. Mọi thay đổi phải tuân thủ 12 quyết định kiểm được dưới đây:

1. **Màu chủ đạo `#b3121b`:** Dùng màu đỏ `#b3121b` cho thương hiệu trên thanh điều hướng, mục điều hướng đang chọn (chữ và gạch chân), nút hành động chính (`Đặt phòng`, `Đặt phòng này`), và chữ/viền nút `Hủy lịch`.
2. **Định dạng ngày hiển thị `DD/MM/YYYY`, dữ liệu `YYYY-MM-DD`:** Mọi ngày hiển thị cho người dùng trên giao diện viết dạng `DD/MM/YYYY` (ví dụ `14/12/2026`). Trong API và SQLite vẫn lưu, nhận và trả về dạng `YYYY-MM-DD` (ví dụ `2026-12-14`).
3. **Hiển thị danh sách bằng thẻ (card), không dùng bảng:** Danh sách ở màn `Phòng họp` và `Lịch của tôi` dùng lưới thẻ (card) responsive; không dùng phần tử `<table>`.
4. **Hủy lịch bằng cách đổi trạng thái, không xóa bản ghi:** Khi hủy lịch, cập nhật trạng thái bản ghi trong SQLite thành `cancelled` (hiển thị `Đã hủy`), không dùng `DELETE`. Lịch đã hủy vẫn hiện ở `Lịch của tôi` (không còn nút `Hủy lịch`) và không còn tính là trùng lịch hay chiếm khung giờ trên màn `Phòng họp`.
5. **Xác nhận trước khi hủy lịch:** Khi bấm `Hủy lịch`, phải hỏi xác nhận người dùng bằng tiếng Việt trước khi gửi yêu cầu hủy; nếu chọn hủy bỏ thao tác thì lịch giữ nguyên trạng thái `Đã đặt`.
6. **Toàn bộ giao diện và thông báo bằng tiếng Việt:** Mọi tiêu đề, nhãn, nút bấm, trạng thái, hộp thoại xác nhận và thông báo thành công/lỗi đều viết bằng tiếng Việt.
7. **Không thêm, sửa, xóa phòng họp:** Không tạo nút, biểu mẫu hay API để thêm, sửa hoặc xóa phòng họp.
8. **Một người dùng cố định `Nam`, không đăng nhập:** Không làm màn hình hay nút đăng nhập/đăng xuất. Màn `Lịch của tôi` chỉ hiển thị các lịch của `Nam`, và lịch đặt mới gắn `owner = 'Nam'`.
9. **Không chép dữ liệu giả từ mockup:** Chỉ dùng dữ liệu thật từ SQLite/API; không thêm cứng các mục mẫu trong ảnh thiết kế (như `Ôn tập sprint`) vào mã nguồn hoặc dữ liệu khởi tạo.
10. **Thanh điều hướng 3 màn, giữ nguyên màn `Đặt phòng`:** Thanh điều hướng trên cùng gồm tiêu đề `Đặt phòng họp` và 3 mục: `Đặt phòng`, `Phòng họp`, `Lịch của tôi`; đồng bộ tab hiện tại với URL hash để khi tải lại trang vẫn ở đúng màn đang xem. Màn `Đặt phòng` hiện có phải tiếp tục hoạt động bình thường.
11. **Nội dung thẻ ở màn `Phòng họp` (`docs/design/rooms.png`):** Có bộ lọc ngày hiển thị dạng `Ngày: DD/MM/YYYY`; mỗi thẻ phòng hiện tên phòng, `Sức chứa: <số> người`, danh sách khung giờ đã đặt trong ngày (`HH:MM–HH:MM đã đặt`, hoặc `Còn trống cả ngày` nếu không có lịch hiệu lực), và nút chính `Đặt phòng này` chuyển sang màn `Đặt phòng` với phòng và ngày đã chọn sẵn.
12. **Nội dung thẻ ở màn `Lịch của tôi` (`docs/design/my-bookings.png`):** Mỗi thẻ hiện tiêu đề cuộc họp, tên phòng, ngày giờ dạng `DD/MM/YYYY · HH:MM–HH:MM`, nhãn trạng thái (`Đã đặt` nền xanh nhạt hoặc `Đã hủy` nền xám nhạt), và nút `Hủy lịch` chỉ hiện khi trạng thái là `Đã đặt`.
