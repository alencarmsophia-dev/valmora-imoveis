import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bookmark,
  Building2,
  Calculator,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileCheck2,
  Heart,
  KeyRound,
  Layers,
  Lock,
  MapPin,
  Maximize2,
  Menu,
  MessageCircle,
  Scale,
  ShieldCheck,
  Sparkles,
  Sun,
  SunMoon,
  Trash2,
  Trees,
  X,
} from "lucide-react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { ExpandableTabs, type TabItem } from "@/components/ui/expandable-tabs";
import { LiquidButton, MetalButton } from "@/components/ui/liquid-glass-button";
import { CinematicFooter } from "@/components/ui/motion-footer";
import {
  EXPERTISE_ITEMS,
  HERO_SCENES,
  HOTSPOTS,
  PILLARS,
  RESIDENCES,
  STORAGE_SAVED_KEY,
  formatBRL,
  openWhatsApp,
  type ResidenceItem,
} from "@/data/valmoraData";

const RIBBON_ITEMS = [
  "CONCRETO APARENTE",
  "TRAVERTINO ROMANO",
  "BEIRA-RIO IMPERATRIZ",
  "FREIJÓ MACIÇO",
  "ACERVO OFF-MARKET",
  "CRECI-MA J-1048",
];

const NAV_TABS: TabItem[] = [
  { title: "Manifesto", icon: Sparkles },
  { title: "Acervo", icon: Building2 },
  { title: "Dia & Noite", icon: SunMoon },
  { type: "separator" },
  { title: "Pilares", icon: Compass },
  { title: "Simulação", icon: Calculator },
];

const NAV_HREFS: Record<number, string> = {
  0: "#manifesto",
  1: "#acervo",
  2: "#contraste",
  4: "#arquitetura",
  5: "#simulador",
};

const MOBILE_NAV = [
  { label: "Manifesto", href: "#manifesto" },
  { label: "Acervo Privado", href: "#acervo" },
  { label: "Dia & Noite", href: "#contraste" },
  { label: "Pilares", href: "#arquitetura" },
  { label: "Simulação", href: "#simulador" },
  { label: "Expertise", href: "#expertise" },
];

