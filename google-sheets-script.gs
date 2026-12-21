/**
 * Google Apps Script — Nhận đơn hàng từ website kicashop và lưu vào Google Sheets.
 *
 * CÁCH CÀI ĐẶT (3 phút):
 * 1. Tạo 1 file Google Sheets mới (đặt tên ví dụ: "Don hang kicashop").
 * 2. Vào menu: Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Xóa hết code mặc định, dán toàn bộ đoạn code này vào và bấm Lưu (Ctrl + S).
 * 4. Bấm nút "Triển khai" (Deploy) -> "Tùy chọn triển khai mới" (New deployment).
 * 5. Chọn loại: "Ứng dụng web" (Web app):
 *    - Thực thi dưới tư cách (Execute as): Tôi (Me)
 *    - Người có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 * 6. Bấm "Triển khai" (Deploy), cấp quyền cho tài khoản Google của bạn.
 * 7. Copy đường dẫn Web App (dạng https://script.google.com/macros/s/.../exec)
 *    và dán vào mục `googleSheetsWebAppUrl` trong file `config.js`.
 */

const SHEET_NAME = "DonHang";

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      "Mã đơn",
      "Thời gian",
      "Tên khách hàng",
      "Số điện thoại",
      "Địa chỉ",
      "Chi tiết sản phẩm",
      "Tổng số chai",
      "Tổng tiền (VNĐ)",
      "Giao hàng",
      "Ghi chú",
      "Trạng thái"
    ]);
    sheet.getRange(1, 1, 1, 11).setFontWeight("bold").setBackground("#EEF2EC");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const order = JSON.parse(raw);

    const itemsText = Array.isArray(order.items)
      ? order.items.map(function (i) {
          return i.name + " x" + i.qty + " (" + i.subtotal + "đ)";
        }).join(" | ")
      : "";

    const sheet = getOrCreateSheet();
    sheet.appendRow([
      order.orderCode || "",
      order.createdAt || new Date().toLocaleString("vi-VN"),
      order.customerName || "",
      "'" + (order.customerPhone || ""),
      order.customerAddress || "",
      itemsText,
      order.totalBottles || 0,
      order.totalPrice || 0,
      order.shippingNote || "",
      order.customerNote || "",
      "Mới đặt"
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, orderCode: order.orderCode || "" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput("kicashop Order Webhook đang hoạt động.")
    .setMimeType(ContentService.MimeType.TEXT);
}
