"use strict";
const featured = document.getElementById("featured-list");
const homeStatus = document.getElementById("home-status");
const homeRetry = document.getElementById("home-retry");
let homeLoading = false;
async function loadFeatured() {
  if (homeLoading) return;
  homeLoading = true; homeRetry.hidden = true; featured.setAttribute("aria-busy", "true");
  homeStatus.textContent = "Đang tải sản phẩm...";
  try {
    // Tái sử dụng API và card của danh sách, chỉ lấy bốn phần tử đầu để hiển thị.
    const items = (await fetchProducts()).slice(0, 4);
    featured.replaceChildren();
    items.forEach(product => featured.append(createProductCard(product)));
    homeStatus.textContent = items.length ? "" : "Chưa có sản phẩm.";
  } catch (error) { homeStatus.textContent = error.message; homeRetry.hidden = false; }
  finally { homeLoading = false; featured.setAttribute("aria-busy", "false"); }
}
homeRetry.addEventListener("click", loadFeatured);
loadFeatured();
