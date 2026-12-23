/* ==========================================================================
   VALMORA — Imóveis Privativos & Arquitetura
   Interactive Cinema Scroll, Manifesto Illumination, Gallery, Dossier & SAC/Price
   ========================================================================== */

(() => {
  const WHATSAPP_NUMBER = "5599984731371";

  const RESIDENCES = [
    {
      id: "mirante-do-rio",
      roman: "I",
      name: "Casa Mirante do Rio",
      category: "beira-rio",
      location: "Beira-Rio · Imperatriz – MA",
      price: 6800000,
      area: "680 m²",
      lot: "1.120 m²",
      suites: "5 Suítes",
      garage: "6 Vagas",
      wide: false,
      img: "assets/img/residencia-01.jpg",
      webp: "assets/img/residencia-01.webp",
      desc: "Arquitetura modernista branca com grandes balanços, jardim de palmeiras imperiais e piscina raia integrada ao living panorâmico.",
      highlights: [
        "Pé-direito duplo de 6,4 m com esquadrias recolhíveis",
        "Adega climatizada em pedra natural para 320 rótulos",
        "Automação residencial integral e usina solar fotovoltaica"
      ]
    },
    {
      id: "pavilhao-cedro",
      roman: "II",
      name: "Pavilhão Cedro & Vidro",
      category: "condominio",
      location: "Reserva Imperial · Imperatriz – MA",
      price: 5200000,
      area: "540 m²",
      lot: "900 m²",
      suites: "4 Suítes",
      garage: "4 Vagas",
      wide: true,
      img: "assets/img/residencia-02.jpg",
      webp: "assets/img/residencia-02.webp",
      desc: "Horizontalidade acolhedora em forro de cedro maciço, vidro estrutural e iluminação cênica pensada para o entardecer.",
      highlights: [
        "Varanda gourmet contínua com lareira externa e espelho d'água",
        "Suíte master com jardim privativo e banho em travertino",
        "Condomínio fechado com segurança perimetral 24h"
      ]
    },
    {
      id: "cobertura-horizonte",
      roman: "III",
      name: "Cobertura Horizonte Sul",
      category: "cobertura",
      location: "Orla do Tocantins · Imperatriz – MA",
      price: 4650000,
      area: "490 m²",
      lot: "Duplex Linear",
      suites: "4 Suítes",
      garage: "5 Vagas",
      wide: false,
      img: "assets/img/residencia-03.jpg",
      webp: "assets/img/residencia-03.webp",
      desc: "Terraço panorâmico em travertino bruto com lounge rebaixado, vista permanente para o rio Tocantins e elevador privativo.",
      highlights: [
        "Sky lounge com firepit a gás e paisagismo tropical elevado",
        "Elevador social com biometria e hall exclusivo",
        "Acústica reforçada com vidros laminados de controle solar"
      ]
    },
    {
      id: "villa-basalto",
      roman: "IV",
      name: "Villa Basalto & Freijó",
      category: "condominio",
      location: "Jardins de Imperatriz · MA",
      price: 7900000,
      area: "760 m²",
      lot: "1.350 m²",
      suites: "5 Suítes",
      garage: "6 Vagas",
      wide: true,
      img: "assets/img/residencia-04.jpg",
      webp: "assets/img/residencia-04.webp",
      desc: "Pátio interno brutalista em concreto ripado e brises de freijó, contornado por piscina em basalto escuro sob palmeiras.",
      highlights: [
        "Pátio central com microclima natural e ventilação cruzada",
        "Raia de natação de 22 metros revestida em pedra basalto",
        "Escritório independente com acesso reservado para reuniões"
      ]
    },
    {
      id: "espelho-azul",
      roman: "V",
      name: "Residência Espelho Azul",
      category: "beira-rio",
      location: "Alto da Colina · Imperatriz – MA",
      price: 9400000,
      area: "840 m²",
      lot: "1.600 m²",
      suites: "6 Suítes",
      garage: "8 Vagas",
      wide: false,
      img: "assets/img/residencia-05.jpg",
      webp: "assets/img/residencia-05.webp",
      desc: "Pavilhão envidraçado de pé-direito duplo com escada helicoidal escultural em travertino refletida sobre espelho d'água.",
      highlights: [
        "Escada escultural autoportante em pedra natural iluminada",
        "Spa privativo com sauna úmida, sala de cinema e academia",
        "Jardim assinado com irrigação automatizada e iluminação cenográfica"
      ]
    }
  ];

  const PILLARS = {
    luz: {
      tag: "ORIENTAÇÃO SOLAR & CONFORTO TÉRMICO",
      title: "A luz como matéria estrutural.",
      desc: "Selecionamos projetos cuja implantação privilegia ventilação cruzada, beirais profundos e insolação matinal filtrada — reduzindo carga térmica e desenhando sombras vivas ao longo do dia.",
      specs: ["Beirais de 2,4 m a 4,0 m", "Esquadrias piso-teto termoacústicas", "Iluminação cênica 2700K"]
    },
    materialidade: {
      tag: "PEDRA, MADEIRA & CONCRETO APARENTE",
      title: "Materiais que envelhecem com nobreza.",
      desc: "Priorizamos superfícies honestas e atemporais: travertino bruto, concreto ripado, basalto e madeiras brasileiras certificadas que dispensam modismos passageiros.",
      specs: ["Travertino romano levigado", "Freijó e cedro maciço", "Metais escovados de alta durabilidade"]
    },
    proporcao: {
      tag: "ESCALA HUMANA & FLUIDEZ DE PLANTA",
      title: "Amplitude sem perder o acolhimento.",
      desc: "Cada residência do acervo passa por análise de circulação, setorização íntima e relação entre pé-direito e mobiliário, garantindo conforto real no uso cotidiano.",
      specs: ["Integração social contínua", "Ala íntima acusticamente isolada", "Circulação de serviço independente"]
    },
    paisagem: {
      tag: "ENTORNO, PRIVACIDADE & HORIZONTE",
      title: "Vistas definitivas e silêncio protegido.",
      desc: "Avaliamos gabaritos vizinhos, topografia, arborização e recuos estratégicos para assegurar privacidade visual e valorização consistente ao longo das décadas.",
      specs: ["Paisagismo tropical consolidado", "Recuos de privacidade absoluta", "Eixos nobres de Imperatriz – MA"]
    }
  };

  const formatBRL = (value) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0
    }).format(value);

  const openWhatsApp = (message) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  /* ------------------------------------------------------------------------
     1. MENU MOBILE FLUTUANTE COMPACTO
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileMenuBackdrop = document.getElementById("mobileMenuBackdrop");
  const mobileMenuClose = document.getElementById("mobileMenuClose");

  const setMenuOpen = (open) => {
    if (!mobileMenu || !mobileMenuBackdrop || !menuToggle) return;
    mobileMenu.hidden = !open;
    mobileMenuBackdrop.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
  };

  menuToggle?.addEventListener("click", () => setMenuOpen(mobileMenu.hidden));
  mobileMenuClose?.addEventListener("click", () => setMenuOpen(false));
  mobileMenuBackdrop?.addEventListener("click", () => setMenuOpen(false));
  mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  /* ------------------------------------------------------------------------
     2. CINEMA HERO STICKY (4 CENAS POR SCROLL + CLIQUE NOS CAPÍTULOS)
     ------------------------------------------------------------------------ */
  const cinemaSection = document.getElementById("cinema");
  const cinemaFrames = Array.from(document.querySelectorAll(".cinema-frame"));
  const cinemaCaptions = Array.from(document.querySelectorAll(".cinema-caption"));
  const chapterBtns = Array.from(document.querySelectorAll(".chapter-btn"));
  const cinemaCounter = document.getElementById("cinemaCounter");
  const cinemaScrollCue = document.getElementById("cinemaScrollCue");
  let activeScene = 0;

  const setCinemaScene = (idx) => {
    const clamped = Math.max(0, Math.min(cinemaFrames.length - 1, idx));
    if (clamped === activeScene && cinemaFrames[clamped]?.classList.contains("is-active")) return;
    activeScene = clamped;
    cinemaFrames.forEach((f, i) => f.classList.toggle("is-active", i === clamped));
    cinemaCaptions.forEach((c, i) => c.classList.toggle("is-active", i === clamped));
    chapterBtns.forEach((b, i) => {
      b.classList.toggle("is-active", i === clamped);
      b.setAttribute("aria-selected", String(i === clamped));
    });
    if (cinemaCounter) {
      cinemaCounter.textContent = `0${clamped + 1} / 0${cinemaFrames.length}`;
    }
    if (cinemaScrollCue) {
      cinemaScrollCue.textContent = clamped === cinemaFrames.length - 1 ? "Continue para o manifesto" : "Role para percorrer";
    }
  };

  chapterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.jump || 0);
      setCinemaScene(idx);
      if (!cinemaSection) return;
      const scrollable = Math.max(1, cinemaSection.offsetHeight - window.innerHeight);
      const targetY = cinemaSection.offsetTop + (idx / cinemaFrames.length) * scrollable + 12;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    });
  });

  /* ------------------------------------------------------------------------
     3. MANIFESTO EM MARFIM — ILUMINAÇÃO PALAVRA POR PALAVRA + HEADER ADAPTATIVO
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById("siteHeader");
  const manifestoSection = document.getElementById("manifesto");
  const manifestoEl = document.getElementById("manifestoText");
  let manifestoWords = [];

  if (manifestoEl) {
    const raw = manifestoEl.textContent.trim().split(/\s+/);
    manifestoEl.innerHTML = raw
      .map((word) => `<span class="manifesto-word">${word}</span>`)
      .join(" ");
    manifestoWords = Array.from(manifestoEl.querySelectorAll(".manifesto-word"));
  }

  let ticking = false;
  const onScrollUpdate = () => {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset;

    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollY > 24);
      if (manifestoSection) {
        const rect = manifestoSection.getBoundingClientRect();
        const overLight = rect.top <= 68 && rect.bottom >= 68;
        siteHeader.classList.toggle("is-light", overLight);
      }
    }

    if (cinemaSection) {
      const rect = cinemaSection.getBoundingClientRect();
      const scrollable = Math.max(1, cinemaSection.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(0.999, -rect.top / scrollable));
      const sceneIdx = Math.floor(progress * cinemaFrames.length);
      setCinemaScene(sceneIdx);
    }

    if (manifestoSection && manifestoWords.length) {
      const rect = manifestoSection.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.22;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end + rect.height * 0.35)));
      const litCount = Math.round(progress * manifestoWords.length);
      manifestoWords.forEach((w, i) => {
        w.classList.toggle("is-lit", i < litCount);
      });
    }
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(onScrollUpdate);
      }
    },
    { passive: true }
  );
  onScrollUpdate();

  /* ------------------------------------------------------------------------
     4. GALERIA HORIZONTAL ASSIMÉTRICA + FILTROS + DRAG + DOSSIÊ MODAL
     ------------------------------------------------------------------------ */
  const galleryTrack = document.getElementById("galleryTrack");
  const galleryStatus = document.getElementById("galleryStatus");
  const filterPills = Array.from(document.querySelectorAll(".filter-pill"));
  const galleryPrev = document.getElementById("galleryPrev");
  const galleryNext = document.getElementById("galleryNext");

  const dossierModal = document.getElementById("dossierModal");
  const dossierClose = document.getElementById("dossierClose");
  const dossierImg = document.getElementById("dossierImg");
  const dossierWebp = document.getElementById("dossierWebp");
  const dossierRoman = document.getElementById("dossierRoman");
  const dossierLocation = document.getElementById("dossierLocation");
  const dossierTitle = document.getElementById("dossierTitle");
  const dossierPrice = document.getElementById("dossierPrice");
  const dossierDesc = document.getElementById("dossierDesc");
  const dossierSpecs = document.getElementById("dossierSpecs");
  const dossierHighlights = document.getElementById("dossierHighlights");
  const dossierWaBtn = document.getElementById("dossierWaBtn");
  const dossierSimBtn = document.getElementById("dossierSimBtn");
  let activeDossier = null;

  const openDossier = (res) => {
    activeDossier = res;
    if (dossierWebp) dossierWebp.srcset = res.webp;
    if (dossierImg) {
      dossierImg.src = res.img;
      dossierImg.alt = res.name;
    }
    if (dossierRoman) dossierRoman.textContent = res.roman;
    if (dossierLocation) dossierLocation.textContent = res.location;
    if (dossierTitle) dossierTitle.textContent = res.name;
    if (dossierPrice) dossierPrice.textContent = formatBRL(res.price);
    if (dossierDesc) dossierDesc.textContent = res.desc;
    if (dossierSpecs) {
      dossierSpecs.innerHTML = `
        <div><dt>Área Privativa</dt><dd>${res.area}</dd></div>
        <div><dt>Terreno / Tipologia</dt><dd>${res.lot}</dd></div>
        <div><dt>Suítes</dt><dd>${res.suites}</dd></div>
        <div><dt>Garagem</dt><dd>${res.garage}</dd></div>
      `;
    }
    if (dossierHighlights) {
      dossierHighlights.innerHTML = res.highlights.map((h) => `<li>${h}</li>`).join("");
    }
    if (dossierWaBtn) {
      const msg = `Olá, gostaria de agendar uma visita privada e receber o dossiê completo da residência ${res.name} (${formatBRL(res.price)}).`;
      dossierWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    }
    if (dossierModal) {
      dossierModal.hidden = false;
      document.body.style.overflow = "hidden";
    }
  };

  const closeDossier = () => {
    if (!dossierModal) return;
    dossierModal.hidden = true;
    document.body.style.overflow = "";
  };

  dossierClose?.addEventListener("click", closeDossier);
  dossierModal?.addEventListener("click", (e) => {
    if (e.target === dossierModal) closeDossier();
  });

  const renderGallery = (category = "todas") => {
    if (!galleryTrack) return;
    const filtered =
      category === "todas" ? RESIDENCES : RESIDENCES.filter((item) => item.category === category);

    galleryTrack.innerHTML = filtered
      .map(
        (res) => `
        <button type="button" class="residence-card ${res.wide ? "is-wide" : ""}" data-id="${res.id}">
          <div class="residence-media">
            <picture>
              <source srcset="${res.webp}" type="image/webp" />
              <img src="${res.img}" alt="${res.name} — ${res.location}" loading="lazy" />
            </picture>
            <span class="residence-roman">${res.roman}</span>
          </div>
          <div class="residence-meta">
            <div class="residence-top-row">
              <h3 class="residence-name">${res.name}</h3>
              <span class="residence-price">${formatBRL(res.price)}</span>
            </div>
            <p class="residence-specs-line">${res.location} · ${res.area} · ${res.suites}</p>
            <span class="residence-cta">Abrir Dossiê</span>
          </div>
        </button>
      `
      )
      .join("");

    galleryTrack.scrollTo({ left: 0, behavior: "smooth" });
    if (galleryStatus) {
      galleryStatus.textContent =
        filtered.length === 1
          ? "Exibindo 1 residência exclusiva"
          : `Exibindo ${filtered.length} residências exclusivas`;
    }

    galleryTrack.querySelectorAll(".residence-card").forEach((card) => {
      card.addEventListener("click", () => {
        if (galleryTrack.dataset.moved === "1") return;
        const found = RESIDENCES.find((r) => r.id === card.dataset.id);
        if (found) openDossier(found);
      });
    });
  };

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      renderGallery(pill.dataset.filter || "todas");
    });
  });

  galleryPrev?.addEventListener("click", () => {
    galleryTrack?.scrollBy({ left: -420, behavior: "smooth" });
  });
  galleryNext?.addEventListener("click", () => {
    galleryTrack?.scrollBy({ left: 420, behavior: "smooth" });
  });

  // Mouse drag support on desktop gallery
  if (galleryTrack) {
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    galleryTrack.addEventListener("mousedown", (e) => {
      isDown = true;
      galleryTrack.dataset.moved = "0";
      galleryTrack.classList.add("is-dragging");
      startX = e.pageX - galleryTrack.offsetLeft;
      scrollLeft = galleryTrack.scrollLeft;
    });

    const stopDrag = () => {
      isDown = false;
      galleryTrack.classList.remove("is-dragging");
      setTimeout(() => {
        galleryTrack.dataset.moved = "0";
      }, 60);
    };

    galleryTrack.addEventListener("mouseleave", stopDrag);
    galleryTrack.addEventListener("mouseup", stopDrag);
    galleryTrack.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      const x = e.pageX - galleryTrack.offsetLeft;
      const walk = x - startX;
      if (Math.abs(walk) > 6) galleryTrack.dataset.moved = "1";
      galleryTrack.scrollLeft = scrollLeft - walk * 1.15;
    });
  }

  renderGallery("todas");

  /* ------------------------------------------------------------------------
     5. PILARES ARQUITETÔNICOS INTERATIVOS
     ------------------------------------------------------------------------ */
  const pillarTabs = Array.from(document.querySelectorAll(".pillar-tab"));
  const pillarTag = document.getElementById("pillarTag");
  const pillarTitle = document.getElementById("pillarTitle");
  const pillarDesc = document.getElementById("pillarDesc");
  const pillarSpecs = document.getElementById("pillarSpecs");

  pillarTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.pillar;
      const data = PILLARS[key];
      if (!data) return;

      pillarTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      if (pillarTag) pillarTag.textContent = data.tag;
      if (pillarTitle) pillarTitle.textContent = data.title;
      if (pillarDesc) pillarDesc.textContent = data.desc;
      if (pillarSpecs) {
        pillarSpecs.innerHTML = data.specs.map((s) => `<span>${s}</span>`).join("");
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. SIMULADOR PRIVADO DE FINANCIAMENTO (SAC / PRICE)
     ------------------------------------------------------------------------ */
  const simPresets = document.getElementById("simPresets");
  const simValue = document.getElementById("simValue");
  const simDown = document.getElementById("simDown");
  const simYears = document.getElementById("simYears");
  const simRate = document.getElementById("simRate");
  const simToggleBtns = Array.from(document.querySelectorAll(".sim-toggle-btn"));

  const simValueOut = document.getElementById("simValueOut");
  const simDownPctOut = document.getElementById("simDownPctOut");
  const simDownOut = document.getElementById("simDownOut");
  const simYearsOut = document.getElementById("simYearsOut");
  const simRateOut = document.getElementById("simRateOut");
  const simSelectedName = document.getElementById("simSelectedName");
  const simFirstLabel = document.getElementById("simFirstLabel");
  const simFirstOut = document.getElementById("simFirstOut");
  const simLastOut = document.getElementById("simLastOut");
  const simFinancedOut = document.getElementById("simFinancedOut");
  const simSummaryDownOut = document.getElementById("simSummaryDownOut");
  const simSendWhatsApp = document.getElementById("simSendWhatsApp");

  let simSystem = "SAC";
  let simRefTitle = "Casa Mirante do Rio";

  const calculateSim = () => {
    const propertyValue = Number(simValue?.value || 6800000);
    const downPct = Number(simDown?.value || 30);
    const years = Number(simYears?.value || 25);
    const annualRate = Number(simRate?.value || 10.4);

    const downValue = propertyValue * (downPct / 100);
    const financed = propertyValue - downValue;
    const months = years * 12;
    const monthlyRate = Math.pow(1 + annualRate / 100, 1 / 12) - 1;

    let firstInstallment = 0;
    let lastInstallment = 0;

    if (simSystem === "SAC") {
      const amort = financed / months;
      firstInstallment = amort + financed * monthlyRate;
      lastInstallment = amort + amort * monthlyRate;
    } else {
      const factor = (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
      firstInstallment = financed * factor;
      lastInstallment = firstInstallment;
    }

    if (simValueOut) simValueOut.textContent = formatBRL(propertyValue);
    if (simDownPctOut) simDownPctOut.textContent = `${downPct}%`;
    if (simDownOut) simDownOut.textContent = formatBRL(downValue);
    if (simYearsOut) simYearsOut.textContent = `${years} anos (${months} meses)`;
    if (simRateOut) simRateOut.textContent = `${annualRate.toFixed(1).replace(".", ",")}% a.a.`;
    if (simSelectedName) simSelectedName.textContent = `Referência: ${simRefTitle}`;
    if (simFirstLabel) {
      simFirstLabel.textContent = simSystem === "SAC" ? "Primeira parcela estimada (SAC)" : "Parcela fixa estimada (Price)";
    }
    if (simFirstOut) simFirstOut.textContent = formatBRL(firstInstallment);
    if (simLastOut) simLastOut.textContent = formatBRL(lastInstallment);
    if (simFinancedOut) simFinancedOut.textContent = formatBRL(financed);
    if (simSummaryDownOut) simSummaryDownOut.textContent = formatBRL(downValue);

    return { propertyValue, downPct, downValue, financed, years, annualRate, firstInstallment, lastInstallment };
  };

  if (simPresets) {
    simPresets.innerHTML = RESIDENCES.map(
      (r, idx) =>
        `<button type="button" class="sim-preset-btn ${idx === 0 ? "is-active" : ""}" data-price="${r.price}" data-name="${r.name}">${r.roman} · ${r.name}</button>`
    ).join("");

    simPresets.querySelectorAll(".sim-preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        simPresets.querySelectorAll(".sim-preset-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        if (simValue) simValue.value = btn.dataset.price;
        simRefTitle = btn.dataset.name || "Valor personalizado";
        calculateSim();
      });
    });
  }

  [simValue, simDown, simYears, simRate].forEach((input) => {
    input?.addEventListener("input", () => {
      if (input === simValue) {
        const match = RESIDENCES.find((r) => r.price === Number(simValue.value));
        simRefTitle = match ? match.name : "Valor personalizado";
        simPresets?.querySelectorAll(".sim-preset-btn").forEach((b) => {
          b.classList.toggle("is-active", Number(b.dataset.price) === Number(simValue.value));
        });
      }
      calculateSim();
    });
  });

  simToggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      simToggleBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      simSystem = btn.dataset.system || "SAC";
      calculateSim();
    });
  });

  dossierSimBtn?.addEventListener("click", () => {
    if (!activeDossier) return;
    if (simValue) simValue.value = String(activeDossier.price);
    simRefTitle = activeDossier.name;
    simPresets?.querySelectorAll(".sim-preset-btn").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.name === activeDossier.name);
    });
    calculateSim();
    closeDossier();
    document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" });
  });

  simSendWhatsApp?.addEventListener("click", () => {
    const s = calculateSim();
    const msg =
      `Olá, Eduardo! Fiz uma simulação no site da VALMORA:\n` +
      `• Referência: ${simRefTitle}\n` +
      `• Valor do imóvel: ${formatBRL(s.propertyValue)}\n` +
      `• Entrada (${s.downPct}%): ${formatBRL(s.downValue)}\n` +
      `• Financiado: ${formatBRL(s.financed)} em ${s.years} anos (${simSystem})\n` +
      `• Parcela inicial estimada: ${formatBRL(s.firstInstallment)}\n` +
      `Gostaria de conversar sobre as condições reais.`;
    openWhatsApp(msg);
  });

  calculateSim();

  /* ------------------------------------------------------------------------
     7. ACORDEÃO DE METODOLOGIA (EXPERTISE)
     ------------------------------------------------------------------------ */
  const expertiseRows = Array.from(document.querySelectorAll(".expertise-row"));
  expertiseRows.forEach((row) => {
    const trigger = row.querySelector(".expertise-trigger");
    const panel = row.querySelector(".expertise-panel");
    trigger?.addEventListener("click", () => {
      const willOpen = !row.classList.contains("is-open");
      expertiseRows.forEach((r) => {
        r.classList.remove("is-open");
        r.querySelector(".expertise-trigger")?.setAttribute("aria-expanded", "false");
        const p = r.querySelector(".expertise-panel");
        if (p) p.hidden = true;
      });
      if (willOpen) {
        row.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        if (panel) panel.hidden = false;
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. FORMULÁRIO DE ATENDIMENTO PRIVADO -> WHATSAPP
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("leadName")?.value.trim() || "";
    const goal = document.getElementById("leadGoal")?.value || "";
    const budget = document.getElementById("leadBudget")?.value || "";
    const notes = document.getElementById("leadNotes")?.value.trim() || "";

    if (!name) {
      if (formFeedback) formFeedback.textContent = "Informe seu nome para iniciarmos o atendimento.";
      document.getElementById("leadName")?.focus();
      return;
    }

    if (formFeedback) formFeedback.textContent = "Abrindo conversa privada no WhatsApp...";
    const msg =
      `Olá, Eduardo! Sou ${name} e gostaria de iniciar um atendimento privado na VALMORA.\n` +
      `• Objetivo: ${goal}\n` +
      `• Faixa patrimonial: ${budget}` +
      (notes ? `\n• Preferências: ${notes}` : "");
    openWhatsApp(msg);
  });

  /* ------------------------------------------------------------------------
     9. MODAL LGPD & TECLA ESCAPE GLOBAL
     ------------------------------------------------------------------------ */
  const lgpdModal = document.getElementById("lgpdModal");
  const lgpdOpen = document.getElementById("lgpdOpen");
  const lgpdClose = document.getElementById("lgpdClose");

  const closeLgpd = () => {
    if (!lgpdModal) return;
    lgpdModal.hidden = true;
    document.body.style.overflow = "";
  };

  lgpdOpen?.addEventListener("click", () => {
    if (!lgpdModal) return;
    lgpdModal.hidden = false;
    document.body.style.overflow = "hidden";
  });
  lgpdClose?.addEventListener("click", closeLgpd);
  lgpdModal?.addEventListener("click", (e) => {
    if (e.target === lgpdModal) closeLgpd();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setMenuOpen(false);
      closeDossier();
      closeLgpd();
    }
  });
})();
