(() => {
  const SCRIPT_SRC =
    document.currentScript?.src ||
    document.querySelector('script[src*="js/app.js"]')?.src ||
    "";
  const ROOT = SCRIPT_SRC
    ? SCRIPT_SRC.replace(/js\/app\.js(?:[?#].*)?$/, "")
    : "/";
  const CONFIG_URL = `${ROOT}data/site-config.json`;

  const fallbackConfig = {
    site: { name: "Mandarich Online", copyrightYear: new Date().getFullYear() },
    whatsapp: {
      number: "6281234569417",
      templates: {
        placement_test:
          "Halo Mandarich Online, saya ingin mengatur placement test bersama laoshi.",
        kelas:
          "Halo Mandarich Online, saya tertarik dengan kelas [nama kelas]. Kapan kelas berikutnya dimulai?",
        umum: "Halo Mandarich Online, saya ingin bertanya tentang kelas online."
      }
    },
    analytics: { enabled: false, events: [] }
  };

  let config = fallbackConfig;

  function trackEvent(name, params = {}) {
    if (!config.analytics?.enabled || !config.analytics.events?.includes(name)) return;
    if (typeof window.gtag === "function") window.gtag("event", name, params);
    window.dispatchEvent(
      new CustomEvent("mandarich:analytics", { detail: { name, params } })
    );
  }

  function messageFor(link) {
    const type = link.dataset.wa;
    const template = config.whatsapp?.templates?.[type];
    if (!template) return null;
    return type === "kelas"
      ? template.replaceAll("[nama kelas]", link.dataset.kelas || "")
      : template;
  }

  function fixComponentPaths(fragment) {
    fragment.querySelectorAll("img[src]").forEach((img) => {
      const src = img.getAttribute("src") || "";
      if (/^(?:https?:|data:|\/\/)/i.test(src)) return;
      const clean = src.replace(/^(?:\.\/|\.\.\/|\/)+/, "");
      if (clean) img.setAttribute("src", `${ROOT}${clean}`);
    });
  }

  async function loadComponent(id, file) {
    const target = document.getElementById(id);
    if (!target) return;
    try {
      const response = await fetch(`${ROOT}${file}`, { cache: "no-store" });
      if (!response.ok) {
        console.warn(`[MandarichApp] Gagal memuat ${file}: HTTP ${response.status}`);
        return;
      }
      const html = await response.text();
      const tpl = document.createElement("template");
      tpl.innerHTML = html;
      fixComponentPaths(tpl.content);
      target.replaceChildren(tpl.content);
    } catch (err) {
      console.warn(`[MandarichApp] Error memuat ${file}:`, err);
      target.replaceChildren();
    }
  }

  function normalizePath(pathname) {
    return pathname.replace(/\/index\.html$/i, "").replace(/\/$/, "") || "/";
  }

  function markActiveNavigation() {
    const basePath = new URL(ROOT, window.location.href).pathname.replace(/\/$/, "");
    let path = window.location.pathname;
    if (basePath && (path === basePath || path.startsWith(`${basePath}/`))) {
      path = path.slice(basePath.length) || "/";
    }
    const current = normalizePath(path);
    const selector =
      "#site-header a[href], #site-footer a[href], .site-header a[href], .site-footer a[href]";

    document.querySelectorAll(selector).forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (!href.startsWith("/") || href.includes("#")) return;
      if (normalizePath(href) === current) link.setAttribute("aria-current", "page");
    });
  }

  function wireWhatsApp() {
    const number = String(config.whatsapp?.number || "").replace(/\D/g, "");
    if (!number) return;
    document.querySelectorAll("[data-wa]").forEach((link) => {
      const message = messageFor(link);
      if (!message) return;
      link.href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
      link.target = "_blank";
      link.rel = "noopener";
      link.addEventListener("click", () =>
        trackEvent("klik_whatsapp", {
          asal_halaman: window.location.pathname,
          jenis_pesan: link.dataset.wa,
          nama_kelas: link.dataset.kelas || undefined
        })
      );
    });
  }

  function wireExternalLinks() {
    document.querySelectorAll("a[href]").forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (
        !/^https:\/\/(?:wa\.me|(?:www\.)?mandarich\.id|(?:www\.)?instagram\.com|(?:www\.)?tiktok\.com)/i.test(
          href
        )
      ) {
        return;
      }
      link.target = "_blank";
      link.rel = "noopener";
      if (/mandarich\.id/i.test(href)) {
        link.addEventListener("click", () =>
          trackEvent("klik_mandarich_id", {
            asal_halaman: window.location.pathname
          })
        );
      }
    });
  }

  function wireCopyright() {
    const year = document.getElementById("tahun-hak-cipta");
    if (year) year.textContent = config.site?.copyrightYear || new Date().getFullYear();
  }

  function wirePrices() {
    document.querySelectorAll("[data-harga]").forEach((el) => {
      const slug = el.dataset.harga;
      const program = config.programs?.find((p) => p.slug === slug);
      if (program?.biaya) el.textContent = program.biaya;
    });
  }

  function wireProgramTabs() {
    const tabs = document.querySelectorAll(".tab-hasil");
    const panels = document.querySelectorAll(".panel-hasil-static");
    tabs.forEach((tab, index) =>
      tab.addEventListener("click", () => {
        tabs.forEach((item, itemIndex) =>
          item.setAttribute("aria-pressed", String(itemIndex === index))
        );
        panels.forEach((panel, panelIndex) => {
          panel.hidden = panelIndex !== index;
        });
        trackEvent("pilih_kelas", { nama_kelas: tab.textContent.trim() });
      })
    );
  }

  function wireProgramSelection() {
    document.querySelectorAll("[data-pilih-kelas]").forEach((link) => {
      link.addEventListener("click", () =>
        trackEvent("pilih_kelas", {
          nama_kelas: link.dataset.pilihKelas || "",
          asal_halaman: window.location.pathname
        })
      );
    });
  }

  function wireProfileTracking() {
    document.querySelectorAll(".profil-laoshi").forEach((profile) => {
      profile.addEventListener("toggle", () => {
        if (profile.open) {
          trackEvent("buka_profil_laoshi", {
            nama_laoshi:
              profile.closest("article")?.querySelector("span")?.textContent.trim() || ""
          });
        }
      });
    });
  }

  async function start() {
    const configPromise = fetch(CONFIG_URL, { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : fallbackConfig))
      .catch(() => fallbackConfig);

    const [, , loadedConfig] = await Promise.all([
      loadComponent("site-header", "components/header.html"),
      loadComponent("site-footer", "components/footer.html"),
      configPromise
    ]);

    config = loadedConfig || fallbackConfig;

    wireWhatsApp();
    wireExternalLinks();
    wireCopyright();
    wirePrices();
    markActiveNavigation();
    wireProgramTabs();
    wireProgramSelection();
    wireProfileTracking();
  }

  window.MandarichApp = { trackEvent, config: () => config };
  start();
})();