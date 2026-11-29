const grid = document.getElementById("appGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
let activeCategory = "Semua";

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}
function renderApps() {
  const query = (searchInput?.value || "").trim().toLowerCase();
  const filtered = APPS.filter(app => {
    const categoryMatch = activeCategory === "Semua" || app.kategori.toLowerCase() === activeCategory.toLowerCase();
    const searchMatch = [app.nama, app.kategori, app.developer, app.deskripsi].join(" ").toLowerCase().includes(query);
    return categoryMatch && searchMatch;
  });
  grid.innerHTML = filtered.map((app, index) => {
    const realIndex = APPS.indexOf(app);
    return `<a class="app-card" href="detail.html?id=${realIndex}">
      <div class="app-icon-wrap"><img class="app-icon" src="${safeText(app.ikon)}" alt="Ikon ${safeText(app.nama)}" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'"><span class="icon-fallback">${safeText(app.nama.slice(0,1).toUpperCase())}</span></div>
      <div class="app-info"><span class="app-category">${safeText(app.kategori)}</span><h3>${safeText(app.nama)}</h3><p>${safeText(app.developer)}</p></div>
      <span class="card-arrow">↗</span>
    </a>`;
  }).join("");
  emptyState.classList.toggle("hidden", filtered.length !== 0);
}
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  activeCategory = button.dataset.category;
  renderApps();
}));
searchInput?.addEventListener("input", renderApps);
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("menuBtn")?.addEventListener("click", () => document.querySelector(".topbar nav").classList.toggle("nav-open"));
renderApps();