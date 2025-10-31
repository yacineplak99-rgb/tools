// الوضع الليلي
const themeBtn = document.getElementById("themeToggle");
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
  });
}
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

// 🎨 تطبيق الإعدادات العامة
document.documentElement.style.setProperty('--accent', localStorage.getItem("accentColor") || '#0078ff');
document.body.style.fontSize = localStorage.getItem("fontSize") || '16px';
if ((localStorage.getItem("animations") || "on") === "off") {
  document.querySelectorAll('*').forEach(el => el.style.transition = 'none');
}
