/* ==========================================================================
   VALMORA v5 — Quiet Luxury Minimalism
   Hero Limpa · Mesma Residência Dia/Noite com Auto-Demo · 4 Geometrias de Modais
   ========================================================================== */

(() => {
  const WHATSAPP_NUMBER = "5599984731371";
  const STORAGE_SAVED = "valmora_v5_saved";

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
      id: "vila-do-parque",
      roman: "II",
      name: "Casa Térrea Vila do Parque",
      category: "condominio",
      location: "Cond. Eco Park · Imperatriz – MA",
      price: 890000,
      area: "185 m²",
      lot: "300 m²",
      suites: "3 Suítes",
      garage: "2 Vagas",
      wide: true,
      img: "assets/img/residencia-06.jpg",
      webp: "assets/img/residencia-06.webp",
      desc: "Casa térrea prática e luminosa em condomínio fechado, com fachada em ripado natural, pedra rústica e garagem coberta para dois veículos.",
      highlights: [
        "Planta térrea funcional sem degraus e integração sala-cozinha",
        "Área gourmet coberta com churrasqueira e quintal gramado",
        "Condomínio com portaria 24h, quadra e parque infantil"
      ]
    },
    {
      id: "pavilhao-cedro",
      roman: "III",
      name: "Pavilhão Cedro & Vidro",
      category: "condominio",
      location: "Reserva Imperial · Imperatriz – MA",
      price: 5200000,
      area: "540 m²",
      lot: "900 m²",
      suites: "4 Suítes",
      garage: "4 Vagas",
      wide: false,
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
      id: "sobrado-alvorada",
      roman: "IV",
      name: "Sobrado Alvorada",
      category: "condominio",
      location: "Cond. Quinta do Sol · Imperatriz – MA",
      price: 1150000,
      area: "215 m²",
      lot: "320 m²",
      suites: "3 Suítes",
      garage: "2 Vagas",
      wide: true,
      img: "assets/img/residencia-07.jpg",
      webp: "assets/img/residencia-07.webp",
      desc: "Sobrado contemporâneo de linhas limpas com sacada em vidro, brises metálicos e setorização íntima reservada no pavimento superior.",
      highlights: [
        "Suíte do casal com closet, varanda privativa e persiana automatizada",
        "Sala de estar e jantar integradas com iluminação natural",
        "Infraestrutura pronta para energia solar e ar-condicionado"
      ]
    },
    {
      id: "cobertura-horizonte",
      roman: "V",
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
      id: "casa-varanda-gourmet",
      roman: "VI",
      name: "Casa Varanda Gourmet",
      category: "condominio",
      location: "Cond. Jardins do Lago · Imperatriz – MA",
      price: 940000,
      area: "195 m²",
      lot: "330 m²",
      suites: "3 Suítes",
      garage: "2 Vagas",
      wide: true,
      img: "assets/img/residencia-08.jpg",
      webp: "assets/img/residencia-08.webp",
      desc: "Residência térrea aconchegante com varanda gourmet em forro amadeirado, bancada em pedra natural e piscina compacta com jardim privativo.",
      highlights: [
        "Espaço gourmet completo integrado à piscina aquecida",
        "Piso atérmico em pedra natural no deck e muros com cerca viva",
        "Cozinha planejada com despensa e área de serviço reservada"
      ]
    },
    {
      id: "villa-basalto",
      roman: "VII",
      name: "Villa Basalto & Freijó",
      category: "condominio",
      location: "Jardins de Imperatriz – MA",
      price: 7900000,
      area: "760 m²",
      lot: "1.350 m²",
      suites: "5 Suítes",
      garage: "6 Vagas",
      wide: false,
      img: "assets/img/residencia-04.jpg",
      webp: "assets/img/residencia-04.webp",
      desc: "Pátio interno brutalista em concreto ripado e brises de freijó, contornado por piscina em basalto escuro sob palmeiras.",
      highlights: [
        "Pátio central com microclima natural e ventilação cruzada",
        "Raia de natação de 22 metros revestida em pedra basalto",
        "Escritório independente com acesso reservado"
      ]
    },
    {
      id: "sobrado-esquina-cedro",
      roman: "VIII",
      name: "Sobrado Esquina do Cedro",
      category: "condominio",
      location: "Cond. Portal das Águas · Imperatriz – MA",
      price: 1380000,
      area: "245 m²",
      lot: "390 m²",
      suites: "4 Quartos",
      garage: "3 Vagas",
      wide: true,
      img: "assets/img/residencia-09.jpg",
      webp: "assets/img/residencia-09.webp",
      desc: "Sobrado de esquina com hall envidraçado em pé-direito duplo, painéis amadeirados e fachada ventilada voltada para o nascente.",
      highlights: [
        "Lote de esquina com duas frentes ajardinadas e excelente ventilação",
        "Quarto reversível no térreo ideal para escritório ou hóspedes",
        "Garagem coberta com acesso lateral direto para o quintal"
      ]
    },
    {
      id: "espelho-azul",
      roman: "IX",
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
    },
    {
      id: "casa-linha-clara",
      roman: "X",
      name: "Casa Térrea Linha Clara",
      category: "condominio",
      location: "Cond. Recanto Verde · Imperatriz – MA",
      price: 780000,
      area: "165 m²",
      lot: "275 m²",
      suites: "3 Quartos",
      garage: "2 Vagas",
      wide: true,
      img: "assets/img/residencia-10.jpg",
      webp: "assets/img/residencia-10.webp",
      desc: "Projeto térreo atual e acolhedor com volumetria em concreto claro, porta pivotante em madeira e living iluminado por pele de vidro.",
      highlights: [
        "Excelente custo-benefício em condomínio familiar tranquilo",
        "Sala com pé-direito elevado de 4,2 m e jardim frontal planejado",
        "Suíte principal com porta-balcão para o jardim dos fundos"
      ]
    },
    {
      id: "sobrado-jardim-interno",
      roman: "XI",
      name: "Sobrado Jardim Interno",
      category: "condominio",
      location: "Cond. Bela Vista · Imperatriz – MA",
      price: 1490000,
      area: "260 m²",
      lot: "400 m²",
      suites: "3 Suítes + Escritório",
      garage: "2 Vagas",
      wide: false,
      img: "assets/img/residencia-11.jpg",
      webp: "assets/img/residencia-11.webp",
      desc: "Sobrado familiar com base revestida em pedra natural, portas de correr amplas e varanda sombreada voltada para o gramado privativo.",
      highlights: [
        "Integração total entre sala, cozinha gourmet e varanda externa",
        "Quintal gramado amplo com paisagismo e iluminação indireta",
        "Escritório privativo e 3 suítes bem distribuídas no piso superior"
      ]
    }
  ];

  const HERO_SCENES = [
    { kicker: "VALMORA · IMPERATRIZ – MA", title: "Arquitetura que <em>permanece.</em>" },
    { kicker: "BEIRA-RIO · CONCRETO & VIDRO", title: "Vãos livres, luz e <em>silêncio.</em>" },
    { kicker: "JARDINS · PAISAGEM PRIVATIVA", title: "Onde abrigo encontra <em>horizonte.</em>" },
    { kicker: "INTERIORES · TRAVERTINO & LINHO", title: "Matéria nobre <em>sem excessos.</em>" }
  ];

  const HOTSPOTS = {
    beiral: {
      kicker: "CONFORTO TÉRMICO · IMPERATRIZ",
      title: "Balanço estrutural que protege a fachada do sol da tarde.",
      desc: "Beiral monolítico em concreto aparente com forro ripado em madeira nobre e luz linear 2700K embutida, reduzindo em até 6°C o calor interno."
    },
    vidro: {
      kicker: "ESQUADRIAS PISO-TETO · ACÚSTICA",
      title: "Transparência total sem abrir mão do silêncio.",
      desc: "Vidros laminados duplos com filtro UV 99% e perfis recolhíveis que unem sala de estar, varanda e piscina em um único plano."
    },
    raia: {
      kicker: "LAZER PRIVATIVO · PEDRA NATURAL",
      title: "Raia de borda infinita com deck atérmico em travertino.",
      desc: "Tratamento automatizado por ozônio, aquecimento solar integrado e iluminação subaquática dimerizável para o entardecer."
    },
    jardim: {
      kicker: "PRIVACIDADE PERIMETRAL · PAISAGISMO",
      title: "Cinturão verde tropical com irrigação inteligente.",
      desc: "Palmeiras adultas e folhagens nativas que formam barreira visual natural, preservando o silêncio e o microclima da residência."
    }
  };

  const PILLARS = {
    luz: {
      tag: "ORIENTAÇÃO SOLAR & CONFORTO TÉRMICO",
      title: "A luz como matéria estrutural.",
      desc: "Selecionamos projetos cuja implantação privilegia ventilação cruzada, beirais profundos e insolação matinal filtrada — desenhando sombras vivas ao longo do dia.",
      specs: ["Beirais de 2,4 m a 4,0 m", "Esquadrias piso-teto termoacústicas", "Iluminação cênica 2700K"]
    },
    materialidade: {
      tag: "PEDRA, MADEIRA & CONCRETO APARENTE",
      title: "Materiais que envelhecem com nobreza.",
      desc: "Priorizamos superfícies honestas e atemporais: travertino bruto, concreto ripado, basalto e madeiras brasileiras certificadas.",
      specs: ["Travertino romano levigado", "Freijó e cedro maciço", "Metais escovados de alta durabilidade"]
    },
    proporcao: {
      tag: "ESCALA HUMANA & FLUIDEZ DE PLANTA",
      title: "Amplitude sem perder o acolhimento.",
      desc: "Cada residência passa por análise de circulação, setorização íntima e relação entre pé-direito e mobiliário.",
      specs: ["Integração social contínua", "Ala íntima acusticamente isolada", "Circulação de serviço independente"]
    },
    paisagem: {
      tag: "ENTORNO, PRIVACIDADE & HORIZONTE",
      title: "Vistas definitivas e silêncio protegido.",
      desc: "Avaliamos gabaritos vizinhos, topografia e recuos estratégicos para assegurar privacidade visual e valorização consistente.",
      specs: ["Paisagismo tropical consolidado", "Recuos de privacidade absoluta", "Eixos nobres de Imperatriz – MA"]
    }
  };

  const formatBRL = (v) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0
    }).format(v);

  const openWhatsApp = (msg) =>
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");

  const readSaved = () => {
    try {
      const p = JSON.parse(localStorage.getItem(STORAGE_SAVED) || "[]");
      return Array.isArray(p) ? p : [];
    } catch {
      return [];
    }
  };

  const writeSaved = (arr) => {
    try {
      localStorage.setItem(STORAGE_SAVED, JSON.stringify(arr));
    } catch {
      // Silencioso em modo privado
    }
  };

  let savedIds = readSaved();
  let activeDossier = null;

  /* ------------------------------------------------------------------------
     1. PRELOADER SPLIT VERTICAL (0.7s)
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById("preloader");
  const preloaderNum = document.getElementById("preloaderNum");
  const preloaderBar = document.getElementById("preloaderBar");
  if (preloader) {
    let val = 0;
    const step = () => {
      val = Math.min(100, val + 10);
      if (preloaderNum) preloaderNum.textContent = String(val).padStart(3, "0");
      if (preloaderBar) preloaderBar.style.width = `${val}%`;
      if (val < 100) {
        requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          preloader.classList.add("is-done");
          setTimeout(() => {
            preloader.hidden = true;
          }, 700);
        }, 80);
      }
    };
    requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
     2. TOAST & GERENCIADOR CENTRAL DE MODAIS
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (txt) => {
    if (!toastEl) return;
    toastEl.textContent = txt;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2500);
  };

  const modalStack = [];
  let lastFocused = null;
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileMenuBackdrop = document.getElementById("mobileMenuBackdrop");
  const menuToggle = document.getElementById("menuToggle");

  const syncScrollLock = () => {
    const menuOpen = mobileMenu && !mobileMenu.hidden;
    document.body.style.overflow = modalStack.length > 0 || menuOpen ? "hidden" : "";
  };

  const openModal = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (!modalStack.includes(id)) {
      if (modalStack.length === 0) lastFocused = document.activeElement;
      modalStack.push(id);
    }
    el.hidden = false;
    syncScrollLock();
  };

  const closeModal = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = true;
    const idx = modalStack.indexOf(id);
    if (idx !== -1) modalStack.splice(idx, 1);
    syncScrollLock();
    if (modalStack.length === 0 && lastFocused instanceof HTMLElement) {
      lastFocused.focus({ preventScroll: true });
      lastFocused = null;
    }
  };

  document.querySelectorAll("[data-close-modal]").forEach((btn) =>
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal))
  );
  document.querySelectorAll(".modal-backdrop").forEach((bd) =>
    bd.addEventListener("click", (e) => {
      if (e.target === bd) closeModal(bd.id);
    })
  );

  const setMenuOpen = (open) => {
    if (!mobileMenu || !mobileMenuBackdrop || !menuToggle) return;
    mobileMenu.hidden = !open;
    mobileMenuBackdrop.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
    syncScrollLock();
  };

  menuToggle?.addEventListener("click", () => setMenuOpen(mobileMenu.hidden));
  document.getElementById("mobileMenuClose")?.addEventListener("click", () => setMenuOpen(false));
  mobileMenuBackdrop?.addEventListener("click", () => setMenuOpen(false));
  mobileMenu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenuOpen(false)));

  window.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (mobileMenu && !mobileMenu.hidden) {
      setMenuOpen(false);
      return;
    }
    if (modalStack.length > 0) closeModal(modalStack[modalStack.length - 1]);
  });

  /* ------------------------------------------------------------------------
     3. HERO MINIMALISTA — WIPE DIAGONAL AUTOMÁTICO + TRILHO HAIRLINE
     ------------------------------------------------------------------------ */
  const heroPlates = Array.from(document.querySelectorAll(".hero-plate"));
  const railSegs = Array.from(document.querySelectorAll(".rail-seg"));
  const heroKicker = document.getElementById("heroKicker");
  const heroTitle = document.getElementById("heroTitle");

  let heroIdx = 0;
  let heroTimer = null;

  const setHeroPlate = (idx) => {
    heroIdx = (idx + HERO_SCENES.length) % HERO_SCENES.length;
    const sc = HERO_SCENES[heroIdx];
    heroPlates.forEach((p, i) => p.classList.toggle("is-active", i === heroIdx));
    railSegs.forEach((s, i) => {
      s.classList.toggle("is-active", i === heroIdx);
      s.setAttribute("aria-selected", String(i === heroIdx));
    });
    if (heroKicker) heroKicker.textContent = sc.kicker;
    if (heroTitle) heroTitle.innerHTML = sc.title;
  };

  const resetHeroTimer = () => {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => setHeroPlate(heroIdx + 1), 5600);
  };

  railSegs.forEach((seg) =>
    seg.addEventListener("click", () => {
      setHeroPlate(Number(seg.dataset.plateBtn || 0));
      resetHeroTimer();
    })
  );

  setHeroPlate(0);
  resetHeroTimer();

  /* ------------------------------------------------------------------------
     4. PROGRESSO + HEADER ADAPTATIVO + MANIFESTO PALAVRA POR PALAVRA
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById("siteHeader");
  const scrollProgressBar = document.getElementById("scrollProgressBar");
  const manifestoSection = document.getElementById("manifesto");
  const manifestoEl = document.getElementById("manifestoText");
  let manifestoWords = [];
  let manifestoInView = false;

  if (manifestoEl) {
    manifestoEl.innerHTML = manifestoEl.textContent
      .trim()
      .split(/\s+/)
      .map((w) => `<span class="manifesto-word">${w}</span>`)
      .join(" ");
    manifestoWords = Array.from(manifestoEl.querySelectorAll(".manifesto-word"));
  }

  if (manifestoSection) {
    new IntersectionObserver(
      (entries) => {
        manifestoInView = entries[0]?.isIntersecting || false;
      },
      { rootMargin: "120px 0px 120px 0px" }
    ).observe(manifestoSection);
  }

  let scrollTick = false;
  const onScroll = () => {
    scrollTick = false;
    const y = window.scrollY || window.pageYOffset;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    if (scrollProgressBar) scrollProgressBar.style.transform = `scaleX(${Math.min(1, y / maxScroll)})`;

    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", y > 24);
      if (manifestoSection) {
        const r = manifestoSection.getBoundingClientRect();
        siteHeader.classList.toggle("is-light", r.top <= 64 && r.bottom >= 64);
      }
    }

    if (manifestoInView && manifestoSection && manifestoWords.length) {
      const r = manifestoSection.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.88;
      const progress = Math.max(0, Math.min(1, (start - r.top) / (start + r.height * 0.25)));
      const lit = Math.round(progress * manifestoWords.length);
      manifestoWords.forEach((w, i) => w.classList.toggle("is-lit", i < lit));
    }
  };

  window.addEventListener("scroll", () => {
    if (!scrollTick) {
      scrollTick = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     5. GALERIA ASSIMÉTRICA + SKEW + SELEÇÃO PRIVADA
     ------------------------------------------------------------------------ */
  const galleryTrack = document.getElementById("galleryTrack");
  const galleryStatus = document.getElementById("galleryStatus");
  const openSavedDrawerBtn = document.getElementById("openSavedDrawerBtn");
  const savedCount = document.getElementById("savedCount");
  let currentCategory = "todas";

  const syncSavedBadge = () => {
    if (savedCount) savedCount.textContent = String(savedIds.length);
    if (openSavedDrawerBtn) openSavedDrawerBtn.hidden = savedIds.length === 0;
  };

  const toggleSaved = (id) => {
    const res = RESIDENCES.find((r) => r.id === id);
    if (!res) return;
    if (savedIds.includes(id)) {
      savedIds = savedIds.filter((x) => x !== id);
      showToast(`${res.name} removida da seleção.`);
    } else {
      savedIds.push(id);
      showToast(`${res.name} salva na Seleção Privada.`);
    }
    writeSaved(savedIds);
    syncSavedBadge();
    renderGallery(currentCategory);
    if (activeDossier && activeDossier.id === id) syncDossierSaveBtn(id);
  };

  const renderGallery = (cat = "todas") => {
    currentCategory = cat;
    if (!galleryTrack) return;
    const list = cat === "todas" ? RESIDENCES : RESIDENCES.filter((r) => r.category === cat);

    galleryTrack.innerHTML = list
      .map((res) => {
        const isSaved = savedIds.includes(res.id);
        return `
          <article class="residence-card ${res.wide ? "is-wide" : ""}" data-open-id="${res.id}">
            <div class="residence-media">
              <picture>
                <source srcset="${res.webp}" type="image/webp" />
                <img src="${res.img}" alt="${res.name} — ${res.location}" loading="lazy" decoding="async" />
              </picture>
              <span class="residence-roman">${res.roman}</span>
              <button type="button" class="residence-save-btn ${isSaved ? "is-saved" : ""}" data-save-id="${res.id}" aria-label="Salvar ${res.name}">
                ${isSaved ? "&#9829;" : "&#9825;"}
              </button>
            </div>
            <div class="residence-meta">
              <div class="residence-top-row">
                <h3 class="residence-name">${res.name}</h3>
                <span class="residence-price">${formatBRL(res.price)}</span>
              </div>
              <p class="residence-specs-line">${res.location} · ${res.area} · ${res.suites}</p>
            </div>
          </article>
        `;
      })
      .join("");

    if (galleryStatus) {
      galleryStatus.textContent = `${list.length} residências · Alto padrão & Condomínios`;
    }

    galleryTrack.querySelectorAll("[data-save-id]").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleSaved(btn.dataset.saveId);
      })
    );
    galleryTrack.querySelectorAll("[data-open-id]").forEach((card) =>
      card.addEventListener("click", () => {
        if (galleryTrack.dataset.moved === "1") return;
        const found = RESIDENCES.find((r) => r.id === card.dataset.openId);
        if (found) openDossier(found);
      })
    );
  };

  filterPills.forEach((p) =>
    p.addEventListener("click", () => {
      filterPills.forEach((x) => x.classList.remove("is-active"));
      p.classList.add("is-active");
      renderGallery(p.dataset.filter || "todas");
      galleryTrack?.scrollTo({ left: 0, behavior: "smooth" });
    })
  );

  document.getElementById("galleryPrev")?.addEventListener("click", () => galleryTrack?.scrollBy({ left: -400, behavior: "smooth" }));
  document.getElementById("galleryNext")?.addEventListener("click", () => galleryTrack?.scrollBy({ left: 400, behavior: "smooth" }));

  if (galleryTrack) {
    let down = false;
    let startX = 0;
    let startScroll = 0;
    let lastScroll = 0;
    let skewReset = null;

    galleryTrack.addEventListener("scroll", () => {
      const delta = galleryTrack.scrollLeft - lastScroll;
      lastScroll = galleryTrack.scrollLeft;
      const skew = Math.max(-2.6, Math.min(2.6, delta * 0.07));
      galleryTrack.querySelectorAll(".residence-card").forEach((c) => {
        c.style.transform = `skewX(${skew}deg)`;
      });
      clearTimeout(skewReset);
      skewReset = setTimeout(() => {
        galleryTrack.querySelectorAll(".residence-card").forEach((c) => {
          c.style.transform = "";
        });
      }, 110);
    }, { passive: true });

    galleryTrack.addEventListener("mousedown", (e) => {
      down = true;
      galleryTrack.dataset.moved = "0";
      galleryTrack.classList.add("is-dragging");
      startX = e.pageX - galleryTrack.offsetLeft;
      startScroll = galleryTrack.scrollLeft;
    });

    const endDrag = () => {
      down = false;
      galleryTrack.classList.remove("is-dragging");
      setTimeout(() => {
        galleryTrack.dataset.moved = "0";
      }, 60);
    };

    window.addEventListener("mouseup", endDrag);
    galleryTrack.addEventListener("mouseleave", endDrag);
    galleryTrack.addEventListener("mousemove", (e) => {
      if (!down) return;
      const walk = e.pageX - galleryTrack.offsetLeft - startX;
      if (Math.abs(walk) > 6) galleryTrack.dataset.moved = "1";
      galleryTrack.scrollLeft = startScroll - walk * 1.15;
    });
  }

  /* ------------------------------------------------------------------------
     6. CORTINA INTERATIVA DIA <-> NOITE (MESMA CASA) + AUTO-DEMO SUAVE
     ------------------------------------------------------------------------ */
  const curtainCompare = document.getElementById("curtainCompare");
  const curtainRange = document.getElementById("curtainRange");
  const curtainBefore = document.getElementById("curtainBefore");
  const curtainDivider = document.getElementById("curtainDivider");
  let userTouchedCurtain = false;

  const updateCurtain = (pct) => {
    if (curtainBefore) curtainBefore.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    if (curtainDivider) curtainDivider.style.left = `${pct}%`;
    if (curtainRange) curtainRange.value = String(Math.round(pct));
  };

  curtainRange?.addEventListener("input", () => {
    userTouchedCurtain = true;
    updateCurtain(Number(curtainRange.value));
  });
  updateCurtain(58);

  // Animação automática demonstrativa ao entrar na tela (para mostrar Dia -> Noite sozinho)
  if (curtainCompare) {
    let demoRan = false;
    new IntersectionObserver(
      (entries, obs) => {
        if (!entries[0]?.isIntersecting || demoRan || userTouchedCurtain) return;
        demoRan = true;
        obs.disconnect();
        const t0 = performance.now();
        const dur = 2000;
        const animateDemo = (now) => {
          if (userTouchedCurtain) return;
          const p = Math.min(1, (now - t0) / dur);
          const wave = 58 - Math.sin(p * Math.PI * 2) * 26;
          updateCurtain(wave);
          if (p < 1) requestAnimationFrame(animateDemo);
        };
        requestAnimationFrame(animateDemo);
      },
      { threshold: 0.45 }
    ).observe(curtainCompare);
  }

  document.querySelectorAll("[data-hs]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const data = HOTSPOTS[btn.dataset.hs];
      if (!data) return;
      document.querySelectorAll("[data-hs]").forEach((b) => b.classList.toggle("is-active", b === btn));
      document.getElementById("hsKicker").textContent = data.kicker;
      document.getElementById("hsTitle").textContent = data.title;
      document.getElementById("hsDesc").textContent = data.desc;
    })
  );

  /* ------------------------------------------------------------------------
     7. PILARES & SIMULADOR SAC / PRICE
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".pillar-tab").forEach((tab) =>
    tab.addEventListener("click", () => {
      const data = PILLARS[tab.dataset.pillar];
      if (!data) return;
      document.querySelectorAll(".pillar-tab").forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      document.getElementById("pillarTag").textContent = data.tag;
      document.getElementById("pillarTitle").textContent = data.title;
      document.getElementById("pillarDesc").textContent = data.desc;
      document.getElementById("pillarSpecs").innerHTML = data.specs.map((s) => `<span>${s}</span>`).join("");
    })
  );

  const simPresets = document.getElementById("simPresets");
  const simValue = document.getElementById("simValue");
  const simDown = document.getElementById("simDown");
  const simYears = document.getElementById("simYears");
  const simRate = document.getElementById("simRate");
  let simSystem = "SAC";
  let simRef = "Casa Mirante do Rio";

  const calcSim = () => {
    const val = Number(simValue?.value || 6800000);
    const downPct = Number(simDown?.value || 30);
    const years = Number(simYears?.value || 25);
    const rate = Number(simRate?.value || 10.4);
    const downVal = val * (downPct / 100);
    const financed = val - downVal;
    const months = years * 12;
    const mRate = Math.pow(1 + rate / 100, 1 / 12) - 1;

    let first = 0;
    let last = 0;
    if (simSystem === "SAC") {
      const amort = financed / months;
      first = amort + financed * mRate;
      last = amort + amort * mRate;
    } else {
      const f = (mRate * Math.pow(1 + mRate, months)) / (Math.pow(1 + mRate, months) - 1);
      first = financed * f;
      last = first;
    }

    document.getElementById("simValueOut").textContent = formatBRL(val);
    document.getElementById("simDownPctOut").textContent = `${downPct}%`;
    document.getElementById("simDownOut").textContent = formatBRL(downVal);
    document.getElementById("simYearsOut").textContent = `${years} anos (${months} meses)`;
    document.getElementById("simRateOut").textContent = `${rate.toFixed(1).replace(".", ",")}% a.a.`;
    document.getElementById("simSelectedName").textContent = `Referência: ${simRef}`;
    document.getElementById("simFirstLabel").textContent =
      simSystem === "SAC" ? "Primeira parcela estimada (SAC)" : "Parcela fixa estimada (Price)";
    document.getElementById("simFirstOut").textContent = formatBRL(first);
    document.getElementById("simLastOut").textContent = formatBRL(last);
    document.getElementById("simFinancedOut").textContent = formatBRL(financed);
    document.getElementById("simSummaryDownOut").textContent = formatBRL(downVal);
    return { val, downPct, downVal, financed, years, first };
  };

  if (simPresets) {
    simPresets.innerHTML = RESIDENCES.map(
      (r, i) => `<button type="button" class="sim-preset-btn ${i === 0 ? "is-active" : ""}" data-price="${r.price}" data-name="${r.name}">${r.roman} · ${r.name}</button>`
    ).join("");
    simPresets.querySelectorAll(".sim-preset-btn").forEach((b) =>
      b.addEventListener("click", () => {
        simPresets.querySelectorAll(".sim-preset-btn").forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
        if (simValue) simValue.value = b.dataset.price;
        simRef = b.dataset.name || "Valor personalizado";
        calcSim();
      })
    );
  }

  [simValue, simDown, simYears, simRate].forEach((inp) => inp?.addEventListener("input", calcSim));
  document.querySelectorAll(".sim-toggle-btn").forEach((b) =>
    b.addEventListener("click", () => {
      document.querySelectorAll(".sim-toggle-btn").forEach((x) => x.classList.remove("is-active"));
      b.classList.add("is-active");
      simSystem = b.dataset.system || "SAC";
      calcSim();
    })
  );

  document.getElementById("simSendWhatsApp")?.addEventListener("click", () => {
    const s = calcSim();
    openWhatsApp(
      `Olá, Eduardo! Fiz uma simulação no site da VALMORA:\n• Referência: ${simRef}\n• Valor: ${formatBRL(s.val)}\n• Entrada (${s.downPct}%): ${formatBRL(s.downVal)}\n• Financiado: ${formatBRL(s.financed)} em ${s.years} anos (${simSystem})\n• Parcela inicial: ${formatBRL(s.first)}`
    );
  });

  /* ------------------------------------------------------------------------
     8. MODAIS MULTIDIRECIONAIS (SPLIT, BOTTOM-SHEET, DRAWER, DIAGONAL)
     ------------------------------------------------------------------------ */
  const dossierSaveBtn = document.getElementById("dossierSaveBtn");
  const syncDossierSaveBtn = (id) => {
    if (dossierSaveBtn) dossierSaveBtn.textContent = savedIds.includes(id) ? "Salvo ♥" : "Salvar";
  };

  const openDossier = (res) => {
    activeDossier = res;
    document.getElementById("dossierWebp").srcset = res.webp;
    const img = document.getElementById("dossierImg");
    img.src = res.img;
    img.alt = res.name;
    document.getElementById("dossierRoman").textContent = res.roman;
    document.getElementById("dossierLocation").textContent = res.location;
    document.getElementById("dossierTitle").textContent = res.name;
    document.getElementById("dossierPrice").textContent = formatBRL(res.price);
    document.getElementById("dossierDesc").textContent = res.desc;
    document.getElementById("dossierSpecs").innerHTML = `
      <div><dt>Área Privativa</dt><dd>${res.area}</dd></div>
      <div><dt>Terreno / Tipologia</dt><dd>${res.lot}</dd></div>
      <div><dt>Suítes</dt><dd>${res.suites}</dd></div>
      <div><dt>Garagem</dt><dd>${res.garage}</dd></div>
    `;
    document.getElementById("dossierHighlights").innerHTML = res.highlights.map((h) => `<li>${h}</li>`).join("");
    syncDossierSaveBtn(res.id);
    openModal("dossierModal");
  };

  dossierSaveBtn?.addEventListener("click", () => activeDossier && toggleSaved(activeDossier.id));

  document.getElementById("dossierSimBtn")?.addEventListener("click", () => {
    if (!activeDossier) return;
    if (simValue) simValue.value = String(activeDossier.price);
    simRef = activeDossier.name;
    calcSim();
    closeModal("dossierModal");
    requestAnimationFrame(() => document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" }));
  });

  const visitRes = document.getElementById("visitRes");
  const visitDate = document.getElementById("visitDate");
  if (visitRes) {
    visitRes.innerHTML =
      `<option value="Curadoria Personalizada">Quero indicação personalizada</option>` +
      RESIDENCES.map((r) => `<option value="${r.name}">${r.roman} · ${r.name}</option>`).join("");
  }
  if (visitDate) {
    const t = new Date().toISOString().split("T")[0];
    visitDate.min = t;
    visitDate.value = t;
  }

  const openVisit = (resName = null) => {
    if (visitRes && resName) visitRes.value = resName;
    openModal("visitModal");
  };

  document.getElementById("dossierVisitBtn")?.addEventListener("click", () => {
    const name = activeDossier?.name || null;
    closeModal("dossierModal");
    openVisit(name);
  });
  document.getElementById("footerOpenVisitBtn")?.addEventListener("click", () => openVisit());
  document.getElementById("mobileOpenVisit")?.addEventListener("click", () => {
    setMenuOpen(false);
    openVisit();
  });

  document.getElementById("visitForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("visitName")?.value.trim();
    if (!name) {
      showToast("Informe seu nome para agendar.");
      return;
    }
    const dateFmt = (visitDate?.value || "").split("-").reverse().join("/");
    closeModal("visitModal");
    showToast("Abrindo confirmação no WhatsApp...");
    openWhatsApp(
      `Olá, Eduardo! Sou ${name} e gostaria de agendar uma visita privada:\n• Residência: ${visitRes?.value}\n• Data: ${dateFmt}\n• Horário: ${document.getElementById("visitShift")?.value}`
    );
  });

  const renderSavedDrawer = () => {
    const listEl = document.getElementById("savedList");
    const footEl = document.getElementById("savedFoot");
    if (!listEl || !footEl) return;
    const items = savedIds.map((id) => RESIDENCES.find((r) => r.id === id)).filter(Boolean);
    footEl.hidden = items.length === 0;
    if (!items.length) {
      listEl.innerHTML = `<p style="color:var(--ink-muted);font-size:0.9rem;">Nenhuma residência salva ainda.</p>`;
      return;
    }
    listEl.innerHTML = items
      .map(
        (r) => `
        <div class="saved-row">
          <img src="${r.img}" alt="${r.name}" />
          <div>
            <span class="saved-row-name">${r.roman} · ${r.name}</span>
            <span class="saved-row-meta">${formatBRL(r.price)} · ${r.area}</span>
          </div>
          <button type="button" class="saved-remove" data-rm="${r.id}" aria-label="Remover">&times;</button>
        </div>
      `
      )
      .join("");
    listEl.querySelectorAll("[data-rm]").forEach((b) =>
      b.addEventListener("click", () => {
        toggleSaved(b.dataset.rm);
        renderSavedDrawer();
      })
    );
  };

  openSavedDrawerBtn?.addEventListener("click", () => {
    renderSavedDrawer();
    openModal("savedModal");
  });

  document.getElementById("savedSendWaBtn")?.addEventListener("click", () => {
    const items = savedIds.map((id) => RESIDENCES.find((r) => r.id === id)).filter(Boolean);
    if (!items.length) return;
    const lines = items.map((r) => `• ${r.roman} ${r.name} (${formatBRL(r.price)})`).join("\n");
    openWhatsApp(`Olá, Eduardo! Montei esta seleção privada no site da VALMORA:\n${lines}`);
  });

  const openInquiry = () => openModal("inquiryModal");
  document.getElementById("openPrivateInquiryBtn")?.addEventListener("click", openInquiry);
  document.getElementById("footerOpenInquiryBtn")?.addEventListener("click", openInquiry);
  document.getElementById("mobileOpenInquiry")?.addEventListener("click", () => {
    setMenuOpen(false);
    openInquiry();
  });

  document.getElementById("inquiryForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("inqName")?.value.trim();
    if (!name) {
      showToast("Informe seu nome para continuar.");
      return;
    }
    const goal = document.getElementById("inqGoal")?.value;
    const budget = document.getElementById("inqBudget")?.value;
    const notes = document.getElementById("inqNotes")?.value.trim();
    closeModal("inquiryModal");
    showToast("Abrindo conversa privada no WhatsApp...");
    openWhatsApp(
      `Olá, Eduardo! Sou ${name} e gostaria de iniciar um atendimento privado na VALMORA.\n• Assunto: ${goal}\n• Faixa: ${budget}` +
        (notes ? `\n• Observações: ${notes}` : "")
    );
  });

  document.getElementById("lgpdOpen")?.addEventListener("click", () => openModal("lgpdModal"));

  /* ------------------------------------------------------------------------
     9. EXPERTISE + REVEALS + CONTADOR + BOTÕES MAGNÉTICOS
     ------------------------------------------------------------------------ */
  const expRows = Array.from(document.querySelectorAll(".expertise-row"));
  expRows.forEach((row) => {
    const trg = row.querySelector(".expertise-trigger");
    const pnl = row.querySelector(".expertise-panel");
    trg?.addEventListener("click", () => {
      const open = !row.classList.contains("is-open");
      expRows.forEach((r) => {
        r.classList.remove("is-open");
        r.querySelector(".expertise-trigger")?.setAttribute("aria-expanded", "false");
        const p = r.querySelector(".expertise-panel");
        if (p) p.hidden = true;
      });
      if (open) {
        row.classList.add("is-open");
        trg.setAttribute("aria-expanded", "true");
        if (pnl) pnl.hidden = false;
      }
    });
  });

  const revObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-visible");
        revObs.unobserve(en.target);
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => revObs.observe(el));

  const countEl = document.querySelector("[data-count]");
  if (countEl) {
    new IntersectionObserver(
      (entries, obs) => {
        if (!entries[0]?.isIntersecting) return;
        const target = Number(countEl.dataset.count || 420);
        const prefix = countEl.dataset.prefix || "";
        const suffix = countEl.dataset.suffix || "";
        const t0 = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - t0) / 800);
          const eased = 1 - Math.pow(1 - p, 3);
          countEl.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.disconnect();
      },
      { threshold: 0.4 }
    ).observe(countEl);
  }

  if (window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  syncSavedBadge();
  renderGallery("todas");
  calcSim();
})();
