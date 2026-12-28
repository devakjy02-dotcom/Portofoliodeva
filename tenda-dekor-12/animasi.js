(() => {
  // Lewati animasi jika pengguna mematikan gerak di perangkatnya
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.body.style.overflowX = "hidden";
  const semua = s => document.querySelectorAll(s);

  // 1. Muncul bergeser saat di-scroll: dari kiri, kanan, atau bawah
  const pengamat = new IntersectionObserver(daftar => daftar.forEach(d => {
    if (!d.isIntersecting) return;
    const el = d.target;
    el.style.opacity = "";
    el.animate(
      [{ opacity: 0, transform: el.dataset.dari }, { opacity: 1, transform: "none" }],
      { duration: 800, delay: Number(el.dataset.tunda || 0), easing: "ease-out", fill: "backwards" }
    );
    pengamat.unobserve(el);
  }), { threshold: 0.15 });

  const masuk = (selector, dari, jeda = 0) => semua(selector).forEach((el, i) => {
    el.dataset.dari = dari;
    el.dataset.tunda = (i % 3) * jeda;
    el.style.opacity = "0";
    pengamat.observe(el);
  });

  masuk(".hero .col-md-6:first-child, .band .col-md-6:first-child", "translateX(-60px)");
  masuk(".hero .col-md-6:last-child, .band .col-md-6:last-child", "translateX(60px)");
  masuk(".box, .item", "translateY(50px)", 150);

  // 2. Gambar utama melayang naik turun terus
  semua(".hero-img").forEach(el => el.animate(
    [{ transform: "translateY(0)" }, { transform: "translateY(-14px)" }],
    { duration: 2200, direction: "alternate", iterations: Infinity, easing: "ease-in-out" }
  ));

  // 3. Tombol utama bergoyang kanan kiri setiap 4 detik
  setInterval(() => semua("a.btn-main").forEach(el => el.animate(
    [0, -8, 8, -5, 5, 0].map(x => ({ transform: `translateX(${x}px)` })),
    { duration: 600 }
  )), 4000);

  // 4. Kartu mengikuti gerak mouse
  semua(".box").forEach(el => {
    el.style.transition = "transform .2s";
    el.addEventListener("mousemove", e => {
      const k = el.getBoundingClientRect();
      const x = (e.clientX - k.left) / k.width - 0.5;
      const y = (e.clientY - k.top) / k.height - 0.5;
      el.style.transform = `translate(${x * 14}px, ${y * 14}px)`;
    });
    el.addEventListener("mouseleave", () => el.style.transform = "");
  });
})();
