// GANTI dengan nomor WhatsApp usaha (format 62, tanpa + atau spasi)
const NOMOR_WA = "6281290139334";
const bukaWA = pesan => window.open(`https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`, "_blank");

document.getElementById("tahun").textContent = new Date().getFullYear();

document.querySelectorAll(".wa-link").forEach(el => el.addEventListener("click", e => {
  e.preventDefault();
  bukaWA("Halo Tenda Dekor 12, saya ingin konsultasi sewa tenda.");
}));

const form = document.getElementById("form-pesan");
if (form) form.addEventListener("submit", e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value;
  bukaWA(`Halo Tenda Dekor 12, saya ingin konsultasi.\nNama: ${v("nama")}\nAcara: ${v("acara")}\nTanggal: ${v("tanggal")}\nLokasi: ${v("lokasi")}\nCatatan: ${v("catatan") || "-"}`);
});

// Filter galeri
document.querySelectorAll("[data-filter]").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll("[data-filter]").forEach(b => b.classList.toggle("aktif", b === btn));
  document.querySelectorAll(".item").forEach(i => {
    i.hidden = btn.dataset.filter !== "semua" && i.dataset.kat !== btn.dataset.filter;
  });
}));

// Perbesar foto
const box = document.getElementById("lightbox");
if (box) {
  const gambar = box.querySelector("img");
  document.querySelectorAll(".foto").forEach(f => f.addEventListener("click", () => {
    const asal = f.querySelector("img");
    gambar.src = asal.src;
    gambar.alt = asal.alt;
    box.hidden = false;
  }));
  box.addEventListener("click", () => box.hidden = true);
  document.addEventListener("keydown", e => { if (e.key === "Escape") box.hidden = true; });
}
