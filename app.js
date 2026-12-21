(() => {
  const CONFIG = window.SHOP_CONFIG || {};
  const CATEGORIES = window.SHOP_CATEGORIES || [];
  const PRODUCTS = window.SHOP_PRODUCTS || [];
  const STORAGE_KEY = "kicashop_cart_v1";

  const state = {
    category: "all",
    search: "",
    cart: loadCart(),
    lastOrderText: ""
  };

  // DOM elements
  const categoryTabsEl = document.getElementById("categoryTabs");
  const productGridEl = document.getElementById("productGrid");
  const searchInputEl = document.getElementById("searchInput");

  const headerCartCountEl = document.getElementById("headerCartCount");
  const mobileCartBarEl = document.getElementById("mobileCartBar");
  const mobileCartCountEl = document.getElementById("mobileCartCount");
  const mobileCartTotalEl = document.getElementById("mobileCartTotal");

  const cartDrawerEl = document.getElementById("cartDrawer");
  const cartItemsEl = document.getElementById("cartItemsContainer");
  const freeshipBannerEl = document.getElementById("freeshipBanner");
  const checkoutFormEl = document.getElementById("checkoutForm");
  const summaryBottleCountEl = document.getElementById("summaryBottleCount");
  const summaryShippingEl = document.getElementById("summaryShipping");
  const summaryTotalPriceEl = document.getElementById("summaryTotalPrice");
  const submitOrderBtnEl = document.getElementById("submitOrderBtn");

  const productModalEl = document.getElementById("productModal");
  const productModalBodyEl = document.getElementById("productModalBody");

  const successModalEl = document.getElementById("successModal");
  const successOrderCodeEl = document.getElementById("successOrderCode");
  const successStatusMsgEl = document.getElementById("successStatusMsg");
  const successOrderTextEl = document.getElementById("successOrderText");
  const successZaloBtnEl = document.getElementById("successZaloBtn");

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function formatVND(amount) {
    return new Intl.NumberFormat("vi-VN").format(amount) + "đ";
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      // Bỏ qua nếu trình duyệt chặn localStorage
    }
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  function getCartEntries() {
    return Object.entries(state.cart)
      .map(([id, qty]) => {
        const product = PRODUCTS.find((p) => p.id === id);
        return product && qty > 0 ? { product, qty } : null;
      })
      .filter(Boolean);
  }

  function getCartMetrics() {
    const entries = getCartEntries();
    let totalItems = 0;
    let totalBottles = 0;
    let totalPrice = 0;
    for (const { product, qty } of entries) {
      totalItems += qty;
      totalBottles += (product.bottleCount || 1) * qty;
      totalPrice += product.price * qty;
    }
    return { entries, totalItems, totalBottles, totalPrice };
  }

  function updateQty(productId, delta) {
    const current = state.cart[productId] || 0;
    const next = current + delta;
    if (next <= 0) {
      delete state.cart[productId];
    } else {
      state.cart[productId] = next;
    }
    saveCart();
    renderProducts();
    renderCart();
  }

  function renderCategories() {
    categoryTabsEl.innerHTML = CATEGORIES.map(
      (cat) => `
      <button
        type="button"
        role="tab"
        aria-selected="${state.category === cat.id}"
        class="tab-btn ${state.category === cat.id ? "is-active" : ""}"
        data-category="${cat.id}"
      >
        ${cat.label}
      </button>
    `
    ).join("");
  }

  function getFilteredProducts() {
    const keyword = state.search.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchCategory = state.category === "all" || p.category === state.category;
      const matchKeyword =
        !keyword ||
        p.name.toLowerCase().includes(keyword) ||
        p.shortDesc.toLowerCase().includes(keyword) ||
        p.ingredients.toLowerCase().includes(keyword);
      return matchCategory && matchKeyword;
    });
  }

  function renderProducts() {
    const list = getFilteredProducts();
    if (list.length === 0) {
      productGridEl.innerHTML = `
        <div class="empty-state">
          <p>Không tìm thấy món phù hợp với từ khóa "${escapeHtml(state.search)}".</p>
          <button type="button" class="btn btn-ghost" id="resetFilterBtn">Xem tất cả thực đơn</button>
        </div>
      `;
      const resetBtn = document.getElementById("resetFilterBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.category = "all";
          state.search = "";
          searchInputEl.value = "";
          renderCategories();
          renderProducts();
        });
      }
      return;
    }

    productGridEl.innerHTML = list
      .map((product) => {
        const qty = state.cart[product.id] || 0;
        const actionHtml =
          qty === 0
            ? `<button type="button" class="add-btn" data-action="add" data-id="${product.id}">+ Thêm vào giỏ</button>`
            : `
              <div class="qty-control" aria-label="Số lượng ${escapeHtml(product.name)}">
                <button type="button" class="qty-btn" data-action="dec" data-id="${product.id}" aria-label="Giảm 1">−</button>
                <span class="qty-value">${qty}</span>
                <button type="button" class="qty-btn" data-action="inc" data-id="${product.id}" aria-label="Tăng 1">+</button>
              </div>
            `;

        return `
          <article class="product-card">
            <button type="button" class="product-image-btn" data-action="detail" data-id="${product.id}" aria-label="Xem chi tiết ${escapeHtml(product.name)}">
              <img src="${product.image}" alt="${escapeHtml(product.name)}" width="864" height="1152" loading="lazy">
              ${product.badge ? `<span class="product-badge">${escapeHtml(product.badge)}</span>` : ""}
            </button>
            <div class="product-meta">
              <button type="button" class="product-title-btn" data-action="detail" data-id="${product.id}">
                ${escapeHtml(product.name)}
              </button>
              <span class="product-price">${formatVND(product.price)}</span>
            </div>
            <p class="product-unit">${escapeHtml(product.unit)}</p>
            <p class="product-desc">${escapeHtml(product.shortDesc)}</p>
            <div class="product-action">${actionHtml}</div>
          </article>
        `;
      })
      .join("");
  }

  function renderCart() {
    const { entries, totalItems, totalBottles, totalPrice } = getCartMetrics();
    const threshold = CONFIG.freeShipThresholdBottles || 5;

    headerCartCountEl.textContent = String(totalItems);
    mobileCartCountEl.textContent = String(totalItems);
    mobileCartTotalEl.textContent = formatVND(totalPrice);
    mobileCartBarEl.hidden = totalItems === 0;
    document.body.classList.toggle("has-cart", totalItems > 0);

    // Freeship banner
    if (totalBottles === 0) {
      freeshipBannerEl.textContent = `Chọn từ ${threshold} chai để được miễn phí giao hàng 3km.`;
      freeshipBannerEl.classList.remove("is-unlocked");
    } else if (totalBottles < threshold) {
      const remaining = threshold - totalBottles;
      freeshipBannerEl.textContent = `Thêm ${remaining} chai nữa để được miễn phí giao hàng 3km.`;
      freeshipBannerEl.classList.remove("is-unlocked");
    } else {
      freeshipBannerEl.textContent = `Đơn của bạn (${totalBottles} chai) đã đủ điều kiện Freeship 3km.`;
      freeshipBannerEl.classList.add("is-unlocked");
    }

    if (entries.length === 0) {
      cartItemsEl.innerHTML = `
        <div class="cart-empty">
          <p>Giỏ hàng đang trống.</p>
          <p>Hãy chọn vài chai nước sâm mát lạnh từ thực đơn nhé.</p>
        </div>
      `;
      checkoutFormEl.hidden = true;
      return;
    }

    cartItemsEl.innerHTML = entries
      .map(
        ({ product, qty }) => `
        <div class="cart-item">
          <img src="${product.image}" alt="${escapeHtml(product.name)}" width="64" height="82">
          <div>
            <div class="cart-item-head">
              <span class="cart-item-name">${escapeHtml(product.name)}</span>
              <button type="button" class="cart-remove-btn" data-cart-action="remove" data-id="${product.id}">Xóa</button>
            </div>
            <div class="cart-item-unit">${escapeHtml(product.unit)} · ${formatVND(product.price)}</div>
            <div class="cart-item-foot">
              <div class="qty-control cart-qty">
                <button type="button" class="qty-btn" data-cart-action="dec" data-id="${product.id}" aria-label="Giảm 1">−</button>
                <span class="qty-value">${qty}</span>
                <button type="button" class="qty-btn" data-cart-action="inc" data-id="${product.id}" aria-label="Tăng 1">+</button>
              </div>
              <span class="cart-item-subtotal">${formatVND(product.price * qty)}</span>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    summaryBottleCountEl.textContent = `${totalBottles} chai`;
    summaryShippingEl.textContent =
      totalBottles >= threshold ? "Miễn phí (trong 3km)" : "Báo phí khi xác nhận";
    summaryTotalPriceEl.textContent = formatVND(totalPrice);
    checkoutFormEl.hidden = false;
  }

  function openProductDetail(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    productModalBodyEl.innerHTML = `
      <div class="modal-product-grid">
        <div class="modal-product-img">
          <img src="${product.image}" alt="${escapeHtml(product.name)}" width="864" height="1152">
        </div>
        <div class="modal-product-info">
          <h2 id="modalTitle">${escapeHtml(product.name)}</h2>
          <div class="modal-price">${formatVND(product.price)} <span style="font-size:13px;font-weight:400;color:var(--ink-muted)">/ ${escapeHtml(product.unit)}</span></div>
          <p style="margin:0;color:var(--ink-muted);font-size:14.5px">${escapeHtml(product.shortDesc)}</p>
          <div class="modal-detail-block">
            <strong>Thành phần</strong>
            <span>${escapeHtml(product.ingredients)}</span>
          </div>
          <div class="modal-detail-block">
            <strong>Bảo quản</strong>
            <span>${escapeHtml(product.storage)}</span>
          </div>
          <button type="button" class="btn btn-primary btn-full" id="modalAddBtn" data-id="${product.id}" style="margin-top:auto">
            Thêm vào giỏ hàng
          </button>
        </div>
      </div>
    `;

    document.getElementById("modalAddBtn").addEventListener("click", () => {
      updateQty(product.id, 1);
      closeModal(productModalEl);
      showToast(`Đã thêm ${product.name}`);
    });

    openModal(productModalEl);
  }

  function openModal(el) {
    el.hidden = false;
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(el) {
    el.hidden = true;
    el.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function generateOrderCode() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const stamp = `${pad(now.getDate())}${pad(now.getMonth() + 1)}-${pad(now.getHours())}${pad(now.getMinutes())}`;
    const rand = Math.floor(10 + Math.random() * 90);
    return `KC-${stamp}${rand}`;
  }

  function buildOrderMessage(order) {
    const itemLines = order.items
      .map((i) => `• ${i.name} × ${i.qty} = ${formatVND(i.subtotal)}`)
      .join("\n");

    const lines = [
      `ĐƠN HÀNG MỚI — ${CONFIG.brandName || "kicashop"}`,
      `Mã đơn: ${order.orderCode}`,
      `--------------------`,
      itemLines,
      `--------------------`,
      `Tổng số lượng: ${order.totalBottles} chai`,
      `Tạm tính: ${formatVND(order.totalPrice)}`,
      `Giao hàng: ${order.shippingNote}`,
      `Khách hàng: ${order.customerName}`,
      `SĐT: ${order.customerPhone}`,
      `Địa chỉ: ${order.customerAddress}`
    ];

    if (order.customerNote) {
      lines.push(`Ghi chú: ${order.customerNote}`);
    }
    return lines.join("\n");
  }

  async function sendToGoogleSheets(order) {
    const url = (CONFIG.googleSheetsWebAppUrl || "").trim();
    if (!url) return { sent: false, reason: "not_configured" };

    try {
      await fetch(url, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(order)
      });
      return { sent: true };
    } catch {
      return { sent: false, reason: "network_error" };
    }
  }

  async function copyToClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback bên dưới
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Event bindings
  categoryTabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    renderCategories();
    renderProducts();
  });

  searchInputEl.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  productGridEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (action === "add") {
      updateQty(id, 1);
      const p = PRODUCTS.find((item) => item.id === id);
      if (p) showToast(`Đã thêm ${p.name}`);
    } else if (action === "inc") {
      updateQty(id, 1);
    } else if (action === "dec") {
      updateQty(id, -1);
    } else if (action === "detail") {
      openProductDetail(id);
    }
  });

  cartItemsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cart-action]");
    if (!btn) return;
    const { cartAction, id } = btn.dataset;
    if (cartAction === "inc") updateQty(id, 1);
    if (cartAction === "dec") updateQty(id, -1);
    if (cartAction === "remove") {
      delete state.cart[id];
      saveCart();
      renderProducts();
      renderCart();
    }
  });

  document.getElementById("openCartBtn").addEventListener("click", () => openModal(cartDrawerEl));
  document.getElementById("mobileCartBtn").addEventListener("click", () => openModal(cartDrawerEl));
  document.getElementById("closeCartBtn").addEventListener("click", () => closeModal(cartDrawerEl));
  document.getElementById("closeProductModal").addEventListener("click", () => closeModal(productModalEl));
  document.getElementById("closeSuccessModal").addEventListener("click", () => closeModal(successModalEl));

  [cartDrawerEl, productModalEl, successModalEl].forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      [cartDrawerEl, productModalEl, successModalEl].forEach((el) => {
        if (!el.hidden) closeModal(el);
      });
    }
  });

  checkoutFormEl.addEventListener("submit", async (e) => {
    e.preventDefault();
    const { entries, totalBottles, totalPrice } = getCartMetrics();
    if (entries.length === 0) return;

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const note = document.getElementById("customerNote").value.trim();

    if (!name || !phone || !address) {
      showToast("Vui lòng điền đủ tên, SĐT và địa chỉ.");
      return;
    }

    submitOrderBtnEl.disabled = true;
    submitOrderBtnEl.textContent = "Đang tạo đơn hàng...";

    const threshold = CONFIG.freeShipThresholdBottles || 5;
    const order = {
      orderCode: generateOrderCode(),
      createdAt: new Date().toLocaleString("vi-VN"),
      customerName: name,
      customerPhone: phone,
      customerAddress: address,
      customerNote: note,
      totalBottles,
      totalPrice,
      shippingNote: totalBottles >= threshold ? "Freeship 3km" : "Tính phí theo khu vực",
      items: entries.map(({ product, qty }) => ({
        id: product.id,
        name: product.name,
        unit: product.unit,
        qty,
        price: product.price,
        subtotal: product.price * qty
      }))
    };

    const orderText = buildOrderMessage(order);
    state.lastOrderText = orderText;

    const [sheetResult, copied] = await Promise.all([
      sendToGoogleSheets(order),
      copyToClipboard(orderText)
    ]);

    // Xóa giỏ hàng sau khi tạo đơn
    state.cart = {};
    saveCart();
    renderProducts();
    renderCart();
    checkoutFormEl.reset();

    submitOrderBtnEl.disabled = false;
    submitOrderBtnEl.textContent = "Đặt hàng & Mở Zalo gửi shop";

    closeModal(cartDrawerEl);

    successOrderCodeEl.textContent = `Mã đơn: ${order.orderCode}`;
    successOrderTextEl.textContent = orderText;
    successZaloBtnEl.href = CONFIG.zaloUrl || "https://zalo.me/0818616361";

    const parts = [];
    if (sheetResult.sent) parts.push("Đơn đã được lưu vào hệ thống của shop.");
    if (copied) {
      parts.push("Nội dung đơn đã được sao chép sẵn — bạn chỉ cần bấm mở Zalo và Dán (Paste) gửi cho shop.");
    } else {
      parts.push("Hãy bấm nút sao chép bên dưới rồi gửi qua Zalo cho shop xác nhận nhanh.");
    }
    successStatusMsgEl.textContent = parts.join(" ");

    openModal(successModalEl);
  });

  document.getElementById("copyOrderAgainBtn").addEventListener("click", async () => {
    if (!state.lastOrderText) return;
    const ok = await copyToClipboard(state.lastOrderText);
    showToast(ok ? "Đã sao chép nội dung đơn hàng" : "Không thể sao chép tự động");
  });

  // Áp dụng cấu hình từ config.js
  function applyConfig() {
    if (CONFIG.zaloUrl) {
      document.getElementById("heroZaloLink").href = CONFIG.zaloUrl;
      document.getElementById("deliveryZaloBtn").href = CONFIG.zaloUrl;
      successZaloBtnEl.href = CONFIG.zaloUrl;
    }
    if (CONFIG.phoneDisplay && CONFIG.phoneRaw) {
      document.getElementById("heroZaloLink").textContent = `Nhắn Zalo ${CONFIG.phoneDisplay}`;
      const phoneLink = document.getElementById("deliveryPhoneLink");
      phoneLink.textContent = CONFIG.phoneDisplay;
      phoneLink.href = `tel:${CONFIG.phoneRaw}`;
    }
    if (CONFIG.deliveryArea) {
      document.getElementById("deliveryAreaText").textContent = CONFIG.deliveryArea;
    }
    if (CONFIG.openHours) {
      document.getElementById("openHoursText").textContent = CONFIG.openHours;
    }
    document.getElementById("currentYear").textContent = String(new Date().getFullYear());
  }

  applyConfig();
  renderCategories();
  renderProducts();
  renderCart();
})();
