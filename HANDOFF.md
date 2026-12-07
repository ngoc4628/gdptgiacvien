## Trạng thái
07/12/2026 (UTC+7) — Đã áp dụng cập nhật SQLite và khởi động máy chủ tại `http://127.0.0.1:8765`. Còn cấu hình và kiểm thử trên môi trường triển khai.

## Đã xong
- Rút gọn tiêu đề, xóa khối thông tin đầu trang, các dòng chữ theo ảnh và nút về đầu trang. Thêm mục Hoạt động thanh niên. [index.html](./index.html) · [styles.css](./styles.css)
- Đổi giờ sinh hoạt Chủ nhật thành 13:30–16:30. Máy chủ cập nhật các mục lịch mẫu cũ lúc khởi động. Lịch có chấm đỏ và tự cập nhật khi Admin thêm sự kiện. [server.py](./server.py) · [app.js](./app.js)
- Phiên đăng nhập 1 giờ, gắn với IP. Lần đăng nhập mới hủy phiên cũ. Đăng ký bằng ngày sinh, tự xếp ngành, Huynh trưởng đủ 18 tuổi chờ Admin duyệt và tạm dùng quyền Đoàn sinh. [server.py](./server.py) · [schema.sql](./schema.sql)
- Điểm danh, xin nghỉ có lý do, theo dõi hôm nay và lịch từng đoàn sinh. Danh sách có ảnh đại diện chữ cái và xuất Excel từng người hoặc tất cả, với trạng thái Có, Vắng, Vắng0. [member_features.py](./member_features.py) · [member_features.js](./member_features.js)
- Thông báo có số chưa đọc, hộp thư có nút Bỏ qua và Huynh trưởng được đăng tin. Đã tích hợp luồng Gmail và đặt lại mật khẩu qua Gmail xác minh. [index.html](./index.html) · [member_features.py](./member_features.py) · [member_features.js](./member_features.js)
- Kiểm tra tính toàn vẹn SQLite, cột hồ sơ và IP phiên đăng nhập, cùng giờ lịch mẫu Chủ nhật 13:30–16:30.
- Kiểm thử trên cơ sở dữ liệu riêng. Hai cửa sổ Chrome ở 390 px và 1366 px cùng hiện sự kiện Admin vừa thêm. Phiên đăng nhập bị từ chối khi gửi lại từ địa chỉ loopback khác. Microsoft Excel mở được tệp điểm danh xuất thử.

## Bước tiếp theo
- Đặt GDPT_ADMIN_PASSWORD cho tài khoản Admin mẫu khi cần duyệt quyền. Cấu hình GDPT_GOOGLE_CLIENT_ID, GDPT_GOOGLE_CLIENT_SECRET và GDPT_GOOGLE_REDIRECT_URI để chạy Gmail.
- Sau khi có URL triển khai và cấu hình Google, kiểm thử từ hai IP trên mạng thật và chạy đăng nhập, đăng ký, khôi phục qua Google.

## Chạy bản thử trên GitHub Pages

1. Đưa `index.html`, `styles.css`, `app.js`, `member_features.js`, `pages-auth.js` và thư mục `assets/` vào thư mục gốc repo. Giữ `.gitignore` nếu dùng Git. Khi tải tệp qua trình duyệt GitHub, chỉ chọn các tệp trên. Giữ `gdpt_giacvien.db` và `.env` ngoài repo công khai.
2. Trong repo, mở **Settings → Pages**, chọn **Deploy from a branch**, chọn nhánh đang chứa tệp và thư mục **/ (root)**, rồi bấm **Save**. Mở link HTTPS `github.io` sau khi Pages báo đã triển khai.
3. Mở **Đăng nhập** và thử số `0900000000` với mật khẩu `GDPT-demo-2026`. Sau đó đăng xuất, mở tab **Đăng ký sinh hoạt**, nhập thông tin giả và một mật khẩu thử mới, rồi đăng xuất và đăng nhập lại bằng số vừa đăng ký.

Chế độ thử tự bật trên tên miền `github.io`. Tài khoản mới chỉ dùng được trong trình duyệt và trên URL đã đăng ký. Gmail, hồ sơ thành viên, quản trị và các tính năng cần dữ liệu máy chủ vẫn yêu cầu backend Python.

## Triển khai từ một repo GitHub

1. Đưa mã nguồn lên một repo GitHub. Giữ tệp SQLite và các khóa môi trường trên máy chủ. Nếu tệp cơ sở dữ liệu từng được commit, kiểm tra cả lịch sử Git và các bản đã phát hành vì `.gitignore` chỉ áp dụng cho tệp chưa được theo dõi.
2. Kết nối repo với một hosting chạy Python có ổ đĩa lưu lâu dài. Chạy `python server.py`, cho phép truy cập qua HTTPS, đặt `GDPT_HOST=0.0.0.0` và dùng cổng `PORT` của hosting. Đặt `GDPT_SECURE_COOKIES=1` trên HTTPS.
3. Đặt `GDPT_DB_PATH` thành đường dẫn tuyệt đối đến tệp SQLite trên ổ đĩa lâu dài, ở ngoài thư mục mã nguồn. Thư mục cha phải tồn tại và cho phép ghi. Để giữ tài khoản hiện có, chuyển bản sao lưu SQLite lên ổ đĩa đó trước khi khởi động. Máy chủ tự tạo cơ sở dữ liệu nếu tệp chưa tồn tại.
4. Dùng URL HTTPS của hosting làm địa chỉ website. Máy chủ phục vụ cả giao diện và `/api/` tại địa chỉ này. GitHub Pages chỉ có thể phục vụ phần giao diện tĩnh.

## Chờ tôi quyết định
- Chọn URL triển khai để chốt callback Google và cấu hình HTTPS.
- Chọn cách khôi phục cho tài khoản số điện thoại chưa có Gmail hoặc tài khoản cũ thiếu ngày sinh.

## Bẫy đã gặp
- Lệnh python mặc định trỏ tới alias WindowsApps và không chạy trong phiên này. Bản dùng được là C:/Users/Windows/AppData/Local/Python/bin/python.exe.
- Sandbox chặn kết nối HTTP loopback với WinError 10013. Đã kiểm tra qua trình xử lý yêu cầu và SQLite trong bộ nhớ, gồm đổi IP, hết hạn, phân quyền, thông báo, Excel và lịch. OAuth được mô phỏng.
- Mật khẩu mẫu mặc định bị tắt. GDPT_ALLOW_DEMO=1 chỉ dùng khi kiểm thử. GDPT_ADMIN_PASSWORD cần ít nhất 12 ký tự.
- IP hiện lấy từ kết nối tới máy chủ. Nếu dùng reverse proxy, cần xác minh IP khách trước khi thử ràng buộc IP.
- Đăng ký qua số điện thoại không có ô mật khẩu. Người dùng cần thiết lập mật khẩu lần đầu trong phiên vừa đăng ký. Khôi phục cần xác minh Gmail và khớp dữ liệu hồ sơ.
