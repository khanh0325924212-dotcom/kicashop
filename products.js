/**
 * Danh mục và sản phẩm của kicashop.
 * Muốn thêm sản phẩm mới (vd: Nước nha đam, Đậu hũ Singapore, Nước hoa, Nhang...),
 * bạn chỉ cần thêm một mục mới vào mảng CATEGORIES và PRODUCTS bên dưới.
 */
window.SHOP_CATEGORIES = [
  { id: "all", label: "Tất cả" },
  { id: "chai-le", label: "Chai lẻ 330ml" },
  { id: "combo", label: "Combo tiết kiệm" },
  { id: "thao-moc-khac", label: "Món giải nhiệt khác" }
];

window.SHOP_PRODUCTS = [
  {
    id: "sam-bong-cuc-mia-lau",
    name: "Nước Sâm Bông Cúc Mía Lau",
    category: "chai-le",
    unit: "Chai 330ml",
    bottleCount: 1,
    price: 10000,
    badge: "Bán chạy",
    shortDesc: "Thanh mát, thơm dịu bông cúc trắng và mía lau tươi, ngọt nhẹ tự nhiên.",
    ingredients: "Bông cúc trắng, mía lau tươi, rễ tranh, lá dứa, đường phèn tinh khiết.",
    storage: "Ngon hơn khi uống lạnh. Bảo quản ngăn mát tủ lạnh trong 3 ngày.",
    image: "images/sam-bong-cuc.jpg"
  },
  {
    id: "sam-la-han-hat-chia",
    name: "Nước Sâm La Hán Quả Hạt Chia",
    category: "chai-le",
    unit: "Chai 330ml",
    bottleCount: 1,
    price: 10000,
    badge: "Ít ngọt",
    shortDesc: "Vị ngọt thanh từ quả la hán kết hợp hạt chia giòn nhẹ, dịu cổ họng.",
    ingredients: "Quả la hán khô, hạt chia Úc, rễ tranh, bông cúc, nước lọc tinh khiết.",
    storage: "Lắc đều trước khi uống để hạt chia hòa đều. Bảo quản ngăn mát 3 ngày.",
    image: "images/sam-la-han.jpg"
  },
  {
    id: "sam-rong-bien-nhan-nhuc",
    name: "Nước Sâm Rong Biển Nhãn Nhục",
    category: "chai-le",
    unit: "Chai 330ml",
    bottleCount: 1,
    price: 10000,
    badge: "Mát gan",
    shortDesc: "Rong biển giòn sần sật, nhãn nhục thơm ngọt, giải nhiệt tức thì ngày nắng.",
    ingredients: "Rong biển sợi, nhãn nhục loại 1, lá dứa, đường phèn kết tinh.",
    storage: "Dùng ngon nhất trong vòng 48 giờ khi giữ lạnh ở 2–5°C.",
    image: "images/sam-rong-bien.jpg"
  },
  {
    id: "combo-5-chai-du-vi",
    name: "Combo 5 Chai Nước Sâm Đủ Vị",
    category: "combo",
    unit: "Set 5 chai × 330ml",
    bottleCount: 5,
    price: 50000,
    badge: "Freeship 3km",
    shortDesc: "Trọn bộ 3 vị bán chạy nhất (có thể ghi chú chọn vị riêng khi đặt).",
    ingredients: "Gồm 2 Bông Cúc Mía Lau, 2 La Hán Hạt Chia, 1 Rong Biển Nhãn Nhục (đổi vị tự do).",
    storage: "Giao ướp lạnh tận nơi. Tiện trữ tủ lạnh dùng dần cho cả gia đình hoặc văn phòng.",
    image: "images/combo-5-chai.jpg"
  },
  {
    id: "combo-10-chai-gia-dinh",
    name: "Combo 10 Chai Trữ Mát Cả Tuần",
    category: "combo",
    unit: "Set 10 chai × 330ml",
    bottleCount: 10,
    price: 95000,
    badge: "Tiết kiệm 5.000đ",
    shortDesc: "Lựa chọn kinh tế cho gia đình hoặc nhóm đồng nghiệp gom đơn buổi trưa.",
    ingredients: "Tự chọn tỷ lệ các vị nước sâm thảo mộc nấu mới trong ngày.",
    storage: "Đóng chai sạch sẽ, giao kèm túi giữ nhiệt mát lạnh trong khu vực.",
    image: "images/hero-nuoc-sam.jpg"
  },
  {
    id: "nuoc-nha-dam-duong-phen",
    name: "Nước Nha Đam Đường Phèn Lá Dứa",
    category: "thao-moc-khac",
    unit: "Chai 330ml",
    bottleCount: 1,
    price: 12000,
    badge: "Mới",
    shortDesc: "Thịt nha đam tươi cắt hạt lựu giòn sần sật, thanh ngọt mùi lá dứa.",
    ingredients: "Nha đam tươi sơ chế sạch nhớt, lá dứa tươi, đường phèn, nước tinh khiết.",
    storage: "Bảo quản lạnh, dùng ngon nhất trong 2 ngày kể từ khi nhận hàng.",
    image: "images/bep-nau-thu-cong.jpg"
  }
];
