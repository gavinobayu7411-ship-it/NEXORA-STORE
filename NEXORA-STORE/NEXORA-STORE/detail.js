const params = new URLSearchParams(location.search);
const app = APPS[Number(params.get("id"))];
const card = document.getElementById("detailCard");
document.getElementById("year").textContent = new Date().getFullYear();

function esc(value) {
  return String(value ?? "-").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
if (!app) {
  card.innerHTML = `<div class="not-found"><h1>Aplikasi tidak ditemukan</h1><p>Data aplikasi mungkin sudah diubah atau tautannya tidak benar.</p><a class="primary-btn" href="index.html">Kembali ke beranda</a></div>`;
} else {
  const validUrl = (() => { try { const u = new URL(app.url); return ["http:", "https:"].includes(u.protocol) ? u.href : null; } catch { return null; } })();
  card.innerHTML = `
    <div class="detail-top">
      <div class="detail-icon"><img src="${esc(app.ikon)}" alt="Ikon ${esc(app.nama)}" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'"><span class="icon-fallback">${esc(app.nama.slice(0,1).toUpperCase())}</span></div>
      <div class="detail-title"><span class="app-category">${esc(app.kategori)}</span><h1>${esc(app.nama)}</h1><p>Dikembangkan oleh <strong>${esc(app.developer)}</strong></p></div>
    </div>
    <div class="detail-meta">
      <div><span>VERSI</span><strong>${esc(app.versi || "Tidak dicantumkan")}</strong></div>
      <div><span>UKURAN</span><strong>${esc(app.ukuran || "Tidak dicantumkan")}</strong></div>
      <div><span>PLATFORM</span><strong>${esc(app.kategori)}</strong></div>
    </div>
    <section class="detail-section"><h2>Tentang aplikasi</h2><p>${esc(app.deskripsi)}</p></section>
    <section class="review-box"><div class="review-heading"><span class="review-star">✦</span><div><h2>Ulasan & informasi</h2><span class="muted">Informasi dari pengelola katalog</span></div></div><p>${esc(app.ulasan || "Belum ada ulasan.")}</p></section>
    <div class="detail-actions">${validUrl ? `<a class="primary-btn full-btn" href="${esc(validUrl)}" target="_blank" rel="noopener noreferrer">BUKA WEBSITE / INSTALL <span>↗</span></a>` : `<p class="error-text">Tautan aplikasi belum valid. Hubungi pengelola katalog.</p>`}<a class="secondary-btn" href="index.html">Kembali ke katalog</a></div>`;
}