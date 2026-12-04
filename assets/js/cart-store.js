"use strict";
// Giỏ chỉ giữ ID + quantity. Tên, ảnh, giá, tồn kho luôn đọc lại từ API.
const Cart = {
  key: "technova_cart",
  read() {
    const rows = Store.read(this.key, []);
    if (!Array.isArray(rows)) return [];
    const result = [];
    rows.forEach(row => {
      if (!row || !Number.isSafeInteger(row.id) || row.id < 1 ||
          !Number.isInteger(row.quantity) || row.quantity < 1 || row.quantity > 9999) return;
      const existing = result.find(item => item.id === row.id);
      if (existing) existing.quantity = Math.min(9999, existing.quantity + row.quantity);
      else result.push({ id: row.id, quantity: row.quantity });
    });
    return result;
  },
  save(rows) {
    Store.write(this.key, rows);
    this.badge();
    window.dispatchEvent(new Event("cart-updated"));
  },
  validate(quantity, stock) {
    // Number('') = 0, vẫn bị chặn; không dùng parseInt vì 1.5 sẽ thành 1.
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > stock) {
      throw new Error(stock > 0 ? "Số lượng phải là số nguyên từ 1 đến " + stock + "." : "Sản phẩm đã hết hàng.");
    }
  },
  add(product, quantity) {
    const rows = this.read();
    const existing = rows.find(row => row.id === product.id);
    this.validate(quantity, product.stock);
    this.validate(quantity + (existing?.quantity || 0), product.stock);
    if (existing) existing.quantity += quantity;
    else rows.push({ id: product.id, quantity });
    this.save(rows);
  },
  badge() {
    const total = this.read().reduce((sum, row) => sum + row.quantity, 0);
    document.querySelectorAll("#cart-count").forEach(el => { el.textContent = total; });
  }
};
window.addEventListener("storage", () => Cart.badge());
Cart.badge();
