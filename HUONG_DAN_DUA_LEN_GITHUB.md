# Hướng dẫn đưa Website kicashop lên GitHub Pages (Miễn phí 100%)

Thư mục `kicashop-web` đã có đầy đủ mã nguồn web tĩnh. Bạn chỉ cần làm theo 2 phần ngắn dưới đây để chạy online và tự động lưu đơn hàng về Google Sheets.

---

## Phần 1: Đưa web lên GitHub Pages (Không cần biết code)

1. Đăng nhập tài khoản **GitHub** tại `https://github.com` (chưa có thì đăng ký miễn phí bằng Gmail).
2. Bấm dấu **+** góc trên bên phải → chọn **New repository**.
3. Đặt tên repository (ví dụ: `kicashop`), chọn **Public**, rồi bấm **Create repository**.
4. Ở màn hình tiếp theo, bấm dòng **uploading an existing file**.
5. Kéo thả toàn bộ các file và thư mục `images/` bên trong `d:\học antigravity\kicashop-web\` vào khung tải lên (không cần tải file `.gs` và `.md` này cũng được, nhưng tải lên cũng không sao).
6. Kéo xuống dưới bấm **Commit changes**.
7. Vào tab **Settings** → bên trái chọn **Pages**:
   - Mục **Branch**: chọn `main` và `/ (root)` → bấm **Save**.
8. Chờ 1–2 phút rồi tải lại trang **Settings → Pages**, GitHub sẽ hiện link website chính thức dạng:
   `https://<ten-github-cua-ban>.github.io/kicashop/`

> Mẹo: Nếu bạn đặt tên repository là `<ten-github-cua-ban>.github.io` thì link web sẽ siêu gọn: `https://<ten-github-cua-ban>.github.io/`.

---

## Phần 2: Kết nối lưu đơn tự động về Google Sheets (3 phút)

1. Mở [Google Sheets](https://sheets.new) để tạo một bảng tính mới (đặt tên: `Don hang kicashop`).
2. Trên thanh menu, chọn **Tiện ích mở rộng (Extensions)** → **Apps Script**.
3. Xóa hết code mặc định, copy toàn bộ nội dung trong file `google-sheets-script.gs` dán vào rồi bấm **Lưu (Ctrl + S)**.
4. Bấm nút xanh **Triển khai (Deploy)** → **Tùy chọn triển khai mới (New deployment)**.
5. Bấm biểu tượng bánh răng chọn **Ứng dụng web (Web app)**:
   - **Thực thi dưới tư cách (Execute as):** Tôi (Me)
   - **Người có quyền truy cập (Who has access):** Bất kỳ ai (Anyone)
6. Bấm **Triển khai (Deploy)** → cấp quyền cho tài khoản Google của bạn (nếu Google hiện cảnh báo "Ứng dụng chưa được xác minh", bấm **Nâng cao (Advanced)** → **Đi tới dự án...** → **Cho phép**).
7. Copy đường dẫn **Web app URL** (dạng `https://script.google.com/macros/s/.../exec`).
8. Mở file `config.js` (trên máy hoặc sửa trực tiếp trên GitHub), dán link đó vào dòng:
   ```js
   googleSheetsWebAppUrl: "DÁN_LINK_WEB_APP_VÀO_ĐÂY"
   ```
9. Lưu lại (**Commit changes**). Từ giờ mỗi khi khách bấm đặt hàng:
   - Đơn hàng tự ghi thẳng vào Google Sheets của bạn.
   - Nội dung đơn tự copy sẵn và hiện nút mở **Zalo 0818.616.361** để khách gửi tin nhắn chốt đơn ngay.

---

## Phần 3: Cách thêm sản phẩm mới sau này (Đậu hũ Singapore, Nước hoa, Nhang...)

Chỉ cần mở file `products.js`:
1. Thêm danh mục mới vào `SHOP_CATEGORIES` (ví dụ: `{ id: "dau-hu", label: "Đậu hũ Singapore" }`, `{ id: "nuoc-hoa", label: "Nước hoa" }`, `{ id: "nhang", label: "Nhang thảo mộc" }`).
2. Thêm ảnh sản phẩm vào thư mục `images/`.
3. Copy 1 khối sản phẩm trong `SHOP_PRODUCTS` rồi đổi tên, giá, mô tả và đường dẫn ảnh.
