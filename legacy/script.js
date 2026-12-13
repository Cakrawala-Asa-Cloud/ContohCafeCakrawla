/* =========================================================
   KOPI CAKRAWALA — interactions
   Demo showcase by Cakrawala Asa
   ========================================================= */

(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  /* ---------------------------------------------------------
     Header state
     --------------------------------------------------------- */
  const header = $("#siteHeader");
  const waFloat = $(".wa-float");
  const siteFooter = $(".footer");
  let footerInView = false;
  let scrollTicking = false;

  const updateFloating = () => {
    if (!waFloat) return;
    const show =
      window.scrollY > 460 &&
      !footerInView &&
      !document.body.classList.contains("menu-open");
    waFloat.classList.toggle("is-visible", show);
  };

  const updateHeader = () => {
    const scrolled = window.scrollY > 24;
    header?.classList.toggle("is-scrolled", scrolled);
    updateFloating();
    scrollTicking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateHeader);
      }
    },
    { passive: true }
  );
  updateHeader();

  if (siteFooter && "IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver(
      (entries) => {
        footerInView = entries[0]?.isIntersecting ?? false;
        updateFloating();
      },
      { threshold: 0.04 }
    );
    footerObserver.observe(siteFooter);
  }

  /* ---------------------------------------------------------
     Mobile menu
     --------------------------------------------------------- */
  const menuToggle = $("#menuToggle");
  const mobileMenu = $("#mobileMenu");
  const mobileLinks = $$(".mobile-nav a", mobileMenu || document);
  let menuOpen = false;

  const setMenu = (open) => {
    if (!menuToggle || !mobileMenu) return;
    menuOpen = open;
    menuToggle.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
    updateFloating();

    if (open) {
      window.setTimeout(() => mobileLinks[0]?.focus({ preventScroll: true }), 420);
    }
  };

  menuToggle?.addEventListener("click", () => setMenu(!menuOpen));
  mobileLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuOpen) {
      setMenu(false);
      menuToggle?.focus({ preventScroll: true });
    }
  });

  window.matchMedia("(min-width: 981px)").addEventListener("change", (event) => {
    if (event.matches && menuOpen) setMenu(false);
  });

  /* ---------------------------------------------------------
     Scroll reveals
     --------------------------------------------------------- */
  const revealElements = $$("[data-reveal]");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  }

  /* ---------------------------------------------------------
     Menu tabs + image swap
     --------------------------------------------------------- */
  const menuData = {
    signature: {
      img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
      alt: "Dua cangkir latte dengan latte art di atas meja kayu",
      tag: "Signature",
      caption:
        "Dari espresso klasik sampai kreasi susu gula aren — ini yang paling sering dipesan.",
    },
    manual: {
      img: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80",
      alt: "Peralatan pour over dan kopi yang sedang diseduh manual",
      tag: "Manual Brew",
      caption:
        "Biji tunggal yang diseduh dengan V60, Chemex, atau Aeropress. Tanya barista untuk pilihan hari ini.",
    },
    nonkopi: {
      img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80",
      alt: "Matcha latte dengan latte art di atas meja kayu",
      tag: "Non-Kopi",
      caption:
        "Untuk yang datang bukan karena kafein. Tetap dibuat dengan hati yang sama.",
    },
    pastry: {
      img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
      alt: "Croissant butter yang baru dipanggang",
      tag: "Pastry",
      caption:
        "Dipanggang setiap pagi di dapur kami sendiri. Selama stok masih ada.",
    },
  };

  const tabs = $$(".menu-tab");
  const panels = $$(".menu-panel");
  const menuImage = $("#menuImage");
  const menuImageTag = $("#menuImageTag");
  const menuImageName = $("#menuImageName");
  const menuCaption = $("#menuCaption");
  const menuImageWrap = $(".menu-image-wrap");
  const menuPanels = $(".menu-panels");
  const menuLayout = $(".menu-layout");
  let activeTab = "signature";
  let swapTimer = 0;

  const swapMenuVisual = ({ img, alt, tag, caption, name = "" }, delay = 170) => {
    window.clearTimeout(swapTimer);

    if (menuImageName) {
      menuImageName.textContent = name;
      menuImageName.classList.toggle("is-visible", Boolean(name));
    }

    menuImageWrap?.classList.add("is-swapping");

    swapTimer = window.setTimeout(() => {
      if (menuImage) {
        menuImage.src = img;
        menuImage.alt = alt;
      }
      if (menuImageTag) menuImageTag.textContent = tag;
      if (menuCaption) menuCaption.textContent = caption;
      menuImageWrap?.classList.remove("is-swapping");
    }, delay);
  };

  const activateTab = (key, focus = false) => {
    if (!menuData[key] || key === activeTab) return;
    activeTab = key;

    tabs.forEach((tab) => {
      const isActive = tab.dataset.tab === key;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
      if (isActive && focus) tab.focus({ preventScroll: true });
    });

    panels.forEach((panel) => {
      const isActive = panel.id === `panel-${key}`;
      panel.classList.toggle("is-active", isActive);
      panel.hidden = !isActive;
    });

    swapMenuVisual(menuData[key]);
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab.dataset.tab, false));

    tab.addEventListener("keydown", (event) => {
      const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
      if (!keys.includes(event.key)) return;
      event.preventDefault();

      let target = index;
      if (event.key === "ArrowRight") target = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") target = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") target = 0;
      if (event.key === "End") target = tabs.length - 1;

      activateTab(tabs[target].dataset.tab, true);
    });
  });

  /* ---------------------------------------------------------
     Hover / tap a menu row → update the right-side image panel
     --------------------------------------------------------- */
  const canHover = window.matchMedia(
    "(min-width: 981px) and (hover: hover) and (pointer: fine)"
  ).matches;

  if (menuPanels && menuImage) {
    const clearRowState = () => {
      $$(".menu-row.is-previewing", menuPanels).forEach((row) =>
        row.classList.remove("is-previewing")
      );
    };

    const showRowVisual = (row, delay = 110) => {
      const source = row.dataset.img;
      if (!source) return;

      const nameEl = row.querySelector("h3");
      let name = "";
      if (nameEl) {
        const clone = nameEl.cloneNode(true);
        clone.querySelector(".tag")?.remove();
        name = clone.textContent.trim();
      }
      const data = menuData[activeTab];

      clearRowState();
      row.classList.add("is-previewing");

      swapMenuVisual(
        {
          img: source,
          alt: name ? `Foto ${name}` : "",
          tag: data ? data.tag : "",
          caption: data ? data.caption : "",
          name,
        },
        delay
      );
    };

    const restoreActiveVisual = () => {
      clearRowState();
      const data = menuData[activeTab];
      if (data) swapMenuVisual(data, 120);
    };

    // Tap / click (mobile & desktop)
    menuPanels.addEventListener("click", (event) => {
      const row = event.target.closest(".menu-row");
      if (row) showRowVisual(row, 0);
    });

    // Pointer hover (desktop only)
    if (canHover) {
      menuPanels.addEventListener("pointerover", (event) => {
        const row = event.target.closest(".menu-row");
        if (!row || row.contains(event.relatedTarget)) return;
        if (row.dataset.img) showRowVisual(row);
      });

      menuLayout?.addEventListener("pointerleave", restoreActiveVisual);
    }
  }

  /* ---------------------------------------------------------
     Reservation → WhatsApp
     --------------------------------------------------------- */
  const form = $("#reservationForm");
  const dateInput = $("#date");
  const toast = $("#toast");
  let toastTimer = 0;

  const todayISO = () => {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    return new Date(now.getTime() - offset * 60 * 1000).toISOString().split("T")[0];
  };

  if (dateInput) dateInput.min = todayISO();

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-on");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-on"), 4200);
  };

  const formatDate = (value) => {
    if (!value) return "-";
    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  };

  form?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const message = [
      "Halo Kopi Cakrawala! Saya ingin reservasi meja.",
      "",
      `Nama: ${String(data.get("name") || "").trim()}`,
      `Tanggal: ${formatDate(String(data.get("date") || ""))}`,
      `Jam: ${data.get("time")}`,
      `Jumlah: ${data.get("guests")}`,
      `Catatan: ${String(data.get("note") || "").trim() || "-"}`,
      "",
      "(Pesan dari demo website Kopi Cakrawala oleh Cakrawala Asa.)",
    ].join("\n");

    window.open(
      `https://wa.me/6281385435612?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );

    showToast("Membuka WhatsApp — reservasi kamu siap dikirim.");
    form.reset();
    if (dateInput) dateInput.min = todayISO();
  });

  /* ---------------------------------------------------------
     Live opening status (WIB)
     --------------------------------------------------------- */
  const openStatus = $("#openStatus");

  const updateOpenStatus = () => {
    if (!openStatus) return;

    try {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Jakarta",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(new Date());

      const get = (type) => parts.find((part) => part.type === type)?.value;
      const day = get("weekday");
      const hour = Number(get("hour"));
      const minute = Number(get("minute"));
      const now = hour + minute / 60;

      const isSunday = day === "Sun";
      const isWeekend = day === "Fri" || day === "Sat";
      const open = isSunday ? 8 : 7;
      const close = isWeekend ? 23 : 22;

      if (now >= open && now < close) {
        openStatus.textContent = `Buka sekarang · tutup ${String(close).padStart(2, "0")}.00`;
      } else if (now < open) {
        openStatus.textContent = `Tutup · buka ${String(open).padStart(2, "0")}.00`;
      } else {
        openStatus.textContent = `Tutup · buka besok ${String(open).padStart(2, "0")}.00`;
      }
    } catch {
      openStatus.textContent = "Buka setiap hari · 07.00–22.00";
    }
  };

  updateOpenStatus();
  window.setInterval(updateOpenStatus, 60 * 1000);

  /* ---------------------------------------------------------
     Misc
     --------------------------------------------------------- */
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
