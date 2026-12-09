(function () {
  "use strict";

  // Clave secreta para mostrar tu panel de generación de enlaces
  const ADMIN_KEY = "tupiza2026";

  // 1. Nóminas exactas de egresados
  const students6A = [
    { last: "MOLLO ROSA", first: "ANGELA" },
    { last: "AGUILAR QUISPE", first: "KATERINE" },
    { last: "ALBARADO MAMANI", first: "EDGAR JAVIER" },
    { last: "ALFARO RODRIGUEZ", first: "DANA" },
    { last: "ARIAS MONTES", first: "JOSE DAVID" },
    { last: "CARRILLO MAMANI", first: "SERGIO LEONEL" },
    { last: "CHOQUE SIVILA", first: "JHON DITHER" },
    { last: "CRUZSUYO", first: "MIGUEL ANGEL" },
    { last: "FARFAN MAMANI", first: "MARICEL TANIA" },
    { last: "GONZALES GUTIERREZ", first: "ALEJANDRA" },
    { last: "GONZALES MONTES", first: "XIMENA HALIN" },
    { last: "HUARACHI CAIHUARA", first: "ROUS TIFFANY" },
    { last: "HUARACHI HUALAMPA", first: "ERICKA YASIRA" },
    { last: "MAIZARES MAMANI", first: "LEONEL NOEL" },
    { last: "MAMANI FLORES", first: "JIMENA BEATRIZ" },
    { last: "MARISCAL TAPIA", first: "ANA LUISA" },
    { last: "NINA LLANOS", first: "ERIK" },
    { last: "PERNEA JURADO", first: "DENNIS WALDO" },
    { last: "QUISPE DELGADO", first: "PERCY" },
    { last: "QUISPE MAMANI", first: "FABRICIO EUGENIO" },
    { last: "RAMIREZ CHOQUE", first: "LEONEL ALEXANDER" },
    { last: "RAMIREZ FELIX", first: "JHAMILA ALEJANDRA" },
    { last: "TORREZ ROMERO", first: "MARIELI JHAEL" },
    { last: "VIDAURRE NAVARRO", first: "VALERIA NAYDELIN" },
    { last: "SOSSA FLORES", first: "CHRISTOFER MISAEL" }
  ];

  const students6B = [
    { last: "AMADOR CORAITE", first: "MAYLIS JHOSELYN" },
    { last: "ANGOLA DONAIRE", first: "WALTER" },
    { last: "ARANIBAR MAMANI", first: "CELINDA" },
    { last: "ARIAS GONZALES", first: "LAURA MELANI" },
    { last: "CASTRO MAMANI", first: "JOSE ARMANDO" },
    { last: "COLQUE NUÑEZ", first: "ALISON CAMILA" },
    { last: "CRUZ JEREZ", first: "FRANKLIN GUSTAVO" },
    { last: "CUEVAS CRUZ", first: "JHILMAR" },
    { last: "CUEVAS QUISPIA", first: "VICTOR HUGO" },
    { last: "ESCOBAR YUCRA", first: "JAVIER ALEJANDRO" },
    { last: "ESPINOZA TORREZ", first: "ALEXANDRA BRISSA" },
    { last: "FERNANDEZ BENAVIDES", first: "ALIZON TERESITA" },
    { last: "GARCIA GONZALES", first: "MARICELA JHOMAYRA" },
    { last: "GUTIERREZ OCAMPO", first: "DAYRA WANDA" },
    { last: "HUAYTA TOCONAS", first: "YULIZZA MAR" },
    { last: "MAMANI BALTAZAR", first: "MILTON" },
    { last: "NAVA GUTIERREZ", first: "NATALIA ABIGAIL" },
    { last: "NINA RIOS", first: "ANGELA CECILIA" },
    { last: "OVANDO ARISPE", first: "STEFANY JACQUELINE" },
    { last: "OZCA CARI", first: "MELANY" },
    { last: "PEÑALOZA LUIS", first: "GABRIELA LUCY" },
    { last: "QUISPE AGUILAR", first: "ALISON MADAI" },
    { last: "QUISPE CHOQUE", first: "ANABEL" },
    { last: "VILLCA CHIRI", first: "WENDY SELINA" },
    { last: "VILLCA MARTINEZ", first: "LEONARDO ALEJANDRO" },
    { last: "YUCA LLANQUE", first: "LIMBERT WEIMAR" },
    { last: "YUCRA ANGELO", first: "JESUS MARIO" }
  ];

  // Lista rápida de invitados frecuentes para generar enlaces en un clic
  const quickGuests = [
    "Familia Sossa Flores",
    "Lic. Lourdes Vargas Yañez",
    "Prof. Silvia Eugenia Romero Miranda",
    "Prof. Rubén Nina Rivera",
    "Prof. Karina Araceli Avendaño Sotar",
    "Prof. Abel Cesar Alfaro Colque"
  ];

  function renderRoster(containerId, list) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = list.map((s, idx) => `
      <div class="student-card" data-name="${s.last.toLowerCase()} ${s.first.toLowerCase()}">
        <div class="student-num">${idx + 1}</div>
        <div class="student-name">
          ${s.last}
          <span>${s.first}</span>
        </div>
      </div>
    `).join("");
  }

  function filterStudents(containerId, query) {
    const q = query.trim().toLowerCase();
    const cards = document.querySelectorAll(`#${containerId} .student-card`);
    cards.forEach(card => {
      const match = card.dataset.name.includes(q);
      card.style.display = match ? "flex" : "none";
    });
  }

  // 2. Rutas relativas sincronizadas con la carpeta imagenes/
  const imageConfigs = [
    { id: "canvas-portada", src: "imagenes/portada.jpg", crop: { x: 0, y: 0, w: 1, h: 1 } },
    { id: "canvas-invitacion", src: "imagenes/Invitacion.jpg", crop: { x: 0, y: 0, w: 1, h: 1 } },
    { id: "canvas-agradecimientos", src: "imagenes/Agradecimientos.jpg", crop: { x: 0, y: 0, w: 1, h: 1 } },
    { id: "canvas-6a-mosaico", src: "imagenes/sextoA.jpeg", crop: { x: 0, y: 0, w: 1, h: 1 } },
    { id: "canvas-6a-grupal", src: "imagenes/conjuntosextoA.jpeg", crop: { x: 0, y: 0, w: 1, h: 1 } },
    { id: "canvas-6b-mosaico", src: "imagenes/sextoB.jpeg", crop: { x: 0, y: 0, w: 1, h: 1 } },
    { id: "canvas-6b-grupal", src: "imagenes/conjuntosextoB.jpeg", crop: { x: 0, y: 0, w: 1, h: 1 } }
  ];

  function applySharpen(imgData, w, h, mix) {
    const src = imgData.data;
    const out = new ImageData(w, h);
    const dst = out.data;
    const kernel = [0, -1, 0, -1, 5, -1, 0, -1, 0];

    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = (y * w + x) * 4;
        for (let c = 0; c < 3; c++) {
          let sum = 0;
          let k = 0;
          for (let ky = -1; ky <= 1; ky++) {
            for (let kx = -1; kx <= 1; kx++) {
              const pIdx = ((y + ky) * w + (x + kx)) * 4 + c;
              sum += src[pIdx] * kernel[k++];
            }
          }
          const val = src[idx + c] * (1 - mix) + sum * mix;
          dst[idx + c] = Math.min(255, Math.max(0, val));
        }
        dst[idx + 3] = src[idx + 3];
      }
    }
    return out;
  }

  function enhanceAndDrawImage({ id, src, crop }) {
    const canvas = document.getElementById(id);
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.src = src;

    img.onload = () => {
      const sx = Math.floor(img.naturalWidth * crop.x);
      const sy = Math.floor(img.naturalHeight * crop.y);
      const sw = Math.floor(img.naturalWidth * crop.w);
      const sh = Math.floor(img.naturalHeight * crop.h);

      canvas.width = sw;
      canvas.height = sh;

      if ("filter" in ctx) {
        ctx.filter = "contrast(1.12) saturate(1.14) brightness(1.03)";
      }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
      if ("filter" in ctx) {
        ctx.filter = "none";
      }

      try {
        const imgData = ctx.getImageData(0, 0, sw, sh);
        const sharpened = applySharpen(imgData, sw, sh, 0.28);
        ctx.putImageData(sharpened, 0, 0);
      } catch (e) {
        // Si se abre con file:// directamente, mantiene la imagen recortada y mejorada sin errores
      }
    };

    img.onerror = () => {
      canvas.width = 800;
      canvas.height = 460;
      ctx.fillStyle = "#25070e";
      ctx.fillRect(0, 0, 800, 460);
      ctx.fillStyle = "#f6e27a";
      ctx.font = "17px Montserrat, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`Verifica que "${src}" exista en la carpeta imagenes/`, 400, 230);
    };
  }

  // 3. Visor Lightbox compatible con cualquier modo de apertura (http:// o file://)
  function openLightbox(canvasId, fallbackSrc) {
    const canvas = document.getElementById(canvasId);
    const lightbox = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightbox-img");
    if (!lightbox || !lbImg) return;

    try {
      lbImg.src = canvas ? canvas.toDataURL("image/jpeg", 0.95) : fallbackSrc;
    } catch (e) {
      lbImg.src = fallbackSrc;
    }
    lightbox.classList.add("active");
  }

  function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (lightbox) {
      lightbox.classList.remove("active");
    }
  }

  // 4. Control de acceso exclusivo del organizador
  function isAdminMode() {
    const params = new URLSearchParams(window.location.search);
    const paramKey = params.get("admin");
    if (paramKey && paramKey === ADMIN_KEY) {
      sessionStorage.setItem("promo_admin_unlocked", "1");
      params.delete("admin");
      const cleanQuery = params.toString();
      const cleanUrl = window.location.pathname + (cleanQuery ? `?${cleanQuery}` : "") + window.location.hash;
      if (window.history && window.history.replaceState) {
        window.history.replaceState({}, document.title, cleanUrl);
      }
      return true;
    }
    return sessionStorage.getItem("promo_admin_unlocked") === "1";
  }

  function initAdminAccess() {
    const adminPanel = document.getElementById("admin-guest-panel");
    const guestInput = document.getElementById("guest-name-input");
    const quickSelect = document.getElementById("quick-guest-select");
    const btnCopy = document.getElementById("btn-copy-link");
    const btnOpenGuest = document.getElementById("btn-open-guest-link");
    const btnCopyQuick = document.getElementById("btn-copy-quick-link");

    const allowed = isAdminMode();

    if (adminPanel) {
      adminPanel.hidden = !allowed;
    }

    if (!allowed) {
      if (guestInput) guestInput.disabled = true;
      if (quickSelect) quickSelect.disabled = true;
      if (btnCopy) btnCopy.disabled = true;
      if (btnOpenGuest) btnOpenGuest.disabled = true;
      if (btnCopyQuick) btnCopyQuick.disabled = true;
    }
  }

  // 5. Personalización de invitado por URL, lista rápida, apertura y portapapeles
  function copyText(text, onDone) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(onDone);
    } else {
      const tempInput = document.createElement("input");
      tempInput.value = text;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
      onDone();
    }
  }

  function buildGuestUrl(name) {
    const url = new URL(window.location.href);
    url.searchParams.delete("admin");
    const clean = (name || "").trim();
    if (clean) {
      url.searchParams.set("invitado", clean);
    } else {
      url.searchParams.delete("invitado");
    }
    return url.toString();
  }

  function openGuestLinkInBrowser(overrideName) {
    if (!isAdminMode()) return;
    const input = document.getElementById("guest-name-input");
    const rawName = typeof overrideName === "string"
      ? overrideName
      : (input ? input.value : "");
    const targetUrl = buildGuestUrl(rawName);
    window.open(targetUrl, "_blank", "noopener,noreferrer");
  }

  function syncGuestDisplay(name) {
    const display = document.getElementById("guest-display-name");
    if (!display) return;
    const clean = (name || "").trim();
    display.textContent = clean || "Familia / Invitado Especial";
  }

  function loadGuestFromURL() {
    const params = new URLSearchParams(window.location.search);
    const guest = params.get("invitado");
    const input = document.getElementById("guest-name-input");
    if (guest && input) {
      input.value = guest;
    }
    syncGuestDisplay(input ? input.value : guest);
  }

  function populateQuickGuests() {
    const select = document.getElementById("quick-guest-select");
    const input = document.getElementById("guest-name-input");
    if (!select) return;

    quickGuests.forEach(name => {
      const option = document.createElement("option");
      option.value = name;
      option.textContent = name;
      select.appendChild(option);
    });

    select.addEventListener("change", () => {
      if (!isAdminMode()) return;
      if (select.value && input) {
        input.value = select.value;
        syncGuestDisplay(select.value);
      }
    });
  }

  function copyCustomLink(overrideName) {
    if (!isAdminMode()) return;
    const input = document.getElementById("guest-name-input");
    const feedback = document.getElementById("copy-feedback");
    const rawName = typeof overrideName === "string"
      ? overrideName
      : (input ? input.value : "");
    const finalUrl = buildGuestUrl(rawName);

    copyText(finalUrl, () => {
      if (feedback) {
        feedback.textContent = rawName.trim()
          ? `¡Enlace copiado para "${rawName.trim()}"!`
          : "¡Enlace general copiado al portapapeles!";
      }
    });
  }

  // 6. Música de fondo vinculada al abrir el sobre y botón flotante
  function initMusicControls() {
    const audio = document.getElementById("bg-music");
    const btnMusic = document.getElementById("btn-toggle-music");
    const btnOpen = document.getElementById("btn-open-invitation");
    if (!audio) return;

    function refreshLabel() {
      if (!btnMusic) return;
      btnMusic.textContent = audio.paused ? "♪ Música (Pausa)" : "♪ Música (Activa)";
    }

    if (btnOpen) {
      btnOpen.addEventListener("click", () => {
        audio.play().catch(() => {}).finally(refreshLabel);
      });
    }

    if (btnMusic) {
      btnMusic.addEventListener("click", () => {
        if (audio.paused) {
          audio.play().catch(() => {}).finally(refreshLabel);
        } else {
          audio.pause();
          refreshLabel();
        }
      });
    }

    audio.addEventListener("play", refreshLabel);
    audio.addEventListener("pause", refreshLabel);
    refreshLabel();
  }

  // 7. Partículas doradas flotantes
  function initParticles() {
    const canvas = document.getElementById("particles-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.5 + 0.8,
      vy: -(Math.random() * 0.45 + 0.15),
      vx: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.7 + 0.2
    }));

    function animate() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246, 226, 122, ${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(animate);
    }
    animate();
  }

  // 8. Animaciones al hacer scroll (con respaldo para navegadores antiguos)
  function revealAllFrames() {
    document.querySelectorAll(".symmetrical-frame").forEach(el => {
      el.classList.add("visible");
    });
  }

  function initScrollReveal() {
    const frames = document.querySelectorAll(".symmetrical-frame");
    if (!("IntersectionObserver" in window)) {
      revealAllFrames();
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.05 }
    );

    frames.forEach(el => observer.observe(el));
  }

  // 9. Vincular todos los eventos al cargar el DOM
  document.addEventListener("DOMContentLoaded", () => {
    renderRoster("grid-6a", students6A);
    renderRoster("grid-6b", students6B);
    imageConfigs.forEach(enhanceAndDrawImage);
    populateQuickGuests();
    loadGuestFromURL();
    initAdminAccess();
    initMusicControls();
    initParticles();
    initScrollReveal();

    // Botón abrir invitación: abre el sobre y asegura que todas las secciones sean visibles
    const btnOpen = document.getElementById("btn-open-invitation");
    const overlay = document.getElementById("envelope-overlay");
    if (btnOpen && overlay) {
      btnOpen.addEventListener("click", () => {
        overlay.classList.add("opened");
        revealAllFrames();
      });
    }

    // Mostrar sección destino al hacer clic en enlaces de navegación
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener("click", () => {
        revealAllFrames();
      });
    });

    // Actualización en vivo del nombre del invitado
    const guestInput = document.getElementById("guest-name-input");
    if (guestInput) {
      guestInput.addEventListener("input", () => {
        if (!isAdminMode()) return;
        syncGuestDisplay(guestInput.value);
      });
    }

    // Buscadores en tiempo real de Sexto A y Sexto B
    document.querySelectorAll(".roster-search").forEach(input => {
      input.addEventListener("input", () => {
        filterStudents(input.dataset.grid, input.value);
      });
    });

    // Clic para ampliar fotografías
    document.querySelectorAll(".restored-photo-box").forEach(box => {
      box.addEventListener("click", () => {
        openLightbox(box.dataset.target, box.dataset.fallback);
      });
    });

    // Cerrar Lightbox con clic o tecla Escape
    const lightbox = document.getElementById("lightbox");
    if (lightbox) {
      lightbox.addEventListener("click", closeLightbox);
    }
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeLightbox();
    });

    // Botones copiar enlace personalizado, abrir en navegador y copiar desde lista rápida
    const btnCopy = document.getElementById("btn-copy-link");
    if (btnCopy) {
      btnCopy.addEventListener("click", () => copyCustomLink());
    }

    const btnOpenGuest = document.getElementById("btn-open-guest-link");
    const quickSelect = document.getElementById("quick-guest-select");
    if (btnOpenGuest) {
      btnOpenGuest.addEventListener("click", () => {
        const selectedOrTyped = (quickSelect && quickSelect.value)
          ? quickSelect.value
          : (guestInput ? guestInput.value : "");
        openGuestLinkInBrowser(selectedOrTyped);
      });
    }

    const btnCopyQuick = document.getElementById("btn-copy-quick-link");
    if (btnCopyQuick && quickSelect) {
      btnCopyQuick.addEventListener("click", () => {
        copyCustomLink(quickSelect.value || (guestInput ? guestInput.value : ""));
      });
    }
  });
})();