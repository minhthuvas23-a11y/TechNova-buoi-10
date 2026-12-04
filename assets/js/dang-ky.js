"use strict";
const registerForm = document.getElementById("register-form");
registerForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const password = document.getElementById("reg-password").value;
  const confirm = document.getElementById("reg-confirm-password").value;
  if (name.length < 2 || name.length > 60) return showAccountMessage("Họ tên cần từ 2 đến 60 ký tự.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 100) return showAccountMessage("Nhập email hợp lệ.");
  if (password.trim().length < 6 || password.length > 72) return showAccountMessage("Mật khẩu cần từ 6 đến 72 ký tự, không chỉ gồm dấu cách.");
  if (password !== confirm) return showAccountMessage("Mật khẩu xác nhận chưa khớp.");
  const users = readUsers();
  if (users.some(user => user.email.trim().toLowerCase() === email)) return showAccountMessage("Email này đã đăng ký.");
  try {
    // Đây là tài khoản thực hành localStorage, không dùng mật khẩu thật.
    users.push({ name, email, password });
    Store.write("shop_users", users);
    showAccountMessage("Đăng ký thành công. Đang chuyển tới đăng nhập...", "success");
    registerForm.querySelector('button[type="submit"]').disabled = true;
    setTimeout(() => { location.href = "dang-nhap.html"; }, 800);
  } catch (error) { showAccountMessage(error.message); }
});
