/**
 * Cấu hình chung của cửa hàng — chỉ cần chỉnh sửa tại file này.
 */
window.SHOP_CONFIG = {
  brandName: "kicashop",
  tagline: "Nước sâm thảo mộc nấu thủ công",
  phoneDisplay: "0818.616.361",
  phoneRaw: "0818616361",
  zaloUrl: "https://zalo.me/0818616361",
  deliveryArea: "Bình Hưng Hòa, Bình Tân & Tân Phú (TP.HCM)",
  openHours: "07:00 – 21:00 mỗi ngày",

  // Ưu đãi miễn phí giao hàng
  freeShipThresholdBottles: 5,
  freeShipNote: "Miễn phí giao hàng 3km khi đặt từ 5 chai",

  /**
   * Dán đường dẫn Web App từ Google Apps Script vào đây để tự động lưu đơn về Google Sheets.
   * Xem hướng dẫn chi tiết trong file HUONG_DAN_DUA_LEN_GITHUB.md.
   * Khi để trống "", web vẫn đặt hàng và mở Zalo bình thường.
   */
  googleSheetsWebAppUrl: "https://script.google.com/macros/s/AKfycbxtYHcDH3jHbD48yFuPJjRKgvnDM4kGTPRrIvE8kxIu4l9xx_rfotO78TF3eX68E-7-/exec"
};