const PILLAR_ICONS = [Sun, Layers, Maximize2, Trees];
const EXPERTISE_ICONS = [KeyRound, Scale, Lock, FileCheck2];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero state (directional horizontal slide + mobile swipe)
  const [[heroIdx, heroDir], setHeroState] = useState<[number, number]>([0, 1]);
  const [heroDragOffset, setHeroDragOffset] = useState(0);
  const heroTouchRef = useRef<{ x: number; y: number; active: boolean; locked: "x" | "y" | null }>({
    x: 0,
    y: 0,
    active: false,
    locked: null,
  });

  const goHero = (nextIndex: number, dir?: number) => {
    const total = HERO_SCENES.length;
    const wrapped = ((nextIndex % total) + total) % total;
    setHeroState(([prev]) => {
      const computedDir = dir !== undefined ? dir : wrapped >= prev ? 1 : -1;
      return [wrapped, computedDir];
    });
  };

  const stepHero = (delta: number) => {
    setHeroState(([prev]) => {
      const total = HERO_SCENES.length;
      return [((prev + delta) % total + total) % total, delta >= 0 ? 1 : -1];
    });
  };

  const onHeroTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    const t = e.touches[0];
    if (!t) return;
    heroTouchRef.current = { x: t.clientX, y: t.clientY, active: true, locked: null };
    setHeroDragOffset(0);
  };

  const onHeroTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    const st = heroTouchRef.current;
    if (!st.active) return;
    const t = e.touches[0];
    if (!t) return;
    const dx = t.clientX - st.x;
    const dy = t.clientY - st.y;
    if (!st.locked) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        st.locked = "x";
      } else if (Math.abs(dy) > 10) {
        st.locked = "y";
      }
    }
    if (st.locked === "x") {
      setHeroDragOffset(Math.max(-140, Math.min(140, dx)));
    }
  };

  const onHeroTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const st = heroTouchRef.current;
    if (!st.active) return;
    const t = e.changedTouches[0];
    const dx = t ? t.clientX - st.x : heroDragOffset;
    const wasHorizontal = st.locked === "x";
    heroTouchRef.current = { x: 0, y: 0, active: false, locked: null };
    setHeroDragOffset(0);
    if (wasHorizontal && Math.abs(dx) > 42) {
      stepHero(dx < 0 ? 1 : -1);
    }
  };

  // Saved residences (localStorage)
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_SAVED_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  });

  // Gallery filter & scroll ref
  const [resFilter, setResFilter] = useState<string>("all");
  const galleryRef = useRef<HTMLDivElement>(null);

  // Dia <-> Noite curtain & hotspot
  const [curtainVal, setCurtainVal] = useState(56);
  const [activeHotspotKey, setActiveHotspotKey] = useState(HOTSPOTS[0].key);

  // Pillars tab
  const [activePillarKey, setActivePillarKey] = useState(PILLARS[0].key);

  // Simulator SAC / Price
  const [simResidenceName, setSimResidenceName] = useState(RESIDENCES[0].name);
  const [simValue, setSimValue] = useState(RESIDENCES[0].price);
  const [simDownPct, setSimDownPct] = useState(30);
  const [simYears, setSimYears] = useState(25);
  const [simRate, setSimRate] = useState(10.4);
  const [simSystem, setSimSystem] = useState<"SAC" | "PRICE">("SAC");

  // Expertise accordion
  const [openExpertiseIdx, setOpenExpertiseIdx] = useState<number>(0);

  // Modals
  const [dossierRes, setDossierRes] = useState<ResidenceItem | null>(null);
  const [visitOpen, setVisitOpen] = useState(false);
  const [visitResId, setVisitResId] = useState(RESIDENCES[0].id);
  const [visitDate, setVisitDate] = useState("");
  const [visitShift, setVisitShift] = useState("Tarde (14h30 às 17h)");
  const [visitName, setVisitName] = useState("");

  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);

  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inqName, setInqName] = useState("");
  const [inqGoal, setInqGoal] = useState("Aquisição de residência");
  const [inqBudget, setInqBudget] = useState("R$ 5M a R$ 8M");
  const [inqNotes, setInqNotes] = useState("");

  const [lgpdOpen, setLgpdOpen] = useState(false);

  // Toast
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2600);
  };

  // Sync savedIds to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // silent in private mode
    }
  }, [savedIds]);

  // Header scroll listener
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-cycle Hero every 6.5s (resets smoothly after manual swipe or tab click)
  useEffect(() => {
    const t = window.setTimeout(() => {
      stepHero(1);
    }, 6500);
    return () => window.clearTimeout(t);
  }, [heroIdx]);

  // Body scroll lock & Escape handler
  const anyModalOpen =
    mobileMenuOpen ||
    Boolean(dossierRes) ||
    visitOpen ||
    savedDrawerOpen ||
    inquiryOpen ||
    lgpdOpen;

  useEffect(() => {
    document.body.style.overflow = anyModalOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [anyModalOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMobileMenuOpen(false);
      setDossierRes(null);
      setVisitOpen(false);
      setSavedDrawerOpen(false);
      setInquiryOpen(false);
      setLgpdOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Filtered residences
  const filteredResidences = useMemo(() => {
    if (resFilter === "all") return RESIDENCES;
    return RESIDENCES.filter((r) => r.category === resFilter);
  }, [resFilter]);

  const savedResidences = useMemo(
    () => RESIDENCES.filter((r) => savedIds.includes(r.id)),
    [savedIds]
  );

  // SAC / Price calculation
  const simCalc = useMemo(() => {
    const downPayment = Math.round(simValue * (simDownPct / 100));
    const financed = Math.max(0, simValue - downPayment);
    const months = simYears * 12;
    const monthlyRate = Math.pow(1 + simRate / 100, 1 / 12) - 1;

    if (simSystem === "SAC") {
      const amort = financed / months;
      const first = amort + financed * monthlyRate;
      const last = amort + amort * monthlyRate;
      return { downPayment, financed, first, last };
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      const installment =
        monthlyRate > 0 ? (financed * (monthlyRate * factor)) / (factor - 1) : financed / months;
      return { downPayment, financed, first: installment, last: installment };
    }
  }, [simValue, simDownPct, simYears, simRate, simSystem]);

  const toggleSave = (id: string, name?: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        showToast(name ? `${name} removida da seleção.` : "Removida da seleção.");
        return prev.filter((item) => item !== id);
      }
      showToast(name ? `${name} salva na seleção privada.` : "Salva na seleção privada.");
      return [...prev, id];
    });
  };

  const openVisitFor = (res?: ResidenceItem) => {
    if (res) setVisitResId(res.id);
    setDossierRes(null);
    setVisitOpen(true);
  };

  const sendSimToResidence = (res: ResidenceItem) => {
    setSimResidenceName(res.name);
    setSimValue(res.price);
    setDossierRes(null);
    document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" });
    showToast(`Simulador ajustado para ${res.name}.`);
  };

  const handleScrollGallery = (dir: -1 | 1) => {
    if (!galleryRef.current) return;
    galleryRef.current.scrollBy({ left: dir * 380, behavior: "smooth" });
  };

  const handleVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = RESIDENCES.find((r) => r.id === visitResId) ?? RESIDENCES[0];
    const msg =
      `Olá VALMORA! Gostaria de agendar uma visita particular:\n` +
      `• Residência: ${res.name} (${formatBRL(res.price)})\n` +
      `• Data preferida: ${visitDate || "A combinar"}\n` +
      `• Período: ${visitShift}\n` +
      `• Nome: ${visitName.trim() || "Não informado"}`;
    openWhatsApp(msg);
    setVisitOpen(false);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg =
      `Olá Eduardo Alencar (VALMORA)! Solicito atendimento confidencial:\n` +
      `• Nome: ${inqName.trim() || "Não informado"}\n` +
      `• Assunto: ${inqGoal}\n` +
      `• Faixa patrimonial: ${inqBudget}` +
      (inqNotes.trim() ? `\n• Observações: ${inqNotes.trim()}` : "");
    openWhatsApp(msg);
    setInquiryOpen(false);
  };

  const handleSendSimWhatsApp = () => {
    const msg =
      `Olá VALMORA! Fiz uma simulação no portal e gostaria de aprofundar com um consultor:\n` +
      `• Referência: ${simResidenceName}\n` +
      `• Valor do imóvel: ${formatBRL(simValue)}\n` +
      `• Entrada (${simDownPct}%): ${formatBRL(simCalc.downPayment)}\n` +
      `• Financiado: ${formatBRL(simCalc.financed)}\n` +
      `• Prazo: ${simYears} anos · Taxa: ${simRate.toFixed(1)}% a.a.\n` +
      `• Sistema: ${simSystem} · 1ª parcela estimada: ${formatBRL(Math.round(simCalc.first))}`;
    openWhatsApp(msg);
  };

  const activeHero = HERO_SCENES[heroIdx];
  const activeHotspot =
    HOTSPOTS.find((h) => h.key === activeHotspotKey) ?? HOTSPOTS[0];
  const activePillar =
    PILLARS.find((p) => p.key === activePillarKey) ?? PILLARS[0];

  return (
    <div className="min-h-screen bg-[#090909] text-[#F6F3EE]">
      {/* =================================================================
          MAIN CONTENT WRAPPER (z-10 solid surface above GSAP Curtain Footer)
      ================================================================= */}
      <div className="relative z-10 bg-[#090909] shadow-[0_32px_90px_rgba(0,0,0,0.9)]">
        {/* ===============================================================
            ADAPTIVE QUIET LUXURY HEADER + #12 ORIGINAL ExpandableTabs
        =============================================================== */}
        <header
          className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
            scrolled
              ? "bg-[#090909]/85 backdrop-blur-xl border-b border-white/10 py-3"
              : "bg-gradient-to-b from-[#090909]/75 to-transparent py-4 md:py-5"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            <a
              href="#hero"
              className="flex items-center gap-3 group focus:outline-none"
              aria-label="VALMORA — Início"
            >
              <img
                src="/assets/img/logo-valmora-v2.png"
                alt="Emblema VALMORA"
                className="h-10 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="font-serif text-lg sm:text-xl tracking-[0.22em] text-[#F6F3EE]">
                VALMORA
              </span>
            </a>

            {/* Desktop Navigation using 100% original #12 ExpandableTabs */}
            <div className="hidden lg:block">
              <ExpandableTabs
                tabs={NAV_TABS}
                activeColor="text-[#C8A97E]"
                className="border-white/12 bg-[#090909]/75 backdrop-blur-xl"
                onChange={(index) => {
                  if (index !== null && NAV_HREFS[index]) {
                    document
                      .querySelector(NAV_HREFS[index])
                      ?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              />
            </div>

            {/* Header Actions */}
            <div className="flex items-center gap-2.5">
              {savedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSavedDrawerOpen(true)}
                  aria-label="Abrir seleção privada"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A97E]/45 bg-[#C8A97E]/12 px-3 py-2 text-xs font-medium text-[#C8A97E] hover:bg-[#C8A97E]/20 transition-colors"
                >
                  <Bookmark className="w-3.5 h-3.5 fill-current" />
                  <span>{savedIds.length}</span>
                </button>
              )}

              <div className="hidden sm:block">
                <LiquidButton
                  size="lg"
                  onClick={() => setInquiryOpen(true)}
                  className="rounded-full text-[#F6F3EE] text-xs uppercase tracking-[0.16em] px-6"
                >
                  Atendimento
                </LiquidButton>
              </div>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Abrir menu"
                className="lg:hidden inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 backdrop-blur-md px-3.5 py-2 text-xs sm:text-[13px] font-medium uppercase tracking-[0.18em] text-[#F6F3EE]"
              >
                <span>Menu</span>
                <Menu className="w-4 h-4 text-[#C8A97E]" />
              </button>
            </div>
          </div>
        </header>

        {/* ===============================================================
            CAPÍTULO 01 — HERO QUIET LUXURY (100svh, 4 CENAS ARQUITETÔNICAS)
        =============================================================== */}
        <section
          id="hero"
          onTouchStart={onHeroTouchStart}
          onTouchMove={onHeroTouchMove}
          onTouchEnd={onHeroTouchEnd}
          className="relative min-h-[100svh] w-full flex flex-col justify-end overflow-hidden bg-[#090909] touch-pan-y select-none"
        >
          {/* Full-bleed Architectural Plates — Horizontal Side-by-Side Slide (zero black flash) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              transform: heroDragOffset ? `translate3d(${heroDragOffset * 0.35}px, 0, 0)` : undefined,
              transition: heroDragOffset ? "none" : "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <AnimatePresence initial={false} custom={heroDir}>
              <motion.div
                key={heroIdx}
                custom={heroDir}
                variants={{
                  enter: (dir: number) => ({
                    x: dir > 0 ? "100%" : "-100%",
                    scale: 1.06,
                    opacity: 0.92,
                  }),
                  center: {
                    x: "0%",
                    scale: 1,
                    opacity: 1,
                  },
                  exit: (dir: number) => ({
                    x: dir > 0 ? "-38%" : "38%",
                    scale: 0.98,
                    opacity: 0.35,
                  }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.65, ease: "easeOut" },
                }}
                className="absolute inset-0 will-change-transform"
              >
                <picture>
                  <source srcSet={activeHero.webp} type="image/webp" />
                  <img
                    src={activeHero.jpg}
                    alt={activeHero.alt}
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </picture>
              </motion.div>
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/40 to-[#090909]/35" />
          </div>

          {/* Hero HUD */}
          <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 pt-32">
            <div className="max-w-3xl space-y-5">
              <div className="overflow-hidden">
                <AnimatePresence mode="wait" initial={false} custom={heroDir}>
                  <motion.div
                    key={heroIdx}
                    custom={heroDir}
                    variants={{
                      enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 44 : -44 }),
                      center: { opacity: 1, x: 0 },
                      exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -36 : 36 }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="text-[13px] sm:text-sm font-medium uppercase tracking-[0.2em] text-[#C8A97E] mb-3">
                      {activeHero.kicker}
                    </p>
                    <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-[1.02] text-[#F6F3EE]">
                      {activeHero.titleBefore}
                      <em className="italic text-[#E8D5B7]">{activeHero.titleEm}</em>
                    </h1>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Hero CTAs using 100% original #05 LiquidButton & MetalButton */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <LiquidButton
                  size="xl"
                  onClick={() =>
                    document
                      .getElementById("acervo")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="rounded-full text-[#F6F3EE] text-xs sm:text-sm uppercase tracking-[0.16em] px-8"
                >
                  <span className="flex items-center gap-2">
                    Explorar Acervo <ArrowUpRight className="w-4 h-4 text-[#C8A97E]" />
                  </span>
                </LiquidButton>

                <MetalButton
                  variant="gold"
                  onClick={() => openVisitFor()}
                  className="h-12 px-7 text-xs sm:text-sm uppercase tracking-[0.14em]"
                >
                  <span className="text-[#111114] font-bold">Agendar Visita</span>
                </MetalButton>
              </div>
            </div>

            {/* 4-Segment Architectural Scene Rail + Directional Controls */}
            <div className="mt-10 sm:mt-12 flex items-center justify-between gap-4 max-w-md">
              <div
                className="grid grid-cols-4 gap-2.5 sm:gap-3.5 flex-1"
                role="tablist"
                aria-label="Cenas arquitetônicas"
              >
                {HERO_SCENES.map((scene, idx) => (
                  <button
                    key={scene.kicker}
                    type="button"
                    role="tab"
                    aria-selected={idx === heroIdx}
                    aria-label={`Cena ${idx + 1}`}
                    onClick={() => goHero(idx)}
                    className="group py-2 focus:outline-none"
                  >
                    <span className="block h-[2px] w-full rounded-full bg-white/25 overflow-hidden">
                      {idx === heroIdx ? (
                        <motion.span
                          key={`bar-${heroIdx}`}
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 6.5, ease: "linear" }}
                          className="block h-full bg-[#C8A97E]"
                        />
                      ) : (
                        <span
                          className={`block h-full transition-all duration-300 ${
                            idx < heroIdx
                              ? "w-full bg-white/55"
                              : "w-0 bg-white/60 group-hover:w-1/2"
                          }`}
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => stepHero(-1)}
                  aria-label="Cena anterior"
                  className="h-8 w-8 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 flex items-center justify-center text-[#F6F3EE]/80 hover:text-[#F6F3EE] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepHero(1)}
                  aria-label="Próxima cena"
                  className="h-8 w-8 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 flex items-center justify-center text-[#F6F3EE]/80 hover:text-[#F6F3EE] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ===============================================================
            FAIXA ARQUITETÔNICA TRANSVERSAL
        =============================================================== */}
        <div className="border-y border-white/10 bg-[#111113] py-4 overflow-hidden select-none">
          <div className="valmora-ribbon-track items-center gap-10 text-xs font-medium tracking-[0.28em] text-[#F6F3EE]/60 uppercase">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-10 pr-10">
                {RIBBON_ITEMS.map((item) => (
                  <React.Fragment key={`${dup}-${item}`}>
                    <span>{item}</span>
                    <span className="text-[#C8A97E]">•</span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ===============================================================
            CAPÍTULO 02 — MANIFESTO EM MARFIM PURO (#F6F3EE)
        =============================================================== */}
        <section id="manifesto" className="py-20 sm:py-28 bg-[#F6F3EE] text-[#121214]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="inline-flex items-center gap-2 text-[13px] sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#8C6D46] mb-6">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Manifesto</span>
            </p>
            <p className="font-serif text-3xl sm:text-4xl lg:text-[2.95rem] font-normal leading-[1.22] text-[#121214]">
              Um imóvel extraordinário não se mede em metros quadrados. Mede-se em luz, em
              silêncio, na vista que permanece quando o dia termina — e na arquitetura feita
              para atravessar gerações.
            </p>

            <div className="h-px w-full bg-[#121214]/15 my-12" />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <div className="font-serif text-4xl sm:text-5xl text-[#121214]">
                  R$ 420M+
                </div>
                <p className="text-sm text-[#121214]/65 mt-2">
                  Em ativos assessorados com discrição
                </p>
              </div>
              <div>
                <div className="font-serif text-4xl sm:text-5xl text-[#121214]">
                  Off-Market
                </div>
                <p className="text-sm text-[#121214]/65 mt-2">
                  Carteira restrita fora de portais abertos
                </p>
              </div>
              <div>
                <div className="font-serif text-4xl sm:text-5xl text-[#121214]">
                  CRECI-MA
                </div>
                <p className="text-sm text-[#121214]/65 mt-2">
                  Auditoria jurídica e registral completa
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===============================================================
            CAPÍTULO 03 — ACERVO PRIVADO (11 RESIDÊNCIAS REAIS)
        =============================================================== */}
        <section id="acervo" className="py-20 sm:py-28 bg-[#090909]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div>
                <p className="inline-flex items-center gap-2 text-[13px] sm:text-sm font-medium uppercase tracking-[0.2em] text-[#C8A97E] mb-3">
                  <Building2 className="w-4 h-4 shrink-0" />
                  <span>Acervo Privado</span>
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#F6F3EE]">
                  Residências de <em className="italic text-[#E8D5B7]">assinatura.</em>
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {[
                    { key: "all", label: "Todas (11)" },
                    { key: "beira-rio", label: "Beira-Rio" },
                    { key: "condominio", label: "Condomínios" },
                    { key: "cobertura", label: "Cobertura" },
                  ].map((f) => (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setResFilter(f.key)}
                      className={`shrink-0 rounded-full px-3.5 py-2 text-xs transition-all ${
                        resFilter === f.key
                          ? "bg-[#C8A97E] text-[#090909] font-semibold"
                          : "border border-white/12 bg-white/[0.03] text-[#F6F3EE]/70 hover:border-[#C8A97E]/50"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <div className="hidden md:flex items-center gap-2 ml-2">
                  <button
                    type="button"
                    onClick={() => handleScrollGallery(-1)}
                    aria-label="Residência anterior"
                    className="h-10 w-10 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center text-[#F6F3EE] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleScrollGallery(1)}
                    aria-label="Próxima residência"
                    className="h-10 w-10 rounded-full border border-white/15 bg-white/[0.03] flex items-center justify-center text-[#F6F3EE] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal Editorial Track */}
          <div
            ref={galleryRef}
            className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory px-4 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] pb-6 no-scrollbar"
          >
            {filteredResidences.map((res) => {
              const isSaved = savedIds.includes(res.id);
              return (
                <article
                  key={res.id}
                  className="group snap-start shrink-0 w-[84vw] sm:w-[370px] lg:w-[410px] rounded-3xl border border-white/10 bg-[#121215] overflow-hidden hover:border-[#C8A97E]/45 transition-all duration-300 flex flex-col shadow-[0_18px_50px_rgba(0,0,0,0.5)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#090909]">
                    <button
                      type="button"
                      onClick={() => setDossierRes(res)}
                      className="block h-full w-full text-left focus:outline-none"
                    >
                      <picture>
                        <source srcSet={res.webp} type="image/webp" />
                        <img
                          src={res.img}
                          alt={res.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </picture>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#121215] via-transparent to-black/25" />
                    </button>

                    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3.5 py-1 text-[13px] font-medium text-[#E8D5B7]">
                      <MapPin className="w-3.5 h-3.5 text-[#C8A97E]" />
                      <span>{res.categoryLabel}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleSave(res.id, res.name)}
                      aria-label={
                        isSaved ? "Remover da seleção privada" : "Salvar na seleção privada"
                      }
                      className={`absolute top-4 right-4 h-9 w-9 rounded-full backdrop-blur-md border flex items-center justify-center transition-colors ${
                        isSaved
                          ? "bg-[#C8A97E] border-[#C8A97E] text-[#090909]"
                          : "bg-black/55 border-white/20 text-[#F6F3EE] hover:border-[#C8A97E]"
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
                    </button>
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <div className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.15em] text-[#C8A97E]">
                      {res.location}
                    </div>
                    <h3 className="font-serif text-2xl sm:text-[1.7rem] font-normal text-[#F6F3EE] mt-1">
                      {res.name}
                    </h3>
                    <div className="text-lg font-medium text-[#E8D5B7] mt-1">
                      {formatBRL(res.price)}
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-2 py-3 border-y border-white/10 text-xs text-[#F6F3EE]/70">
                      <span>{res.area}</span>
                      <span>{res.suites}</span>
                      <span>{res.garage}</span>
                    </div>

                    <div className="mt-4 pt-1 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setDossierRes(res)}
                        className="text-xs uppercase tracking-[0.14em] text-[#F6F3EE]/85 hover:text-[#C8A97E] transition-colors"
                      >
                        Abrir dossiê →
                      </button>
                      <button
                        type="button"
                        onClick={() => openVisitFor(res)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#C8A97E]/40 bg-[#C8A97E]/10 px-3.5 py-1.5 text-xs font-medium text-[#C8A97E] hover:bg-[#C8A97E] hover:text-[#090909] transition-colors"
                      >
                        Visita <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#F6F3EE]/50">
            <span>
              {filteredResidences.length} residências · Alto padrão &amp; Condomínios
            </span>
            <span>Deslize lateralmente e toque na obra para abrir o dossiê</span>
          </div>
        </section>

        {/* ===============================================================
            CAPÍTULO 04 — DIA & NOITE DENTRO DO #14 ORIGINAL ContainerScroll
        =============================================================== */}
        <section
          id="contraste"
          className="relative bg-[#0b0b0d] border-t border-white/10 overflow-hidden pb-20"
        >
          <ContainerScroll
            titleComponent={
              <div className="px-4 mb-6">
                <p className="inline-flex items-center justify-center gap-2 text-[13px] sm:text-sm font-medium uppercase tracking-[0.2em] text-[#C8A97E] mb-3">
                  <SunMoon className="w-4 h-4 shrink-0" />
                  <span>Dia &amp; Noite</span>
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#F6F3EE]">
                  A mesma residência sob{" "}
                  <em className="italic text-[#E8D5B7]">duas luzes.</em>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#F6F3EE]/65 max-w-2xl mx-auto">
                  Arraste sobre a fachada para ver a arquitetura transformar-se da luz natural
                  do dia para a iluminação cênica 2700K à noite.
                </p>
              </div>
            }
          >
            {/* Interactive Dia <-> Noite Curtain inside 3D Tablet */}
            <div className="relative h-full w-full select-none overflow-hidden rounded-xl bg-[#090909]">
              {/* After: Night */}
              <picture>
                <source srcSet="/assets/img/tour-noite.webp" type="image/webp" />
                <img
                  src="/assets/img/tour-noite.jpg"
                  alt="Mesma residência contemporânea iluminada à noite"
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              </picture>
              <span className="pointer-events-none absolute top-4 right-4 z-10 rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#E8D5B7]">
                NOITE · 2700K
              </span>

              {/* Before: Day (clipped by slider) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - curtainVal}% 0 0)` }}
              >
                <picture>
                  <source srcSet="/assets/img/tour-interativo.webp" type="image/webp" />
                  <img
                    src="/assets/img/tour-interativo.jpg"
                    alt="Mesma residência contemporânea sob sol natural do dia"
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                </picture>
                <span className="pointer-events-none absolute top-4 left-4 z-10 rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#F6F3EE]">
                  LUZ DO DIA
                </span>
              </div>

              {/* Divider Line & Knob */}
              <div
                className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-[#C8A97E] shadow-[0_0_20px_rgba(200,169,126,0.9)]"
                style={{ left: `${curtainVal}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-11 w-11 rounded-full bg-[#090909]/90 border-2 border-[#C8A97E] text-[#C8A97E] flex items-center justify-center text-sm shadow-2xl">
                  ↔
                </div>
              </div>

              {/* Native Range Input overlay */}
              <input
                type="range"
                min={4}
                max={96}
                value={curtainVal}
                onChange={(e) => setCurtainVal(Number(e.target.value))}
                aria-label="Comparar dia e noite da mesma residência"
                className="absolute inset-0 z-30 h-full w-full opacity-0 cursor-ew-resize"
              />
            </div>
          </ContainerScroll>

          {/* Architectural Hotspots Strip */}
          <div className="max-w-4xl mx-auto px-4 -mt-8 sm:-mt-14 relative z-20">
            <div className="flex flex-wrap justify-center gap-2 mb-5">
              {HOTSPOTS.map((hs) => {
                const active = hs.key === activeHotspot.key;
                return (
                  <button
                    key={hs.key}
                    type="button"
                    onClick={() => setActiveHotspotKey(hs.key)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm transition-all ${
                      active
                        ? "bg-[#C8A97E] text-[#090909] font-semibold"
                        : "border border-white/15 bg-[#121215] text-[#F6F3EE]/75 hover:border-[#C8A97E]/50"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        active ? "bg-[#090909]" : "bg-[#C8A97E]"
                      }`}
                    />
                    {hs.label}
                  </button>
                );
              })}
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#121215]/95 p-6 sm:p-7 text-center">
              <div className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.2em] text-[#C8A97E]">
                {activeHotspot.kicker}
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#F6F3EE] mt-2">
                {activeHotspot.title}
              </h3>
              <p className="text-sm sm:text-base text-[#F6F3EE]/65 mt-2 max-w-2xl mx-auto leading-relaxed">
                {activeHotspot.desc}
              </p>
            </div>
          </div>
        </section>

        {/* ===============================================================
            CAPÍTULO 05 — 4 PILARES ARQUITETÔNICOS
        =============================================================== */}
        <section
          id="arquitetura"
          className="relative py-24 sm:py-32 border-t border-white/10 overflow-hidden"
        >
          <div className="absolute inset-0">
            <picture>
              <source srcSet="/assets/img/arquitetura-pilares.webp" type="image/webp" />
              <img
                src="/assets/img/arquitetura-pilares.jpg"
                alt="Pátio arquitetônico em concreto aparente e travertino"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </picture>
            <div className="absolute inset-0 bg-[#090909]/80 backdrop-blur-[2px]" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="inline-flex items-center gap-2 text-[13px] sm:text-sm font-medium uppercase tracking-[0.2em] text-[#C8A97E] mb-3">
                <Compass className="w-4 h-4 shrink-0" />
                <span>Pilares</span>
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#F6F3EE]">
                Quatro critérios que definem{" "}
                <em className="italic text-[#E8D5B7]">o nosso olhar.</em>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-2.5">
                {PILLARS.map((pillar, idx) => {
                  const active = pillar.key === activePillar.key;
                  const PillarIcon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                  return (
                    <button
                      key={pillar.key}
                      type="button"
                      onClick={() => setActivePillarKey(pillar.key)}
                      className={`flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all ${
                        active
                          ? "border-[#C8A97E] bg-[#C8A97E]/15 text-[#F6F3EE]"
                          : "border-white/12 bg-black/50 text-[#F6F3EE]/65 hover:border-white/30"
                      }`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#C8A97E]/12 text-[#C8A97E]">
                        <PillarIcon className="w-4 h-4" />
                      </span>
                      <span className="text-sm sm:text-[15px] font-medium">{pillar.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-8 rounded-3xl border border-white/12 bg-[#090909]/85 backdrop-blur-xl p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar.key}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <p className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-[#C8A97E]">
                      {activePillar.tag}
                    </p>
                    <h3 className="font-serif text-3xl sm:text-4xl text-[#F6F3EE]">
                      {activePillar.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#F6F3EE]/70 leading-relaxed">
                      {activePillar.desc}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-3">
                      {activePillar.specs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-full border border-[#C8A97E]/30 bg-[#C8A97E]/10 px-3.5 py-1.5 text-xs text-[#E8D5B7]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* ===============================================================
            CAPÍTULO 06 — SIMULADOR PATRIMONIAL (SAC / PRICE)
        =============================================================== */}
        <section
          id="simulador"
          className="py-20 sm:py-28 bg-[#090909] border-t border-white/10"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <p className="inline-flex items-center gap-2 text-[13px] sm:text-sm font-medium uppercase tracking-[0.2em] text-[#C8A97E] mb-3">
                <Calculator className="w-4 h-4 shrink-0" />
                <span>Simulação</span>
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#F6F3EE]">
                Planejamento patrimonial{" "}
                <em className="italic text-[#E8D5B7]">sob medida.</em>
              </h2>
            </div>

            {/* Quick Residence Presets */}
            <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
              {RESIDENCES.slice(0, 6).map((res) => {
                const active = simResidenceName === res.name;
                return (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() => {
                      setSimResidenceName(res.name);
                      setSimValue(res.price);
                    }}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs transition-all ${
                      active
                        ? "bg-[#C8A97E] text-[#090909] font-semibold"
                        : "border border-white/12 bg-white/[0.03] text-[#F6F3EE]/70 hover:border-[#C8A97E]/50"
                    }`}
                  >
                    {res.name} · {formatBRL(res.price)}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Sliders */}
              <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#121215] p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex items-center justify-between text-sm mb-2.5">
                    <span className="text-[#F6F3EE]/70">Valor do imóvel</span>
                    <strong className="font-serif text-xl text-[#F6F3EE]">
                      {formatBRL(simValue)}
                    </strong>
                  </div>
                  <input
                    type="range"
                    min={700000}
                    max={15000000}
                    step={50000}
                    value={simValue}
                    onChange={(e) => setSimValue(Number(e.target.value))}
                    className="valmora-slider"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2.5">
                    <span className="text-[#F6F3EE]/70">Entrada ({simDownPct}%)</span>
                    <strong className="font-serif text-xl text-[#F6F3EE]">
                      {formatBRL(simCalc.downPayment)}
                    </strong>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={60}
                    step={5}
                    value={simDownPct}
                    onChange={(e) => setSimDownPct(Number(e.target.value))}
                    className="valmora-slider"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2.5">
                    <span className="text-[#F6F3EE]/70">Prazo</span>
                    <strong className="font-serif text-xl text-[#F6F3EE]">
                      {simYears} anos ({simYears * 12} meses)
                    </strong>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={35}
                    step={5}
                    value={simYears}
                    onChange={(e) => setSimYears(Number(e.target.value))}
                    className="valmora-slider"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2.5">
                    <span className="text-[#F6F3EE]/70">Taxa anual estimada</span>
                    <strong className="font-serif text-xl text-[#F6F3EE]">
                      {simRate.toFixed(1).replace(".", ",")}% a.a.
                    </strong>
                  </div>
                  <input
                    type="range"
                    min={9.0}
                    max={12.5}
                    step={0.1}
                    value={simRate}
                    onChange={(e) => setSimRate(Number(e.target.value))}
                    className="valmora-slider"
                  />
                </div>

                <div className="pt-2">
                  <div className="inline-flex rounded-full border border-white/12 bg-[#090909] p-1">
                    {(["SAC", "PRICE"] as const).map((sys) => (
                      <button
                        key={sys}
                        type="button"
                        onClick={() => setSimSystem(sys)}
                        className={`rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                          simSystem === sys
                            ? "bg-[#C8A97E] text-[#090909]"
                            : "text-[#F6F3EE]/65 hover:text-[#F6F3EE]"
                        }`}
                      >
                        {sys === "SAC" ? "SAC (Decrescente)" : "Price (Fixa)"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Summary Card */}
              <aside className="lg:col-span-5 rounded-3xl border border-[#C8A97E]/30 bg-[#121215] p-6 sm:p-8 flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.18em] text-[#C8A97E]">
                    Referência: {simResidenceName}
                  </div>
                  <div>
                    <div className="text-xs text-[#F6F3EE]/60">
                      {simSystem === "SAC"
                        ? "Primeira parcela estimada (SAC)"
                        : "Parcela fixa estimada (Price)"}
                    </div>
                    <div className="font-serif text-4xl sm:text-5xl text-[#F6F3EE] mt-1">
                      {formatBRL(Math.round(simCalc.first))}
                    </div>
                  </div>

                  <dl className="grid grid-cols-2 gap-4 pt-5 border-t border-white/10 text-sm">
                    <div>
                      <dt className="text-xs text-[#F6F3EE]/50">Financiado</dt>
                      <dd className="font-medium text-[#F6F3EE] mt-0.5">
                        {formatBRL(simCalc.financed)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#F6F3EE]/50">Última parcela</dt>
                      <dd className="font-medium text-[#F6F3EE] mt-0.5">
                        {formatBRL(Math.round(simCalc.last))}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#F6F3EE]/50">Entrada</dt>
                      <dd className="font-medium text-[#E8D5B7] mt-0.5">
                        {formatBRL(simCalc.downPayment)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#F6F3EE]/50">Sistema</dt>
                      <dd className="font-medium text-[#F6F3EE] mt-0.5">{simSystem}</dd>
                    </div>
                  </dl>
                  <p className="text-xs text-[#F6F3EE]/45">
                    Estimativa referencial sem seguros MIP/DFI. Sujeita à análise bancária.
                  </p>
                </div>

                <div className="pt-6">
                  <MetalButton
                    variant="gold"
                    onClick={handleSendSimWhatsApp}
                    className="w-full h-12 text-xs uppercase tracking-[0.16em]"
                  >
                    <span className="flex items-center justify-center gap-2 text-[#111114] font-bold">
                      <MessageCircle className="w-4 h-4" /> Enviar ao consultor
                    </span>
                  </MetalButton>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ===============================================================
            CAPÍTULO 07 — EXPERTISE (4 ACCORDIONS)
        =============================================================== */}
        <section
          id="expertise"
          className="py-20 sm:py-28 bg-[#0b0b0d] border-t border-white/10"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <p className="inline-flex items-center gap-2 text-[13px] sm:text-sm font-medium uppercase tracking-[0.2em] text-[#C8A97E] mb-3">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Expertise</span>
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#F6F3EE]">
                Como conduzimos{" "}
                <em className="italic text-[#E8D5B7]">cada conquista.</em>
              </h2>
            </div>

            <div className="divide-y divide-white/12 border-y border-white/12">
              {EXPERTISE_ITEMS.map((item, idx) => {
                const open = idx === openExpertiseIdx;
                const ExpIcon = EXPERTISE_ICONS[idx % EXPERTISE_ICONS.length];
                return (
                  <div key={item.title}>
                    <button
                      type="button"
                      onClick={() => setOpenExpertiseIdx(open ? -1 : idx)}
                      aria-expanded={open}
                      className="w-full py-6 flex items-center justify-between gap-4 text-left group"
                    >
                      <div className="flex items-center gap-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C8A97E]/25 bg-[#C8A97E]/10 text-[#C8A97E]">
                          <ExpIcon className="w-4 h-4" />
                        </span>
                        <span className="font-serif text-2xl sm:text-3xl text-[#F6F3EE] group-hover:text-[#E8D5B7] transition-colors">
                          {item.title}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#C8A97E] shrink-0 transition-transform duration-300 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pl-12 text-sm sm:text-base text-[#F6F3EE]/65 max-w-2xl leading-relaxed">
                            {item.desc}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===============================================================
            CAPÍTULO 08 — FECHAMENTO NOTURNO
        =============================================================== */}
        <section
          id="contato"
          className="relative py-28 sm:py-36 overflow-hidden border-t border-white/10"
        >
          <div className="absolute inset-0">
            <picture>
              <source srcSet="/assets/img/fachada-noturna.webp" type="image/webp" />
              <img
                src="/assets/img/fachada-noturna.jpg"
                alt="Fachada residencial contemporânea iluminada ao crepúsculo"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/70 to-[#090909]/60" />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
            <p className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.26em] text-[#C8A97E]">
              ATENDIMENTO CONFIDENCIAL
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl font-light text-[#F6F3EE]">
              Inicie uma conversa <em className="italic text-[#E8D5B7]">privada.</em>
            </h2>
            <p className="text-sm sm:text-base text-[#F6F3EE]/75 max-w-xl mx-auto">
              Visitas particulares e avaliações sigilosas conduzidas por Eduardo Alencar,
              Diretor de Curadoria.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <MetalButton
                variant="gold"
                onClick={() => openVisitFor()}
                className="h-12 px-8 text-xs uppercase tracking-[0.16em]"
              >
                <span className="text-[#111114] font-bold">Agendar Visita</span>
              </MetalButton>
              <LiquidButton
                size="xl"
                onClick={() => setInquiryOpen(true)}
                className="rounded-full text-[#F6F3EE] text-xs uppercase tracking-[0.16em] px-8"
              >
                Falar com Diretoria
              </LiquidButton>
            </div>
          </div>
        </section>
      </div>

      {/* =================================================================
          #06 ORIGINAL GSAP CURTAIN REVEAL FOOTER (VALMORA)
      ================================================================= */}
      <CinematicFooter
        onOpenLgpd={() => setLgpdOpen(true)}
        onOpenVisit={() => openVisitFor()}
      />

      {/* =================================================================
          TOAST NOTIFICATION
      ================================================================= */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full border border-[#C8A97E]/45 bg-[#121215]/95 backdrop-blur-xl px-5 py-2.5 text-xs sm:text-sm text-[#F6F3EE] shadow-2xl"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* =================================================================
          MOBILE DRAWER
      ================================================================= */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-50 lg:hidden bg-black/80 backdrop-blur-md flex justify-end"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="w-[84%] max-w-sm h-full bg-[#0e0e11] border-l border-white/10 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <span className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-[#C8A97E]">
                    VALMORA · IMPERATRIZ
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Fechar menu"
                    className="h-9 w-9 rounded-full border border-white/15 flex items-center justify-center text-[#F6F3EE]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-5 flex flex-col gap-1.5">
                  {MOBILE_NAV.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-xl px-4 py-3 font-serif text-2xl text-[#F6F3EE] hover:bg-white/[0.04] hover:text-[#C8A97E] transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-2.5 pt-5 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openVisitFor();
                  }}
                  className="w-full rounded-full bg-[#C8A97E] py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#090909]"
                >
                  Agendar Visita
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setInquiryOpen(true);
                  }}
                  className="w-full rounded-full border border-white/15 py-3 text-xs uppercase tracking-[0.16em] text-[#F6F3EE]"
                >
                  Atendimento Privado
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =================================================================
          MODAL A — DOSSIÊ DA RESIDÊNCIA
      ================================================================= */}
      <AnimatePresence>
        {dossierRes && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDossierRes(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md p-4 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl border border-white/12 bg-[#121215] overflow-hidden shadow-2xl my-auto grid grid-cols-1 md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setDossierRes(null)}
                aria-label="Fechar dossiê"
                className="absolute top-4 right-4 z-20 h-10 w-10 rounded-full bg-black/65 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#F6F3EE]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="md:col-span-6 relative min-h-[240px] bg-[#090909]">
                <picture>
                  <source srcSet={dossierRes.webp} type="image/webp" />
                  <img
                    src={dossierRes.img}
                    alt={dossierRes.name}
                    className="h-full w-full object-cover"
                  />
                </picture>
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3.5 py-1 text-[13px] font-medium text-[#E8D5B7]">
                  <MapPin className="w-3.5 h-3.5 text-[#C8A97E]" />
                  <span>{dossierRes.categoryLabel}</span>
                </span>
              </div>

              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <p className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.2em] text-[#C8A97E]">
                    {dossierRes.location}
                  </p>
                  <h3 className="font-serif text-3xl text-[#F6F3EE]">{dossierRes.name}</h3>
                  <div className="text-xl font-medium text-[#E8D5B7]">
                    {formatBRL(dossierRes.price)}
                  </div>
                  <p className="text-sm text-[#F6F3EE]/70 leading-relaxed">
                    {dossierRes.desc}
                  </p>

                  <dl className="grid grid-cols-2 gap-3 py-3 border-y border-white/10 text-xs">
                    <div>
                      <dt className="text-[#F6F3EE]/45">Área construída</dt>
                      <dd className="text-[#F6F3EE] font-medium mt-0.5">{dossierRes.area}</dd>
                    </div>
                    <div>
                      <dt className="text-[#F6F3EE]/45">Terreno / Planta</dt>
                      <dd className="text-[#F6F3EE] font-medium mt-0.5">{dossierRes.lot}</dd>
                    </div>
                    <div>
                      <dt className="text-[#F6F3EE]/45">Dormitórios</dt>
                      <dd className="text-[#F6F3EE] font-medium mt-0.5">{dossierRes.suites}</dd>
                    </div>
                    <div>
                      <dt className="text-[#F6F3EE]/45">Garagem</dt>
                      <dd className="text-[#F6F3EE] font-medium mt-0.5">{dossierRes.garage}</dd>
                    </div>
                  </dl>

                  <ul className="space-y-1.5">
                    {dossierRes.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#F6F3EE]/80"
                      >
                        <Check className="w-4 h-4 text-[#C8A97E] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => openVisitFor(dossierRes)}
                    className="flex-1 rounded-full bg-[#C8A97E] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#090909]"
                  >
                    Agendar Visita
                  </button>
                  <button
                    type="button"
                    onClick={() => sendSimToResidence(dossierRes)}
                    className="rounded-full border border-white/15 px-4 py-3 text-xs uppercase tracking-[0.12em] text-[#F6F3EE] hover:border-[#C8A97E]"
                  >
                    Simular
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSave(dossierRes.id, dossierRes.name)}
                    className="rounded-full border border-white/15 px-4 py-3 text-xs uppercase tracking-[0.12em] text-[#C8A97E] hover:border-[#C8A97E]"
                  >
                    {savedIds.includes(dossierRes.id) ? "Salva" : "Salvar"}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =================================================================
          MODAL B — VISITA PRIVADA (BOTTOM SHEET)
      ================================================================= */}
      <AnimatePresence>
        {visitOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVisitOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-t-3xl sm:rounded-3xl border border-white/15 bg-[#121215] p-6 sm:p-7 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setVisitOpen(false)}
                aria-label="Fechar agendamento"
                className="absolute top-4 right-4 h-9 w-9 rounded-full border border-white/15 flex items-center justify-center text-[#F6F3EE]"
              >
                <X className="w-4 h-4" />
              </button>

              <p className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-[#C8A97E]">
                VISITA PRIVADA
              </p>
              <h3 className="font-serif text-3xl text-[#F6F3EE] mt-1">
                Reserve sua visita particular.
              </h3>

              <form onSubmit={handleVisitSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs text-[#F6F3EE]/65 mb-1.5">Residência</label>
                  <select
                    value={visitResId}
                    onChange={(e) => setVisitResId(e.target.value)}
                    className="w-full rounded-xl border border-white/12 bg-[#090909] px-3.5 py-2.5 text-sm text-[#F6F3EE] focus:border-[#C8A97E] focus:outline-none"
                  >
                    {RESIDENCES.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} — {formatBRL(r.price)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-[#F6F3EE]/65 mb-1.5">Data</label>
                    <input
                      type="date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-[#090909] px-3 py-2.5 text-sm text-[#F6F3EE] focus:border-[#C8A97E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#F6F3EE]/65 mb-1.5">Horário</label>
                    <select
                      value={visitShift}
                      onChange={(e) => setVisitShift(e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-[#090909] px-3 py-2.5 text-sm text-[#F6F3EE] focus:border-[#C8A97E] focus:outline-none"
                    >
                      <option value="Manhã (09h às 11h30)">Manhã (09h – 11h30)</option>
                      <option value="Tarde (14h30 às 17h)">Tarde (14h30 – 17h)</option>
                      <option value="Pôr do Sol (17h15 às 18h45)">
                        Pôr do Sol (17h15 – 18h45)
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#F6F3EE]/65 mb-1.5">Seu nome</label>
                  <input
                    type="text"
                    required
                    value={visitName}
                    onChange={(e) => setVisitName(e.target.value)}
                    placeholder="Ex.: Ricardo Mendes"
                    className="w-full rounded-xl border border-white/12 bg-[#090909] px-3.5 py-2.5 text-sm text-[#F6F3EE] focus:border-[#C8A97E] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#C8A97E] py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#090909]"
                >
                  Confirmar no WhatsApp
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =================================================================
          MODAL C — SELEÇÃO PRIVADA (RIGHT DRAWER)
      ================================================================= */}
      <AnimatePresence>
        {savedDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSavedDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-end"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md h-full bg-[#121215] border-l border-white/12 p-6 flex flex-col justify-between"
            >
              <div className="overflow-y-auto">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div>
                    <p className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.2em] text-[#C8A97E]">
                      CURADORIA PESSOAL
                    </p>
                    <h3 className="font-serif text-2xl text-[#F6F3EE]">Seleção Privada</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSavedDrawerOpen(false)}
                    aria-label="Fechar seleção"
                    className="h-9 w-9 rounded-full border border-white/15 flex items-center justify-center text-[#F6F3EE]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-5 space-y-3">
                  {savedResidences.length === 0 ? (
                    <p className="text-sm text-[#F6F3EE]/55">
                      Nenhuma residência salva ainda.
                    </p>
                  ) : (
                    savedResidences.map((r) => (
                      <div
                        key={r.id}
                        className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#090909] p-3"
                      >
                        <img
                          src={r.img}
                          alt={r.name}
                          className="h-16 w-20 rounded-xl object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-serif text-lg text-[#F6F3EE] truncate">
                            {r.name}
                          </div>
                          <div className="text-xs text-[#C8A97E]">{formatBRL(r.price)}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleSave(r.id, r.name)}
                          aria-label="Remover"
                          className="h-8 w-8 rounded-full border border-white/12 flex items-center justify-center text-[#F6F3EE]/60 hover:text-rose-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {savedResidences.length > 0 && (
                <div className="pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => {
                      const list = savedResidences
                        .map((r) => `• ${r.name} (${formatBRL(r.price)})`)
                        .join("\n");
                      openWhatsApp(
                        `Olá Eduardo Alencar (VALMORA)! Salvei esta seleção privada no portal:\n${list}\n\nPodemos agendar uma conversa?`
                      );
                    }}
                    className="w-full rounded-full bg-[#C8A97E] py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#090909]"
                  >
                    Enviar seleção ao Diretor
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =================================================================
          MODAL D — ATENDIMENTO CONFIDENCIAL
      ================================================================= */}
      <AnimatePresence>
        {inquiryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInquiryOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md p-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl border border-white/15 bg-[#121215] p-6 sm:p-7 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setInquiryOpen(false)}
                aria-label="Fechar atendimento"
                className="absolute top-4 right-4 h-9 w-9 rounded-full border border-white/15 flex items-center justify-center text-[#F6F3EE]"
              >
                <X className="w-4 h-4" />
              </button>

              <p className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] text-[#C8A97E]">
                ATENDIMENTO CONFIDENCIAL
              </p>
              <h3 className="font-serif text-3xl text-[#F6F3EE] mt-1">
                Inicie uma conversa privada.
              </h3>

              <form onSubmit={handleInquirySubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs text-[#F6F3EE]/65 mb-1.5">Seu nome</label>
                  <input
                    type="text"
                    required
                    value={inqName}
                    onChange={(e) => setInqName(e.target.value)}
                    placeholder="Ex.: Patrícia Lima"
                    className="w-full rounded-xl border border-white/12 bg-[#090909] px-3.5 py-2.5 text-sm text-[#F6F3EE] focus:border-[#C8A97E] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-[#F6F3EE]/65 mb-1.5">Assunto</label>
                    <select
                      value={inqGoal}
                      onChange={(e) => setInqGoal(e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-[#090909] px-3 py-2.5 text-sm text-[#F6F3EE] focus:border-[#C8A97E] focus:outline-none"
                    >
                      <option value="Aquisição de residência">Aquisição de residência</option>
                      <option value="Acesso ao acervo off-market">
                        Acesso ao acervo off-market
                      </option>
                      <option value="Venda confidencial do meu imóvel">
                        Venda confidencial do meu imóvel
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-[#F6F3EE]/65 mb-1.5">
                      Faixa patrimonial
                    </label>
                    <select
                      value={inqBudget}
                      onChange={(e) => setInqBudget(e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-[#090909] px-3 py-2.5 text-sm text-[#F6F3EE] focus:border-[#C8A97E] focus:outline-none"
                    >
                      <option value="Até R$ 3M">Até R$ 3M</option>
                      <option value="R$ 3M a R$ 5M">R$ 3M a R$ 5M</option>
                      <option value="R$ 5M a R$ 8M">R$ 5M a R$ 8M</option>
                      <option value="Acima de R$ 8M">Acima de R$ 8M</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#F6F3EE]/65 mb-1.5">
                    Observações (opcional)
                  </label>
                  <textarea
                    rows={2}
                    value={inqNotes}
                    onChange={(e) => setInqNotes(e.target.value)}
                    placeholder="Condomínio, vista para o rio, prazo..."
                    className="w-full rounded-xl border border-white/12 bg-[#090909] px-3.5 py-2.5 text-sm text-[#F6F3EE] focus:border-[#C8A97E] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#C8A97E] py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#090909]"
                >
                  Continuar no WhatsApp
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =================================================================
          MODAL E — PRIVACIDADE & LGPD
      ================================================================= */}
      <AnimatePresence>
        {lgpdOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLgpdOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md p-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border border-white/15 bg-[#121215] p-6 sm:p-8 shadow-2xl space-y-4"
            >
              <button
                type="button"
                onClick={() => setLgpdOpen(false)}
                aria-label="Fechar privacidade"
                className="absolute top-4 right-4 h-9 w-9 rounded-full border border-white/15 flex items-center justify-center text-[#F6F3EE]"
              >
                <X className="w-4 h-4" />
              </button>
              <p className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.2em] text-[#C8A97E]">
                CONFORMIDADE LGPD · LEI 13.709/2018
              </p>
              <h3 className="font-serif text-3xl text-[#F6F3EE]">
                Privacidade &amp; Sigilo Patrimonial
              </h3>
              <div className="space-y-3 text-sm text-[#F6F3EE]/70 leading-relaxed">
                <p>
                  A <strong className="text-[#F6F3EE]">Valmora Negócios Imobiliários Ltda.</strong>{" "}
                  (CNPJ 54.819.203/0001-64 · CRECI-MA J-1048) trata os dados fornecidos neste
                  portal exclusivamente para atendimento imobiliário sob demanda.
                </p>
                <p>
                  Sua seleção privada fica salva apenas no armazenamento local do seu navegador.
                  Nenhuma informação é comercializada ou compartilhada com terceiros.
                </p>
                <p>
                  Canal de privacidade:{" "}
                  <strong className="text-[#F6F3EE]">privado@valmora.com.br</strong> · WhatsApp{" "}
                  <strong className="text-[#F6F3EE]">(99) 98473-1371</strong>.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
