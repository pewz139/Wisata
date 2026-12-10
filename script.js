document.addEventListener("DOMContentLoaded", () => {

  // 1. NAVBAR: jadi hijau solid setelah di-scroll lebih dari 40px
  const nav = document.querySelector("nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();                                   // cek sekali saat halaman dibuka
  window.addEventListener("scroll", onScroll);

  // 2. MENU PONSEL: tombol ☰ membuka/menutup daftar menu
  const btn = document.querySelector(".menu-btn");
  const menu = document.querySelector("nav ul");
  btn.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);    // info untuk pembaca layar
  });

  // 3. MENU AKTIF: beri tanda pada tautan halaman yang sedang dibuka
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav ul a").forEach(a => {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });

  // 4. TRANSISI HALAMAN: memudar dulu sebelum pindah
  document.querySelectorAll("a[href]").forEach(link => {
    link.addEventListener("click", e => {
      const to = link.getAttribute("href");
      // Lewati tautan luar, tautan #, dan tautan yang dibuka di tab baru
      if (to.startsWith("http") || to.startsWith("#") || link.target === "_blank") return;
      e.preventDefault();
      document.body.classList.add("page-exit");
      setTimeout(() => (location.href = to), 350);   // tunggu 350 ms agar efek terlihat
    });
  });
});