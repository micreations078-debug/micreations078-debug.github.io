const phone = "94702608078";
let language = "en";
const langBtn = document.getElementById("langBtn");
function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.querySelectorAll("[data-en][data-si]").forEach(el => {
    el.innerHTML = el.dataset[next];
  });
  langBtn.textContent = next === "en" ? "සිංහල" : "English";
}
langBtn.addEventListener("click", () => setLanguage(language === "en" ? "si" : "en"));
document.getElementById("menuBtn").addEventListener("click", () => document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a => a.addEventListener("click", () => document.getElementById("nav").classList.remove("open")));
document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll(".product").forEach(card => card.hidden = btn.dataset.filter !== "all" && card.dataset.category !== btn.dataset.filter);
}));
let count = 0;
document.querySelectorAll(".order").forEach(btn => btn.addEventListener("click", () => {
  const item = btn.dataset.item;
  const msg = `Hello MI Creations! I would like to order / ask about: ${item}. Please share the details.`;
  count++;
  document.getElementById("cartCount").textContent = count;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
}));
document.getElementById("year").textContent = new Date().getFullYear();
