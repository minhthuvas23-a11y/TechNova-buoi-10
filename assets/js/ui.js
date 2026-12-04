"use strict";

// Khung card dùng lại ở trang chủ, danh sách và sản phẩm liên quan.
function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

// BƯỚC 4: Một object -> một card. Dùng textContent cho nội dung từ API.
// cloneNode sao chép khung <template> mà không cần ghép dữ liệu vào innerHTML.
function createProductCard(product) {
  const card = document.querySelector("#product-card-template").content.cloneNode(true);
  const image = card.querySelector("img");
  image.src = product.thumbnail || "assets/images/headphones.svg";
  image.alt = product.title;
  image.addEventListener("error", () => {
    image.src = "assets/images/headphones.svg";
  }, { once: true });

  card.querySelector(".product-brand").textContent = product.brand || "Phụ kiện điện tử";
  card.querySelector(".product-title").textContent = product.title;
  card.querySelector(".product-price").textContent = formatPrice(product.price);
  card.querySelector(".product-description").textContent = product.description || "Chưa có mô tả.";
  card.querySelector(".product-stock").textContent = product.stock > 0 ? `Còn ${product.stock} sản phẩm` : "Hết hàng";

  // Giữ ID trên card để học sinh dùng khi thêm trang chi tiết hoặc giỏ hàng.
  card.querySelector(".product-item").dataset.id = product.id;
  // Trang chi tiết đọc ID này và gọi GET /products/{id}.
  let detailLink = card.querySelector(".product-detail-link");
  detailLink.href = `product-detail.html?id=${product.id}`;
  return card;
}

