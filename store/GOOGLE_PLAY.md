# Nội dung đăng Google Play: Bác Sĩ Cà Phê

Bản nháp để dán vào Google Play Console. Những chỗ `[...]` cần bạn điền hoặc xác nhận.

## Thông tin app

- **Tên app:** Bác Sĩ Cà Phê
- **Tên gói:** `vn.basicaphe.app`
- **Danh mục:** Công cụ (hoặc Năng suất)
- **Loại:** Ứng dụng, miễn phí
- **Ngôn ngữ mặc định:** Tiếng Việt

## Mô tả ngắn (tối đa 80 ký tự)

Chụp lá cà phê tại vườn, biết ngay lá khỏe hay đang bị bệnh gì.

## Mô tả đầy đủ

Bác Sĩ Cà Phê giúp bà con trồng cà phê kiểm tra bệnh trên lá ngay tại vườn.

Cách dùng rất đơn giản:
1. Đứng trong vườn cà phê của mình.
2. Chờ ô định vị chuyển màu xanh.
3. Đặt lá vào khung và bấm chụp.

Ứng dụng sẽ cho biết:
- Lá khỏe hay đang có dấu hiệu bệnh: gỉ sắt, nấm hồng, thán thư, đốm lá Phoma, sâu vẽ bùa, rệp sáp, hoặc nghi ngờ tuyến trùng.
- Cách kiểm tra lại trên cây để chắc chắn hơn.
- Lời khuyên nên làm gì tiếp theo.
- Khi hình ảnh chưa đủ rõ, ứng dụng nêu cả hai khả năng và nhắc kiểm tra thêm.

Các tiện ích khác:
- Xem lại lịch sử các lần chụp.
- Tra cứu dấu hiệu và lời khuyên cho 8 loại.
- Xem thời tiết nơi bạn đang đứng.

Chữ to, nút lớn, dễ dùng với người lớn tuổi.

Ứng dụng dùng tài khoản do hệ thống KTCFS cấp cho nông hộ, hợp tác xã và cán bộ xã. Kết quả chỉ mang tính tham khảo; hãy liên hệ cán bộ khuyến nông xã trước khi dùng thuốc bảo vệ thực vật.

## Hình ảnh cần chuẩn bị

| Loại | Yêu cầu | Ghi chú |
| :--- | :--- | :--- |
| Biểu tượng | 512×512 PNG | Xuất từ `assets/images/icon.png` (hiện 1024×1024) |
| Ảnh bìa | 1024×500 | Cần thiết kế thêm |
| Ảnh chụp màn hình | Tối thiểu 2 tấm | Đăng nhập, Trang chủ, Chụp lá, Kết quả, Lịch sử |

## Quyền truy cập ứng dụng (App access)

Chọn: **Một số chức năng bị hạn chế**, rồi cung cấp hướng dẫn cho người duyệt:

> Ứng dụng yêu cầu tài khoản KTCFS.
> Số điện thoại: [tài khoản dành cho Google duyệt]
> Mật khẩu: [mật khẩu]
>
> Chức năng chụp lá chỉ gửi được khi vị trí nằm trong ranh giới vườn đã đăng ký, nếu không ứng dụng sẽ báo "Vị trí chụp không nằm trong vườn của bạn". Đây là quy tắc nghiệp vụ. Video demo toàn bộ luồng: [link video].

Không dùng mật khẩu thật của người dân cho mục này.

## An toàn dữ liệu (Data safety)

Cần đối chiếu lại với KTCFS trước khi nộp. Dữ liệu ứng dụng gửi đi:

| Dữ liệu | Mục đích | Gửi tới | Bắt buộc |
| :--- | :--- | :--- | :--- |
| Số điện thoại hoặc email, mật khẩu | Đăng nhập | KTCFS | Có |
| Họ tên, xã, danh sách vườn | Hiển thị hồ sơ | Nhận từ KTCFS | Có |
| Vị trí chính xác | Xác nhận đứng trong vườn; ghi nơi phát hiện bệnh | KTCFS | Có khi chụp |
| Vị trí chính xác | Lấy thời tiết tại chỗ | WeatherAPI | Không |
| Ảnh chụp lá | Nhận diện bệnh, lưu lịch sử | KTCFS | Có khi chụp |

- Dữ liệu được mã hóa khi truyền (HTTPS) và khi lưu trên máy chủ.
- Dữ liệu lưu lâu dài, không tự động xóa theo thời gian; chỉ cán bộ xã xem được vị trí trên bản đồ của xã.
- Ứng dụng không chạy định vị ở chế độ nền và không có quảng cáo.
- Cách yêu cầu xóa dữ liệu và tài khoản: gửi email cho cán bộ xã, hoặc admin@shieldnet.asia để được chuyển tiếp.

## Các khai báo khác

- **Quảng cáo:** Không có.
- **Đối tượng:** Người lớn (18 tuổi trở lên).
- **Phân loại nội dung:** Trả lời bảng câu hỏi, app không có nội dung nhạy cảm.
- **Chính sách quyền riêng tư:** đăng công khai `store/privacy-policy.html` rồi dán đường link.

## Thứ tự phát hành với tài khoản cá nhân

1. **Thử nghiệm nội bộ:** tải file AAB lên để kiểm tra nhanh.
2. **Thử nghiệm kín:** nếu tài khoản tạo sau tháng 11/2023, cần ít nhất 12 người tham gia liên tục trong 14 ngày.
3. **Xin quyền phát hành chính thức**, rồi đăng bản chính thức.

## Trước khi phát hành chính thức

- Đổi các tài khoản thử sang tài khoản thật (tài khoản thử sẽ bị khóa khi phát hành).
- Thêm Google Maps key rồi build lại để bật tab Bản đồ.
