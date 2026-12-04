"use strict";
// Hiện tài khoản đã đăng nhập; phiên chỉ chứa tên/email, không chứa mật khẩu.
const session = Store.read("current_user", null);
const accountLink = document.querySelector('.navbar a[href="dang-nhap.html"]');
if (accountLink && session && typeof session.name === "string" && typeof session.email === "string") {
  accountLink.textContent = session.name + " · Đăng xuất";
  accountLink.href = "#";
  accountLink.addEventListener("click", event => {
    event.preventDefault();
    try { localStorage.removeItem("current_user"); location.reload(); }
    catch { accountLink.textContent = "Không thể đăng xuất. Hãy cho phép lưu trữ."; }
  });
}
