"use strict";
const cartBody = document.getElementById("cart-items");
const cartStatus = document.getElementById("cart-status");
const cartRetry = document.getElementById("cart-retry");
let cartLoading = false;
async function loadCart() {
  if (cartLoading) return;
  document.getElementById("checkout-link").hidden = true;
  cartLoading = true; cartRetry.hidden = true;
  cartStatus.textContent = "Đang lấy sản phẩm từ API...";
  cartBody.replaceChildren(); document.getElementById("subtotal").textContent = "—";
  try {
    const rows = Cart.read();
    // Một sản phẩm lỗi vẫn hiện dòng riêng, không tự xóa dữ liệu giỏ.
    const results = await Promise.allSettled(rows.map(row => fetchProductById(row.id)));
    let total = 0; let issue = false;
    rows.forEach((row, index) => {
      const result = results[index];
      const tr = document.createElement("tr");
      const product = result.status === "fulfilled" ? result.value : null;
      tr.innerHTML = '<td><a class="cart-product"></a><p class="small text-danger mb-0"></p></td><td class="price"></td><td><input class="form-control cart-quantity" type="number" min="1" step="1" aria-label="Số lượng"><button type="button" class="btn btn-sm btn-outline-primary mt-2 update">Cập nhật</button></td><td class="line-total"></td><td><button type="button" class="btn btn-sm btn-outline-danger remove">Xóa</button></td>';
      // innerHTML ở trên chỉ chứa khung cố định. Dữ liệu API điền bằng textContent.
      const link = tr.querySelector("a");
      link.textContent = product?.title || "Sản phẩm #" + row.id;
      link.href = "product-detail.html?id=" + row.id;
      if (product) {
        const photo = document.createElement("img");
        photo.className = "cart-thumb me-3";
        photo.alt = product.title;
        photo.src = product.thumbnail || "assets/images/product-placeholder.svg";
        photo.onerror = () => { photo.onerror = null; photo.src = "assets/images/product-placeholder.svg"; };
        link.prepend(photo);
      }
      const input = tr.querySelector("input"); input.value = row.quantity;
      const feedback = tr.querySelector("p");
      let valid = false;
      if (product) {
        input.max = product.stock;
        tr.querySelector(".price").textContent = formatPrice(product.price);
        try { Cart.validate(row.quantity, product.stock); valid = true; }
        catch (error) { feedback.textContent = error.message; }
      } else {
        feedback.textContent = "Không tải được sản phẩm. Thử lại hoặc xóa khỏi giỏ.";
        input.disabled = true; tr.querySelector(".update").disabled = true;
      }
      if (valid) { total += product.price * row.quantity; tr.querySelector(".line-total").textContent = formatPrice(product.price * row.quantity); }
      else { issue = true; tr.querySelector(".line-total").textContent = "—"; }
      tr.querySelector(".update").addEventListener("click", () => {
        try {
          const quantity = Number(input.value);
          Cart.validate(quantity, product.stock);
          const latest = Cart.read(); const item = latest.find(item => item.id === row.id);
          if (!item) throw new Error("Sản phẩm đã được xóa ở trang khác. Hãy tải lại giỏ.");
          item.quantity = quantity; Cart.save(latest); loadCart();
        } catch (error) { feedback.textContent = error.message; }
      });
      tr.querySelector(".remove").addEventListener("click", () => {
        try { Cart.save(Cart.read().filter(item => item.id !== row.id)); loadCart(); }
        catch (error) { feedback.textContent = error.message; }
      });
      cartBody.append(tr);
    });
    document.getElementById("subtotal").textContent = formatPrice(total);
    cartStatus.textContent = !rows.length ? "Giỏ hàng đang trống." : issue ? "Một số sản phẩm chưa hợp lệ, chưa cộng vào tạm tính." : "Đã tải " + rows.length + " sản phẩm trong giỏ.";
    cartRetry.hidden = !issue;
    document.getElementById("checkout-link").hidden = !rows.length || issue;
  } catch (error) { cartStatus.textContent = error.message; cartRetry.hidden = false; }
  finally { cartLoading = false; }
}
cartRetry.addEventListener("click", loadCart);
window.addEventListener("storage", loadCart);
loadCart();
