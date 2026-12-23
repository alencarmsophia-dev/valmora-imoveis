/* ==========================================================================
   VALMORA v2 — Imobiliária Boutique de Alto Padrão
   Hero Switcher, Busca, Catálogo, Favoritos, Comparador, Tour, Simulador e 6 Modais
   ========================================================================== */

(() => {
  const WHATSAPP_NUMBER = "5599984731371";
  const STORAGE_FAVS = "valmora_v2_favs";
  const STORAGE_CMP = "valmora_v2_cmp";
  const MAX_COMPARE = 3;

  const PROPERTIES = [
    {
      id: "espelho-azul",
      code: "VLM-01",
      name: "Residência Espelho Azul",
      status: "Exclusivo",
      purpose: "Pronto para Morar",
      category: "beira-rio",
      categoryLabel: "Residência Beira-Rio",
      neighborhood: "Alto da Colina",
      price: 9400000,
      area: 840,
      lot: "1.600 m²",
      suites: 6,
      garage: 8,
      condo: 2400,
      iptuAnnual: 11800,
      img: "assets/img/residencia-05.jpg",
      webp: "assets/img/residencia-05.webp",
      desc: "Pavilhão envidraçado de pé-direito duplo com escada helicoidal escultural em travertino refletida sobre espelho d'água.",
      highlights: [
        "Escada helicoidal autoportante em travertino iluminado",
        "Spa privativo com sauna úmida, cinema e academia completa",
        "Usina solar fotovoltaica e automação residencial integral"
      ],
      specs: {
        "Código": "VLM-01",
        "Padrão Construtivo": "Alto Luxo Autoral",
        "Climatização": "VRF Central Embutido",
        "Lazer Privativo": "Piscina Raia + Spa + Cinema",
        "Segurança": "Portaria Blindada 24h"
      }
    },
    {
      id: "mirante-do-rio",
      code: "VLM-02",
      name: "Casa Mirante do Rio",
      status: "Destaque",
      purpose: "Pronto para Morar",
      category: "beira-rio",
      categoryLabel: "Residência Beira-Rio",
      neighborhood: "Beira-Rio",
      price: 6800000,
      area: 680,
      lot: "1.120 m²",
      suites: 5,
      garage: 6,
      condo: 1850,
      iptuAnnual: 8900,
      img: "assets/img/residencia-01.jpg",
      webp: "assets/img/residencia-01.webp",
      desc: "Arquitetura modernista branca com grandes balanços, jardim de palmeiras imperiais e piscina raia integrada ao living panorâmico.",
      highlights: [
        "Pé-direito duplo de 6,4 m com esquadrias piso-teto recolhíveis",
        "Adega climatizada em pedra natural para 320 rótulos",
        "Varanda gourmet completa voltada para o pôr do sol"
      ],
      specs: {
        "Código": "VLM-02",
        "Padrão Construtivo": "Modernismo Tropical",
        "Climatização": "Cassete Inverter + Automação",
        "Lazer Privativo": "Piscina Raia + Gourmet + Adega",
        "Segurança": "Monitoramento Perimetral"
      }
    },
    {
      id: "villa-basalto",
      code: "VLM-03",
      name: "Villa Basalto & Freijó",
      status: "Lançamento",
      purpose: "Lançamento",
      category: "condominio",
      categoryLabel: "Casa em Condomínio",
      neighborhood: "Jardins de Imperatriz",
      price: 7900000,
      area: 760,
      lot: "1.350 m²",
      suites: 5,
      garage: 6,
      condo: 2100,
      iptuAnnual: 9600,
      img: "assets/img/residencia-04.jpg",
      webp: "assets/img/residencia-04.webp",
      desc: "Pátio interno brutalista em concreto ripado e brises de freijó, contornado por piscina em basalto escuro sob palmeiras.",
      highlights: [
        "Pátio central com microclima natural e ventilação cruzada",
        "Raia de natação de 22 metros revestida em pedra basalto",
        "Escritório independente com acesso reservado"
      ],
      specs: {
        "Código": "VLM-03",
        "Padrão Construtivo": "Concreto Aparente & Madeira",
        "Climatização": "VRF Setorizado",
        "Lazer Privativo": "Raia 22m + Pátio + Gourmet",
        "Segurança": "Condomínio Fechado 24h"
      }
    },
    {
      id: "pavilhao-cedro",
      code: "VLM-04",
      name: "Pavilhão Cedro & Vidro",
      status: "Pronto",
      purpose: "Pronto para Morar",
      category: "condominio",
      categoryLabel: "Casa em Condomínio",
      neighborhood: "Reserva Imperial",
      price: 5200000,
      area: 540,
      lot: "900 m²",
      suites: 4,
      garage: 4,
      condo: 1550,
      iptuAnnual: 6800,
      img: "assets/img/residencia-02.jpg",
      webp: "assets/img/residencia-02.webp",
      desc: "Horizontalidade acolhedora em forro de cedro maciço, vidro estrutural e iluminação cênica pensada para o entardecer.",
      highlights: [
        "Varanda gourmet contínua com lareira externa e espelho d'água",
        "Suíte master com jardim privativo e banho em travertino",
        "Condomínio fechado com quadras de tênis e segurança 24h"
      ],
      specs: {
        "Código": "VLM-04",
        "Padrão Construtivo": "Térrea Contemporânea",
        "Climatização": "Multi-Split Inverter",
        "Lazer Privativo": "Piscina Aquecida + Firepit",
        "Segurança": "Condomínio Reserva Imperial"
      }
    },
    {
      id: "cobertura-horizonte",
      code: "VLM-05",
      name: "Cobertura Horizonte Sul",
      status: "Off-Market",
      purpose: "Lançamento",
      category: "cobertura",
      categoryLabel: "Cobertura Duplex",
      neighborhood: "Beira-Rio",
      price: 4650000,
      area: 490,
      lot: "Duplex Linear",
      suites: 4,
      garage: 5,
      condo: 2650,
      iptuAnnual: 7200,
      img: "assets/img/residencia-03.jpg",
      webp: "assets/img/residencia-03.webp",
      desc: "Terraço panorâmico em travertino bruto com lounge rebaixado, vista permanente para o rio Tocantins e elevador privativo.",
      highlights: [
        "Sky lounge com firepit a gás e paisagismo tropical elevado",
        "Elevador social com biometria e hall exclusivo",
        "Esquadrias acústicas com vidros de controle solar"
      ],
      specs: {
        "Código": "VLM-05",
        "Padrão Construtivo": "Cobertura de Alto Padrão",
        "Climatização": "VRF Individual",
        "Lazer Privativo": "Terraço Sky Lounge + Spa",
        "Segurança": "Biometria + Portaria 24h"
      }
    }
  ];

  const HERO_SLIDES = [
    { propId: "espelho-azul", badge: "Exclusivo", loc: "Alto da Colina · Imperatriz" },
    { propId: "mirante-do-rio", badge: "Destaque", loc: "Beira-Rio · Imperatriz" },
    { propId: "villa-basalto", badge: "Lançamento", loc: "Jardins de Imperatriz" },
    { propId: "cobertura-horizonte", badge: "Off-Market", loc: "Orla do Tocantins · Imperatriz" }
  ];

  const HOTSPOTS = {
    beiral: {
      kicker: "CONFORTO TÉRMICO & ESTRUTURA",
      title: "Beiral em concreto aparente & luz linear",
      desc: "Balanço estrutural de 3,2 metros com forro ripado em madeira nobre e iluminação cênica 2700K embutida, garantindo sombra constante no clima de Imperatriz.",
      specs: [
        "Redução de até 6°C na incidência solar direta",
        "Concreto arquitetônico com proteção hidrofugante",
        "Automação de cenas noturnas via aplicativo"
      ]
    },
    living: {
      kicker: "INTEGRAÇÃO TOTAL & ACÚSTICA",
      title: "Living integrado em vidro piso-teto",
      desc: "Esquadrias minimalistas de alta performance acústica e controle solar que se recolhem completamente, unindo sala de estar, jantar e varanda.",
      specs: [
        "Vidros laminados duplos com filtro UV 99%",
        "Piso em travertino contínuo sem degraus",
        "Ventilação cruzada natural o ano inteiro"
      ]
    },
    piscina: {
      kicker: "LAZER PRIVATIVO & RESORT",
      title: "Piscina raia de borda infinita & deck",
      desc: "Raia de 20 metros revestida em pedra natural verde-água com aquecimento solar, prainha integrada e deck atérmico em travertino.",
      specs: [
        "Tratamento automatizado por ozônio (sem odor de cloro)",
        "Deck atérmico antiderrapante para sol forte",
        "Iluminação subaquática dimerizável"
      ]
    },
    jardim: {
      kicker: "PAISAGISMO & PRIVACIDADE",
      title: "Jardim tropical com irrigação inteligente",
      desc: "Cinturão verde com palmeiras adultas e folhagens tropicais que criam barreira visual e sonora natural em todo o perímetro do lote.",
      specs: [
        "Irrigação automatizada com sensor de chuva",
        "Espécies nativas de baixa manutenção",
        "Iluminação paisagística em LED quente"
      ]
    }
  };

  const NEIGHBORHOOD_META = [
    { name: "Beira-Rio", desc: "Vista privilegiada para o rio Tocantins, orla arborizada e alta liquidez." },
    { name: "Reserva Imperial", desc: "Condomínio horizontal consolidado com lazer clube e segurança 24h." },
    { name: "Jardins de Imperatriz", desc: "Lotes amplos, arquitetura contemporânea e ruas silenciosas." },
    { name: "Alto da Colina", desc: "Topografia elevada, brisa constante e privacidade absoluta." }
  ];

  const formatBRL = (val) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0
    }).format(val);

  const openWhatsApp = (msg) => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  const readStorage = (key) => {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const writeStorage = (key, arr) => {
    try {
      localStorage.setItem(key, JSON.stringify(arr));
    } catch {
      // Fallback silencioso em modo privado
    }
  };

  let favorites = readStorage(STORAGE_FAVS);
  let compareIds = readStorage(STORAGE_CMP).slice(0, MAX_COMPARE);
  let activeCategory = "todos";
  let activeNeighborhood = "todos";
  let activePurpose = "todos";
  let activeSort = "featured";
  let currentDossierId = null;
  let visitMode = "Presencial";

  /* ------------------------------------------------------------------------
     TOAST GLOBAL
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (text) => {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  };

  /* ------------------------------------------------------------------------
     GERENCIADOR CENTRAL DE MODAIS (BODY SCROLL LOCK + ESCAPE + FOCO)
     ------------------------------------------------------------------------ */
  const openModalStack = [];
  let lastTriggerEl = null;

  const syncBodyScrollLock = () => {
    const mobileMenu = document.getElementById("mobileMenu");
    const menuOpen = mobileMenu && !mobileMenu.hidden;
    document.body.style.overflow = openModalStack.length > 0 || menuOpen ? "hidden" : "";
  };

  const openModal = (modalId) => {
    const el = document.getElementById(modalId);
    if (!el) return;
    if (!openModalStack.includes(modalId)) {
      if (openModalStack.length === 0) lastTriggerEl = document.activeElement;
      openModalStack.push(modalId);
    }
    el.hidden = false;
    syncBodyScrollLock();
  };

  const closeModal = (modalId) => {
    const el = document.getElementById(modalId);
    if (!el) return;
    el.hidden = true;
    const idx = openModalStack.indexOf(modalId);
    if (idx !== -1) openModalStack.splice(idx, 1);
    syncBodyScrollLock();
    if (openModalStack.length === 0 && lastTriggerEl instanceof HTMLElement) {
      lastTriggerEl.focus({ preventScroll: true });
      lastTriggerEl = null;
    }
  };

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  /* ------------------------------------------------------------------------
     HEADER SCROLL & MENU MOBILE COMPACTO
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileMenuBackdrop = document.getElementById("mobileMenuBackdrop");
  const mobileMenuClose = document.getElementById("mobileMenuClose");

  const setMenuOpen = (open) => {
    if (!mobileMenu || !mobileMenuBackdrop || !menuToggle) return;
    mobileMenu.hidden = !open;
    mobileMenuBackdrop.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
    syncBodyScrollLock();
  };

  menuToggle?.addEventListener("click", () => setMenuOpen(mobileMenu.hidden));
  mobileMenuClose?.addEventListener("click", () => setMenuOpen(false));
  mobileMenuBackdrop?.addEventListener("click", () => setMenuOpen(false));
  mobileMenu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenuOpen(false)));

  window.addEventListener(
    "scroll",
    () => {
      siteHeader?.classList.toggle("is-scrolled", window.scrollY > 24);
    },
    { passive: true }
  );

  window.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (mobileMenu && !mobileMenu.hidden) {
      setMenuOpen(false);
      return;
    }
    if (openModalStack.length > 0) {
      closeModal(openModalStack[openModalStack.length - 1]);
    }
  });

  /* ------------------------------------------------------------------------
     HERO SLIDER + CARD LIVE + THUMBS CIRCULARES + BUSCA RÁPIDA
     ------------------------------------------------------------------------ */
  const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
  const heroThumbs = Array.from(document.querySelectorAll(".hero-thumb"));
  const heroLiveCard = document.getElementById("heroLiveCard");
  const heroLiveBadge = document.getElementById("heroLiveBadge");
  const heroLiveLoc = document.getElementById("heroLiveLoc");
  const heroLiveName = document.getElementById("heroLiveName");
  const heroLivePrice = document.getElementById("heroLivePrice");
  const heroLiveSpecs = document.getElementById("heroLiveSpecs");

  let heroIndex = 0;
  let heroTimer = null;

  const setHeroSlide = (idx) => {
    heroIndex = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
    const cfg = HERO_SLIDES[heroIndex];
    const prop = PROPERTIES.find((p) => p.id === cfg.propId) || PROPERTIES[0];

    heroSlides.forEach((s, i) => s.classList.toggle("is-active", i === heroIndex));
    heroThumbs.forEach((t, i) => {
      const active = i === heroIndex;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    if (heroLiveBadge) heroLiveBadge.textContent = cfg.badge;
    if (heroLiveLoc) heroLiveLoc.textContent = cfg.loc;
    if (heroLiveName) heroLiveName.textContent = prop.name;
    if (heroLivePrice) heroLivePrice.textContent = formatBRL(prop.price);
    if (heroLiveSpecs) heroLiveSpecs.textContent = `${prop.area} m² · ${prop.suites} Suítes`;
    if (heroLiveCard) heroLiveCard.dataset.propId = prop.id;
  };

  const restartHeroAuto = () => {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => setHeroSlide(heroIndex + 1), 6500);
  };

  heroThumbs.forEach((btn) => {
    btn.addEventListener("click", () => {
      setHeroSlide(Number(btn.dataset.slideBtn || 0));
      restartHeroAuto();
    });
  });

  heroLiveCard?.addEventListener("click", () => {
    const id = heroLiveCard.dataset.propId || PROPERTIES[0].id;
    openDossier(id);
  });

  setHeroSlide(0);
  restartHeroAuto();

  // Busca rápida da Hero
  const searchPurpose = document.getElementById("searchPurpose");
  const searchCategory = document.getElementById("searchCategory");
  const searchNeighborhood = document.getElementById("searchNeighborhood");
  const heroSearchCount = document.getElementById("heroSearchCount");
  const heroSearchForm = document.getElementById("heroSearchForm");

  const getFilteredProperties = (
    purpose = activePurpose,
    category = activeCategory,
    neighborhood = activeNeighborhood
  ) =>
    PROPERTIES.filter((p) => {
      const okPurpose = purpose === "todos" || p.purpose === purpose;
      const okCat = category === "todos" || p.category === category;
      const okNeigh = neighborhood === "todos" || p.neighborhood === neighborhood;
      return okPurpose && okCat && okNeigh;
    });

  const updateHeroSearchPreview = () => {
    const count = getFilteredProperties(
      searchPurpose?.value || "todos",
      searchCategory?.value || "todos",
      searchNeighborhood?.value || "todos"
    ).length;
    if (heroSearchCount) heroSearchCount.textContent = String(count);
  };

  [searchPurpose, searchCategory, searchNeighborhood].forEach((sel) => {
    sel?.addEventListener("change", updateHeroSearchPreview);
  });

  heroSearchForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    activePurpose = searchPurpose?.value || "todos";
    activeCategory = searchCategory?.value || "todos";
    activeNeighborhood = searchNeighborhood?.value || "todos";
    syncFilterPillsUI();
    renderCatalog();
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
    showToast("Filtro aplicado ao catálogo de imóveis.");
  });

  /* ------------------------------------------------------------------------
     CATÁLOGO DE IMÓVEIS + FAVORITOS + COMPARADOR
     ------------------------------------------------------------------------ */
  const propertyGrid = document.getElementById("propertyGrid");
  const catalogEmpty = document.getElementById("catalogEmpty");
  const catalogCount = document.getElementById("catalogCount");
  const catalogSort = document.getElementById("catalogSort");
  const filterPills = Array.from(document.querySelectorAll(".filter-pill"));
  const favCountBadge = document.getElementById("favCountBadge");
  const compareDock = document.getElementById("compareDock");
  const compareDockText = document.getElementById("compareDockText");

  const syncFilterPillsUI = () => {
    filterPills.forEach((p) => p.classList.toggle("is-active", p.dataset.filter === activeCategory));
  };

  const syncBadges = () => {
    if (favCountBadge) {
      favCountBadge.textContent = String(favorites.length);
      favCountBadge.hidden = favorites.length === 0;
    }
    if (compareDock && compareDockText) {
      compareDock.hidden = compareIds.length === 0;
      compareDockText.textContent =
        compareIds.length === 1
          ? "1 imóvel selecionado (escolha mais 1 para comparar)"
          : `${compareIds.length} imóveis prontos para comparar`;
    }
  };

  const toggleFavorite = (id) => {
    const prop = PROPERTIES.find((p) => p.id === id);
    if (!prop) return;
    if (favorites.includes(id)) {
      favorites = favorites.filter((x) => x !== id);
      showToast(`${prop.name} removido dos salvos.`);
    } else {
      favorites.push(id);
      showToast(`${prop.name} salvo em Favoritos.`);
    }
    writeStorage(STORAGE_FAVS, favorites);
    syncBadges();
    renderCatalog();
    if (currentDossierId === id) syncDossierButtons(id);
  };

  const toggleCompare = (id) => {
    const prop = PROPERTIES.find((p) => p.id === id);
    if (!prop) return;
    if (compareIds.includes(id)) {
      compareIds = compareIds.filter((x) => x !== id);
      showToast(`${prop.name} removido do comparador.`);
    } else {
      if (compareIds.length >= MAX_COMPARE) {
        showToast(`Limite de ${MAX_COMPARE} imóveis no comparador atingido.`);
        return;
      }
      compareIds.push(id);
      showToast(`${prop.name} adicionado ao comparador.`);
    }
    writeStorage(STORAGE_CMP, compareIds);
    syncBadges();
    renderCatalog();
    if (currentDossierId === id) syncDossierButtons(id);
  };

  const renderCatalog = () => {
    if (!propertyGrid) return;
    const list = getFilteredProperties().slice();

    if (activeSort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (activeSort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (activeSort === "area-desc") list.sort((a, b) => b.area - a.area);
    else if (activeSort === "sqm-asc") list.sort((a, b) => a.price / a.area - b.price / b.area);

    if (catalogCount) {
      catalogCount.textContent =
        list.length === 1 ? "Exibindo 1 imóvel exclusivo" : `Exibindo ${list.length} imóveis exclusivos`;
    }

    if (catalogEmpty) catalogEmpty.hidden = list.length > 0;

    propertyGrid.innerHTML = list
      .map((p) => {
        const isFav = favorites.includes(p.id);
        const isCmp = compareIds.includes(p.id);
        const sqm = Math.round(p.price / p.area);
        return `
          <article class="property-card">
            <div class="property-media">
              <picture>
                <source srcset="${p.webp}" type="image/webp" />
                <img src="${p.img}" alt="${p.name} — ${p.neighborhood}" loading="lazy" decoding="async" />
              </picture>
              <span class="property-status">${p.status}</span>
              <div class="property-quick-btns">
                <button type="button" class="card-action-btn ${isFav ? "is-active" : ""}" data-fav="${p.id}" aria-label="Salvar ${p.name}" title="Salvar nos favoritos">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.9"><path d="M12 20.5s-7.5-4.8-9.2-9.2C1.6 8.2 3.6 5 7 5c1.9 0 3.4 1 5 2.7C13.6 6 15.1 5 17 5c3.4 0 5.4 3.2 4.2 6.3-1.7 4.4-9.2 9.2-9.2 9.2z"/></svg>
                </button>
                <button type="button" class="card-action-btn ${isCmp ? "is-active" : ""}" data-cmp="${p.id}" aria-label="Comparar ${p.name}" title="Comparar imóvel">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4"/></svg>
                </button>
              </div>
            </div>
            <div class="property-body">
              <span class="property-loc">${p.neighborhood} · ${p.categoryLabel}</span>
              <h3 class="property-title">${p.name}</h3>
              <div class="property-price-row">
                <strong class="property-price">${formatBRL(p.price)}</strong>
                <span class="property-sqm">${formatBRL(sqm)}/m²</span>
              </div>
              <div class="property-specs">
                <span>${p.area} m²</span>
                <span>${p.suites} Suítes</span>
                <span>${p.garage} Vagas</span>
              </div>
              <div class="property-foot">
                <button type="button" class="btn-gold" data-open-dossier="${p.id}">Ver Dossiê</button>
                <button type="button" class="btn-outline" data-quick-visit="${p.id}">Visitar</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    propertyGrid.querySelectorAll("[data-fav]").forEach((b) =>
      b.addEventListener("click", () => toggleFavorite(b.dataset.fav))
    );
    propertyGrid.querySelectorAll("[data-cmp]").forEach((b) =>
      b.addEventListener("click", () => toggleCompare(b.dataset.cmp))
    );
    propertyGrid.querySelectorAll("[data-open-dossier]").forEach((b) =>
      b.addEventListener("click", () => openDossier(b.dataset.openDossier))
    );
    propertyGrid.querySelectorAll("[data-quick-visit]").forEach((b) =>
      b.addEventListener("click", () => openVisitModal(b.dataset.quickVisit))
    );
  };

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      activeCategory = pill.dataset.filter || "todos";
      activeNeighborhood = "todos";
      activePurpose = "todos";
      if (searchCategory) searchCategory.value = activeCategory;
      if (searchNeighborhood) searchNeighborhood.value = "todos";
      if (searchPurpose) searchPurpose.value = "todos";
      updateHeroSearchPreview();
      syncFilterPillsUI();
      renderCatalog();
    });
  });

  catalogSort?.addEventListener("change", () => {
    activeSort = catalogSort.value;
    renderCatalog();
  });

  document.getElementById("resetFiltersBtn")?.addEventListener("click", () => {
    activeCategory = "todos";
    activeNeighborhood = "todos";
    activePurpose = "todos";
    if (searchCategory) searchCategory.value = "todos";
    if (searchNeighborhood) searchNeighborhood.value = "todos";
    if (searchPurpose) searchPurpose.value = "todos";
    updateHeroSearchPreview();
    syncFilterPillsUI();
    renderCatalog();
    showToast("Todos os filtros foram limpos.");
  });

  /* ------------------------------------------------------------------------
     MODAL 1: DOSSIÊ COMPLETO DO IMÓVEL (COM ABAS)
     ------------------------------------------------------------------------ */
  const dossierTabs = Array.from(document.querySelectorAll(".dossier-tab"));
  const dtabOverview = document.getElementById("dtabOverview");
  const dtabSpecs = document.getElementById("dtabSpecs");
  const dtabCosts = document.getElementById("dtabCosts");
  const dossierFavBtn = document.getElementById("dossierFavBtn");
  const dossierCmpBtn = document.getElementById("dossierCmpBtn");

  const setDossierTab = (tabName) => {
    dossierTabs.forEach((t) => {
      const active = t.dataset.dtab === tabName;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    if (dtabOverview) dtabOverview.hidden = tabName !== "overview";
    if (dtabSpecs) dtabSpecs.hidden = tabName !== "specs";
    if (dtabCosts) dtabCosts.hidden = tabName !== "costs";
  };

  dossierTabs.forEach((t) => t.addEventListener("click", () => setDossierTab(t.dataset.dtab)));

  const syncDossierButtons = (id) => {
    if (dossierFavBtn) {
      const fav = favorites.includes(id);
      dossierFavBtn.classList.toggle("is-active", fav);
      dossierFavBtn.textContent = fav ? "Salvo ♥" : "Salvar";
    }
    if (dossierCmpBtn) {
      const cmp = compareIds.includes(id);
      dossierCmpBtn.classList.toggle("is-active", cmp);
      dossierCmpBtn.textContent = cmp ? "No Comparador" : "Comparar";
    }
  };

  const openDossier = (id) => {
    const p = PROPERTIES.find((x) => x.id === id);
    if (!p) return;
    currentDossierId = p.id;
    const sqm = Math.round(p.price / p.area);

    const webp = document.getElementById("dossierWebp");
    const img = document.getElementById("dossierImg");
    if (webp) webp.srcset = p.webp;
    if (img) {
      img.src = p.img;
      img.alt = p.name;
    }
    document.getElementById("dossierStatus").textContent = `${p.status} · ${p.code}`;
    document.getElementById("dossierLocation").textContent = `${p.neighborhood} · Imperatriz – MA`;
    document.getElementById("dossierTitle").textContent = p.name;
    document.getElementById("dossierPrice").textContent = formatBRL(p.price);
    document.getElementById("dossierSqm").textContent = `${formatBRL(sqm)} / m²`;
    document.getElementById("dossierDesc").textContent = p.desc;

    document.getElementById("dossierKpis").innerHTML = `
      <div><dt>Área Privativa</dt><dd>${p.area} m²</dd></div>
      <div><dt>Terreno / Tipologia</dt><dd>${p.lot}</dd></div>
      <div><dt>Suítes</dt><dd>${p.suites} Suítes</dd></div>
      <div><dt>Garagem</dt><dd>${p.garage} Vagas</dd></div>
    `;
    document.getElementById("dossierHighlights").innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join("");
    document.getElementById("dossierSpecsList").innerHTML = Object.entries(p.specs)
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join("");
    document.getElementById("dossierCostsList").innerHTML = `
      <div><dt>Valor de Venda</dt><dd>${formatBRL(p.price)}</dd></div>
      <div><dt>Valor por m²</dt><dd>${formatBRL(sqm)} / m²</dd></div>
      <div><dt>Condomínio mensal estimado</dt><dd>${formatBRL(p.condo)}</dd></div>
      <div><dt>IPTU anual estimado</dt><dd>${formatBRL(p.iptuAnnual)}</dd></div>
    `;

    syncDossierButtons(p.id);
    setDossierTab("overview");
    openModal("dossierModal");
  };

  dossierFavBtn?.addEventListener("click", () => currentDossierId && toggleFavorite(currentDossierId));
  dossierCmpBtn?.addEventListener("click", () => currentDossierId && toggleCompare(currentDossierId));

  document.getElementById("dossierVisitBtn")?.addEventListener("click", () => {
    const id = currentDossierId;
    closeModal("dossierModal");
    openVisitModal(id);
  });

  document.getElementById("dossierSimBtn")?.addEventListener("click", () => {
    const prop = PROPERTIES.find((p) => p.id === currentDossierId);
    if (prop) loadPropertyInSimulator(prop);
    closeModal("dossierModal");
    requestAnimationFrame(() => {
      document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* ------------------------------------------------------------------------
     MODAL 2: COMPARADOR LADO A LADO
     ------------------------------------------------------------------------ */
  const openCompareModal = () => {
    if (compareIds.length < 2) {
      showToast("Selecione pelo menos 2 imóveis para comparar lado a lado.");
      return;
    }
    const items = compareIds.map((id) => PROPERTIES.find((p) => p.id === id)).filter(Boolean);
    const minSqm = Math.min(...items.map((p) => p.price / p.area));

    const wrap = document.getElementById("compareTableWrap");
    if (!wrap) return;

    wrap.innerHTML = `
      <table class="compare-table">
        <thead>
          <tr>
            <th>Critério</th>
            ${items
              .map(
                (p) => `
              <td>
                <div class="compare-prop-head">
                  <img src="${p.img}" alt="${p.name}" />
                  <strong>${p.name}</strong>
                  <span style="font-size:0.75rem;color:var(--gold)">${p.neighborhood}</span>
                </div>
              </td>
            `
              )
              .join("")}
          </tr>
        </thead>
        <tbody>
          <tr><th>Valor Total</th>${items.map((p) => `<td><strong>${formatBRL(p.price)}</strong></td>`).join("")}</tr>
          <tr><th>Valor / m²</th>${items
            .map((p) => {
              const sqm = p.price / p.area;
              const best = Math.abs(sqm - minSqm) < 1;
              return `<td>${formatBRL(Math.round(sqm))}/m²${best ? '<span class="best-sqm-pill">Melhor m²</span>' : ""}</td>`;
            })
            .join("")}</tr>
          <tr><th>Área Privativa</th>${items.map((p) => `<td>${p.area} m²</td>`).join("")}</tr>
          <tr><th>Suítes / Vagas</th>${items.map((p) => `<td>${p.suites} Suítes · ${p.garage} Vagas</td>`).join("")}</tr>
          <tr><th>Condomínio</th>${items.map((p) => `<td>${formatBRL(p.condo)}/mês</td>`).join("")}</tr>
          <tr><th>Ação</th>${items
            .map(
              (p) => `<td><button type="button" class="btn-gold" style="width:100%;min-height:38px;padding:6px 10px;font-size:0.72rem" data-cmp-visit="${p.id}">Agendar Visita</button></td>`
            )
            .join("")}</tr>
        </tbody>
      </table>
    `;

    wrap.querySelectorAll("[data-cmp-visit]").forEach((b) => {
      b.addEventListener("click", () => {
        closeModal("compareModal");
        openVisitModal(b.dataset.cmpVisit);
      });
    });

    openModal("compareModal");
  };

  document.getElementById("openCompareBtn")?.addEventListener("click", openCompareModal);
  document.getElementById("compareClearBtn")?.addEventListener("click", () => {
    compareIds = [];
    writeStorage(STORAGE_CMP, compareIds);
    syncBadges();
    renderCatalog();
    showToast("Comparador limpo.");
  });

  /* ------------------------------------------------------------------------
     MODAL 3: AGENDAR VISITA PRIVADA
     ------------------------------------------------------------------------ */
  const visitProperty = document.getElementById("visitProperty");
  const visitDate = document.getElementById("visitDate");
  const visitForm = document.getElementById("visitForm");

  if (visitProperty) {
    visitProperty.innerHTML =
      `<option value="Curadoria Geral (Indicação VALMORA)">Quero recomendação personalizada</option>` +
      PROPERTIES.map((p) => `<option value="${p.id}">${p.name} (${p.neighborhood})</option>`).join("");
  }

  if (visitDate) {
    const today = new Date().toISOString().split("T")[0];
    visitDate.min = today;
    visitDate.value = today;
  }

  document.querySelectorAll("[data-visit-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-visit-mode]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      visitMode = btn.dataset.visitMode || "Presencial";
    });
  });

  const openVisitModal = (propId = null) => {
    if (visitProperty && propId) visitProperty.value = propId;
    openModal("visitModal");
  };

  document.getElementById("openVisitTopBtn")?.addEventListener("click", () => openVisitModal());
  document.getElementById("heroVisitBtn")?.addEventListener("click", () => openVisitModal());
  document.getElementById("tourVisitBtn")?.addEventListener("click", () => openVisitModal("villa-basalto"));
  document.getElementById("emptyVisitBtn")?.addEventListener("click", () => openVisitModal());
  document.getElementById("mobileMenuVisit")?.addEventListener("click", () => {
    setMenuOpen(false);
    openVisitModal();
  });

  visitForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("visitName")?.value.trim();
    const dateVal = visitDate?.value || "";
    const shift = document.getElementById("visitShift")?.value || "";
    const selectedProp = PROPERTIES.find((p) => p.id === visitProperty?.value);
    const propLabel = selectedProp ? `${selectedProp.name} (${selectedProp.code})` : "Curadoria Personalizada";

    if (!name) {
      showToast("Informe seu nome para agendar a visita.");
      document.getElementById("visitName")?.focus();
      return;
    }

    const msg =
      `Olá, VALMORA! Sou ${name} e gostaria de agendar uma visita (${visitMode}):\n` +
      `• Imóvel: ${propLabel}\n` +
      `• Data: ${dateVal.split("-").reverse().join("/")}\n` +
      `• Turno: ${shift}`;
    closeModal("visitModal");
    showToast("Abrindo confirmação no WhatsApp...");
    openWhatsApp(msg);
  });

  /* ------------------------------------------------------------------------
     MODAL 4: MEUS FAVORITOS (DRAWER)
     ------------------------------------------------------------------------ */
  const renderFavoritesDrawer = () => {
    const listEl = document.getElementById("favoritesList");
    const footerEl = document.getElementById("favoritesFooter");
    if (!listEl || !footerEl) return;

    const saved = favorites.map((id) => PROPERTIES.find((p) => p.id === id)).filter(Boolean);
    footerEl.hidden = saved.length === 0;

    if (saved.length === 0) {
      listEl.innerHTML = `<p style="color:var(--ink-muted);font-size:0.9rem;">Você ainda não salvou nenhum imóvel. Toque no coração nos cards para montar sua lista particular.</p>`;
      return;
    }

    listEl.innerHTML = saved
      .map(
        (p) => `
        <div class="fav-item">
          <img src="${p.img}" alt="${p.name}" />
          <div>
            <span class="fav-item-title">${p.name}</span>
            <span class="fav-item-price">${formatBRL(p.price)} · ${p.area} m²</span>
          </div>
          <button type="button" class="fav-remove-btn" data-remove-fav="${p.id}" aria-label="Remover ${p.name}">&times;</button>
        </div>
      `
      )
      .join("");

    listEl.querySelectorAll("[data-remove-fav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleFavorite(btn.dataset.removeFav);
        renderFavoritesDrawer();
      });
    });
  };

  document.getElementById("openFavoritesBtn")?.addEventListener("click", () => {
    renderFavoritesDrawer();
    openModal("favoritesModal");
  });

  document.getElementById("favCompareAllBtn")?.addEventListener("click", () => {
    if (favorites.length < 2) {
      showToast("Salve pelo menos 2 imóveis para comparar.");
      return;
    }
    compareIds = favorites.slice(0, MAX_COMPARE);
    writeStorage(STORAGE_CMP, compareIds);
    syncBadges();
    renderCatalog();
    closeModal("favoritesModal");
    openCompareModal();
  });

  document.getElementById("favSendWaBtn")?.addEventListener("click", () => {
    const saved = favorites.map((id) => PROPERTIES.find((p) => p.id === id)).filter(Boolean);
    if (!saved.length) return;
    const lines = saved.map((p) => `• ${p.name} (${p.neighborhood}) — ${formatBRL(p.price)}`).join("\n");
    openWhatsApp(`Olá, VALMORA! Separei estes imóveis favoritos no site e gostaria de receber mais detalhes:\n${lines}`);
  });

  /* ------------------------------------------------------------------------
     MODAL 5: AVALIAR / ANUNCIAR MEU IMÓVEL & MODAL 6: LGPD
     ------------------------------------------------------------------------ */
  const openEvaluate = () => openModal("evaluateModal");
  document.getElementById("openEvaluateTopBtn")?.addEventListener("click", openEvaluate);
  document.getElementById("openEvaluateBannerBtn")?.addEventListener("click", openEvaluate);
  document.getElementById("footerEvaluateBtn")?.addEventListener("click", openEvaluate);
  document.getElementById("mobileMenuEvaluate")?.addEventListener("click", () => {
    setMenuOpen(false);
    openEvaluate();
  });

  document.getElementById("evaluateForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const type = document.getElementById("evalType")?.value || "";
    const area = document.getElementById("evalArea")?.value || "Não informada";
    const neighborhood = document.getElementById("evalNeighborhood")?.value.trim();
    const owner = document.getElementById("evalOwnerName")?.value.trim();

    if (!neighborhood || !owner) {
      showToast("Preencha o bairro e seu nome para solicitar a avaliação.");
      return;
    }

    const msg =
      `Olá, VALMORA! Sou ${owner} e gostaria de solicitar uma avaliação privativa do meu imóvel:\n` +
      `• Tipo: ${type}\n` +
      `• Bairro/Condomínio: ${neighborhood}\n` +
      `• Área aproximada: ${area} m²`;
    closeModal("evaluateModal");
    showToast("Direcionando para a equipe de captação...");
    openWhatsApp(msg);
  });

  document.getElementById("lgpdOpenBtn")?.addEventListener("click", () => openModal("lgpdModal"));

  /* ------------------------------------------------------------------------
     TOUR INTERATIVO COM HOTSPOTS
     ------------------------------------------------------------------------ */
  const setHotspot = (key) => {
    const data = HOTSPOTS[key];
    if (!data) return;
    document.querySelectorAll("[data-hotspot]").forEach((el) => {
      const active = el.dataset.hotspot === key;
      el.classList.toggle("is-active", active);
      if (el.getAttribute("role") === "tab") el.setAttribute("aria-selected", String(active));
    });
    document.getElementById("tourKicker").textContent = data.kicker;
    document.getElementById("tourTitle").textContent = data.title;
    document.getElementById("tourDesc").textContent = data.desc;
    document.getElementById("tourSpecs").innerHTML = data.specs.map((s) => `<li>${s}</li>`).join("");
  };

  document.querySelectorAll("[data-hotspot]").forEach((el) => {
    el.addEventListener("click", () => setHotspot(el.dataset.hotspot));
  });

  /* ------------------------------------------------------------------------
     BAIRROS NOBRES DE IMPERATRIZ (R$/m² CALCULADO DO CATÁLOGO)
     ------------------------------------------------------------------------ */
  const neighborhoodGrid = document.getElementById("neighborhoodGrid");
  if (neighborhoodGrid) {
    neighborhoodGrid.innerHTML = NEIGHBORHOOD_META.map((n) => {
      const props = PROPERTIES.filter((p) => p.neighborhood === n.name);
      const avgSqm = props.length
        ? Math.round(props.reduce((acc, p) => acc + p.price / p.area, 0) / props.length)
        : 9200;
      return `
        <button type="button" class="neighborhood-card" data-jump-neighborhood="${n.name}">
          <div class="neighborhood-top">
            <h3 class="neighborhood-name">${n.name}</h3>
            <span class="neighborhood-count">${props.length} ${props.length === 1 ? "imóvel" : "imóveis"}</span>
          </div>
          <p class="neighborhood-desc">${n.desc}</p>
          <div class="neighborhood-foot">
            <span class="neighborhood-sqm">Média ${formatBRL(avgSqm)}/m²</span>
            <span class="neighborhood-cta">Ver imóveis &#8594;</span>
          </div>
        </button>
      `;
    }).join("");

    neighborhoodGrid.querySelectorAll("[data-jump-neighborhood]").forEach((card) => {
      card.addEventListener("click", () => {
        activeNeighborhood = card.dataset.jumpNeighborhood || "todos";
        activeCategory = "todos";
        activePurpose = "todos";
        if (searchNeighborhood) searchNeighborhood.value = activeNeighborhood;
        if (searchCategory) searchCategory.value = "todos";
        if (searchPurpose) searchPurpose.value = "todos";
        updateHeroSearchPreview();
        syncFilterPillsUI();
        renderCatalog();
        document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
        showToast(`Exibindo imóveis em ${activeNeighborhood}.`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     SIMULADOR SAC / PRICE
     ------------------------------------------------------------------------ */
  const simPresets = document.getElementById("simPresets");
  const simValue = document.getElementById("simValue");
  const simDown = document.getElementById("simDown");
  const simYears = document.getElementById("simYears");
  const simRate = document.getElementById("simRate");
  let simSystem = "SAC";
  let simRefTitle = "Casa Mirante do Rio";

  const calculateSim = () => {
    const val = Number(simValue?.value || 6800000);
    const downPct = Number(simDown?.value || 30);
    const years = Number(simYears?.value || 25);
    const annual = Number(simRate?.value || 10.2);

    const downVal = val * (downPct / 100);
    const financed = val - downVal;
    const months = years * 12;
    const monthly = Math.pow(1 + annual / 100, 1 / 12) - 1;

    let first = 0;
    let last = 0;
    if (simSystem === "SAC") {
      const amort = financed / months;
      first = amort + financed * monthly;
      last = amort + amort * monthly;
    } else {
      const f = (monthly * Math.pow(1 + monthly, months)) / (Math.pow(1 + monthly, months) - 1);
      first = financed * f;
      last = first;
    }

    document.getElementById("simValueOut").textContent = formatBRL(val);
    document.getElementById("simDownPctOut").textContent = `${downPct}%`;
    document.getElementById("simDownOut").textContent = formatBRL(downVal);
    document.getElementById("simYearsOut").textContent = `${years} anos (${months} meses)`;
    document.getElementById("simRateOut").textContent = `${annual.toFixed(1).replace(".", ",")}% a.a.`;
    document.getElementById("simSelectedName").textContent = `Referência: ${simRefTitle}`;
    document.getElementById("simFirstLabel").textContent =
      simSystem === "SAC" ? "Primeira parcela estimada (SAC)" : "Parcela fixa estimada (Price)";
    document.getElementById("simFirstOut").textContent = formatBRL(first);
    document.getElementById("simLastOut").textContent = formatBRL(last);
    document.getElementById("simFinancedOut").textContent = formatBRL(financed);
    document.getElementById("simIncomeOut").textContent = formatBRL(first / 0.3);

    return { val, downPct, downVal, financed, years, first };
  };

  const loadPropertyInSimulator = (prop) => {
    if (simValue) simValue.value = String(prop.price);
    simRefTitle = prop.name;
    simPresets?.querySelectorAll(".sim-preset-btn").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.id === prop.id);
    });
    calculateSim();
  };

  if (simPresets) {
    simPresets.innerHTML = PROPERTIES.map(
      (p) =>
        `<button type="button" class="sim-preset-btn ${p.id === "mirante-do-rio" ? "is-active" : ""}" data-id="${p.id}">${p.name} · ${formatBRL(p.price)}</button>`
    ).join("");
    simPresets.querySelectorAll(".sim-preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = PROPERTIES.find((p) => p.id === btn.dataset.id);
        if (found) loadPropertyInSimulator(found);
      });
    });
  }

  [simValue, simDown, simYears, simRate].forEach((inp) => {
    inp?.addEventListener("input", () => {
      if (inp === simValue) {
        const match = PROPERTIES.find((p) => p.price === Number(simValue.value));
        simRefTitle = match ? match.name : "Valor personalizado";
        simPresets?.querySelectorAll(".sim-preset-btn").forEach((b) => {
          b.classList.toggle("is-active", match && b.dataset.id === match.id);
        });
      }
      calculateSim();
    });
  });

  document.querySelectorAll(".sim-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sim-toggle-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      simSystem = btn.dataset.system || "SAC";
      calculateSim();
    });
  });

  document.getElementById("simSendWhatsApp")?.addEventListener("click", () => {
    const s = calculateSim();
    openWhatsApp(
      `Olá, VALMORA! Fiz uma simulação de financiamento no site:\n` +
        `• Imóvel: ${simRefTitle}\n` +
        `• Valor: ${formatBRL(s.val)} | Entrada (${s.downPct}%): ${formatBRL(s.downVal)}\n` +
        `• Financiado: ${formatBRL(s.financed)} em ${s.years} anos (${simSystem})\n` +
        `• Parcela inicial estimada: ${formatBRL(s.first)}`
    );
  });

  /* ------------------------------------------------------------------------
     ANIMAÇÕES LEVES (INTERSECTION OBSERVER REVEAL + CONTADORES KPI)
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );

  document.querySelectorAll("[data-reveal]").forEach((el) => revealObserver.observe(el));

  const kpiObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count || 0);
        const prefix = el.dataset.prefix || "";
        const suffix = el.dataset.suffix || "";
        const start = performance.now();
        const duration = 700;

        const tick = (now) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        kpiObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );

  document.querySelectorAll(".kpi-num").forEach((el) => kpiObserver.observe(el));

  // Inicialização
  syncBadges();
  updateHeroSearchPreview();
  renderCatalog();
  calculateSim();
})();
