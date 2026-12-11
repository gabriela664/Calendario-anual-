import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Heart,
  Shield,
  Activity,
  Calendar,
  CheckCircle2,
  Phone,
  Mail,
  FileText,
  Users,
  Check,
  Plus,
  ChevronDown,
  ChevronRight,
  Truck,
  FileCheck,
  Gift,
  Clock,
  ArrowRight,
  BookOpen,
  Building,
  ShieldCheck,
  MessageSquare,
  FileSpreadsheet,
  Download,
  Search,
  ExternalLink,
  Award,
  Sparkles,
  Stethoscope,
  GraduationCap
} from "lucide-react";

import {
  CALENDAR_CAMPAIGNS,
  HEALTH_ACTIONS,
  CHECKUP_CARDS,
  BENEFITS,
  YEAR_ROUND_LECTURES,
  NR_TRAININGS,
  FAQS
} from "./data";

import LeadModal from "./components/LeadModal";
import OutubroRosaBlog from "./components/OutubroRosaBlog";
import SetembroAmareloBlog from "./components/SetembroAmareloBlog";
import NovembroAzulBlog from "./components/NovembroAzulBlog";
import DezembroVermelhoBlog from "./components/DezembroVermelhoBlog";
import ActionsPhotoAlbum from "./components/ActionsPhotoAlbum";

// Authentic Awareness Ribbon SVG component
function AwarenessRibbon({
  color,
  strokeColor = "rgba(0,0,0,0.25)",
  className = "w-3.5 h-4.5"
}: {
  color: string;
  strokeColor?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 34"
      className={`${className} inline-block shrink-0 drop-shadow-xs transition-transform hover:scale-125`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer Ribbon Body with crossed tails and loop */}
      <path
        d="M4.5 32.5 L10.5 19 C6.8 14.2 6 8.5 9 4.2 C12 0.2 16.8 0.2 19.8 4.2 C22.8 8.5 22 14.2 18.3 19 L24.3 32.5 L19.8 30.5 L14.4 22.8 L9 30.5 L4.5 32.5 Z"
        fill={color}
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Inner cutout loop */}
      <path
        d="M14.4 7.2 C12 11 12.8 15 14.4 17.5 C16 15 16.8 11 14.4 7.2 Z"
        fill="white"
        fillOpacity="0.9"
      />
    </svg>
  );
}

// Custom generated images matching the brand theme
const heroImage = "/src/assets/images/reque_hero_corporate_1784220648379.jpg";
const mobileUnitImage = "/src/assets/images/reque_mobile_unit_1784220660856.jpg";
const voucherImage = "/src/assets/images/reque_voucher_saude_1784220674406.jpg";

function getCampaignRibbon(month: string) {
  switch (month.toLowerCase()) {
    case "janeiro":
      return { color: "#FFFFFF", strokeColor: "#475569" };
    case "fevereiro":
      return { color: "#F97316", strokeColor: "#C2410C" };
    case "março":
      return { color: "#EC4899", strokeColor: "#BE185D" };
    case "abril":
      return { color: "#16A34A", strokeColor: "#15803D" };
    case "maio":
      return { color: "#EAB308", strokeColor: "#A16207" };
    case "junho":
      return { color: "#EF4444", strokeColor: "#B91C1C" };
    case "julho":
      return { color: "#8B5CF6", strokeColor: "#6D28D9" };
    case "agosto":
      return { color: "#DC2626", strokeColor: "#991B1B" };
    case "setembro":
      return { color: "#FACC15", strokeColor: "#CA8A04" };
    case "outubro":
      return { color: "#F472B6", strokeColor: "#DB2777" };
    case "novembro":
      return { color: "#3B82F6", strokeColor: "#1D4ED8" };
    case "dezembro":
      return { color: "#EF4444", strokeColor: "#B91C1C" };
    default:
      return { color: "#FB923C", strokeColor: "#EA580C" };
  }
}

export default function App() {
  const [currentView, setCurrentView] = React.useState<"catalog" | "outubro-rosa" | "setembro-amarelo" | "novembro-azul" | "dezembro-vermelho">(() => {
    if (typeof window !== "undefined") {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path.includes("outubro-rosa") || hash.includes("outubro-rosa")) {
        return "outubro-rosa";
      }
      if (path.includes("setembro-amarelo") || hash.includes("setembro-amarelo")) {
        return "setembro-amarelo";
      }
      if (path.includes("novembro-azul") || hash.includes("novembro-azul")) {
        return "novembro-azul";
      }
      if (path.includes("dezembro-vermelho") || hash.includes("dezembro-vermelho")) {
        return "dezembro-vermelho";
      }
    }
    return "catalog";
  });

  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedInterestForModal, setSelectedInterestForModal] = React.useState("");
  const [activeFaqIndex, setActiveFaqIndex] = React.useState<number | null>(null);
  const [activeSection, setActiveSection] = React.useState("visao-geral");

  // Selection states for custom proposal builder
  const [selectedServices, setSelectedServices] = React.useState<string[]>([]);
  const [selectedLectures, setSelectedLectures] = React.useState<string[]>([]);
  const [selectedLectureForActions, setSelectedLectureForActions] = React.useState<string | null>(null);
  const [selectedComplementaryActions, setSelectedComplementaryActions] = React.useState<string[]>([]);
  const [lectureSourceMode, setLectureSourceMode] = React.useState<"calendario" | "catalogo">("calendario");
  const [selectedMonthCampaignFilter, setSelectedMonthCampaignFilter] = React.useState<string>("Todos");
  const [selectedLectureCategoryFilter, setSelectedLectureCategoryFilter] = React.useState<string>("Todas");
  const [lectureSearch, setLectureSearch] = React.useState<string>("");
  const [expandedLectureCategories, setExpandedLectureCategories] = React.useState<string[]>([
    "saude-preventiva"
  ]);

  React.useEffect(() => {
    const handleUrlChange = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path.includes("outubro-rosa") || hash.includes("outubro-rosa")) {
        setCurrentView("outubro-rosa");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (path.includes("setembro-amarelo") || hash.includes("setembro-amarelo")) {
        setCurrentView("setembro-amarelo");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (path.includes("novembro-azul") || hash.includes("novembro-azul")) {
        setCurrentView("novembro-azul");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (path.includes("dezembro-vermelho") || hash.includes("dezembro-vermelho")) {
        setCurrentView("dezembro-vermelho");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setCurrentView("catalog");
      }
    };
    window.addEventListener("popstate", handleUrlChange);
    window.addEventListener("hashchange", handleUrlChange);
    return () => {
      window.removeEventListener("popstate", handleUrlChange);
      window.removeEventListener("hashchange", handleUrlChange);
    };
  }, []);

  const navigateToOutubroRosa = () => {
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", "/blog/outubro-rosa-nas-empresas");
    }
    setCurrentView("outubro-rosa");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToSetembroAmarelo = () => {
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", "/blog/setembro-amarelo-2026");
    }
    setCurrentView("setembro-amarelo");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToNovembroAzul = () => {
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", "/blog/novembro-azul-nas-empresas");
    }
    setCurrentView("novembro-azul");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToDezembroVermelho = () => {
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", "/blog/dezembro-vermelho-rh");
    }
    setCurrentView("dezembro-vermelho");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToCatalog = () => {
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", "/");
    }
    setCurrentView("catalog");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleLectureCategory = (catId: string) => {
    setExpandedLectureCategories((prev) =>
      prev.includes(catId) ? prev.filter((id) => id !== catId) : [...prev, catId]
    );
  };

  const handleExpandAllLectures = () => {
    setExpandedLectureCategories([...YEAR_ROUND_LECTURES.map((c) => c.id), "outros-treinamentos"]);
  };

  const handleCollapseAllLectures = () => {
    setExpandedLectureCategories([]);
  };

  const ADDITIONAL_SERVICES = [
    {
      id: "cupom-desconto",
      title: "Cupom de Desconto para Exames",
      description: "Distribuição de vouchers e cupons de desconto exclusivos para os colaboradores realizarem exames de check-up.",
      badge: "Benefício Extra"
    },
    {
      id: "desconto-folha",
      title: "Exames com Desconto em Folha",
      description: "Exames faturados pela empresa para desconto em folha de pagamento.",
      badge: "Faturamento Flexível"
    },
    {
      id: "bioimpedancia",
      title: "Bioimpedância Corporal",
      description: "Avaliação rápida de composição corporal in loco mensurando massa magra, taxa de gordura e hidratação.",
      badge: "Ação In Loco"
    },
    {
      id: "pressao-glicemia",
      title: "Aferição de Pressão + Glicemia In Loco",
      description: "Triagem de saúde preventiva com aferição de pressão arterial e teste de glicose no sangue no dia da ação presencial.",
      badge: "Triagem Preventiva"
    },
    {
      id: "ambulatorio-movel",
      title: "Ambulatório Móvel para Exames de Check-up Incompany",
      description: "Unidade móvel equipada com equipe de enfermagem estacionada na empresa para coleta e exames preventivos de check-up.",
      badge: "Logística In-Company"
    },
    {
      id: "sorteio-exames",
      title: "Sorteio de Exames",
      description: "Sorteio de pacotes completos de check-up preventivo para aumentar o engajamento e a participação da equipe no evento.",
      badge: "Engajamento"
    },
    {
      id: "massagem-relaxante",
      title: "Ações de Massagem Relaxante",
      description: "Sessões de Quick Massage e massagem relaxante na empresa para alívio de tensões musculares, estresse e bem-estar.",
      badge: "Bem-Estar"
    }
  ];

  // Navigation tabs for the sticky bar
  const navTabs = [
    { id: "visao-geral", label: "Visão Geral" },
    { id: "calendario", label: "Calendário Anual" },
    { id: "palestras-e-acoes", label: "Palestras & Ações" },
    { id: "servicos-adicionais", label: "Serviços Adicionais" },
    { id: "duvidas", label: "Dúvidas" },
  ];

  // Monitor scroll to update active navigation tab
  React.useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      for (const tab of navTabs) {
        const el = document.getElementById(tab.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(tab.id);
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openProposalModal = (topic: string = "") => {
    setSelectedInterestForModal(topic);
    setIsModalOpen(true);
  };

  const toggleFaq = (index: number) => {
    setActiveFaqIndex(activeFaqIndex === index ? null : index);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Offset for sticky headers
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setActiveSection(id);
    }
  };

  if (currentView === "outubro-rosa") {
    return (
      <>
        <OutubroRosaBlog
          onBackToCatalog={navigateToCatalog}
          onRequestProposal={(topic) => openProposalModal(topic || "Outubro Rosa")}
        />
        <LeadModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          defaultInterest={selectedInterestForModal}
        />
      </>
    );
  }

  if (currentView === "setembro-amarelo") {
    return (
      <SetembroAmareloBlog
        onBackToCatalog={navigateToCatalog}
      />
    );
  }

  if (currentView === "novembro-azul") {
    return (
      <NovembroAzulBlog
        onBackToCatalog={navigateToCatalog}
      />
    );
  }

  if (currentView === "dezembro-vermelho") {
    return (
      <>
        <DezembroVermelhoBlog
          onBackToCatalog={navigateToCatalog}
          onRequestProposal={(topic) => openProposalModal(topic || "Dezembro Vermelho")}
        />
        <LeadModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          defaultInterest={selectedInterestForModal}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-800 antialiased selection:bg-brand-orange selection:text-white bg-grid-lines flex flex-col justify-between" id="catalog-app-root">
      
      {/* HEADER BAR */}
      <header className="h-16 bg-brand-dark px-4 md:px-8 flex items-center justify-between border-b-4 border-brand-orange shadow-lg sticky top-0 z-50">
        <div className="flex items-center">
          <span className="text-white font-black text-lg sm:text-xl tracking-tight">Reque Saúde 360°</span>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => openProposalModal("Geral")}
            className="bg-brand-orange hover:bg-brand-orange-hover text-white px-5 py-2.5 rounded-full text-xs font-extrabold shadow-md transition-all active:scale-95 cursor-pointer uppercase tracking-wider"
            id="header-cta-btn"
          >
            Solicitar Proposta
          </button>
        </div>
      </header>

      {/* STICKY CATALOG NAVIGATION SUB-BAR */}
      <div className="sticky top-16 bg-white border-b border-brand-dark/10 shadow-sm z-40 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-12">
          <div className="flex gap-1">
            {navTabs.map((tab) => {
              const isActive = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => scrollToSection(tab.id)}
                  className={`px-4 h-12 text-xs font-bold transition-all relative flex items-center cursor-pointer ${
                    isActive ? "text-brand-blue" : "text-gray-500 hover:text-brand-blue"
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-1 bg-brand-orange"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-brand-orange" />
            Catálogo Interativo
          </div>
        </div>
      </div>

      {/* MAIN BROCHURE CONTENT */}
      <main className="flex-grow max-w-7xl w-full mx-auto p-4 md:p-6 space-y-12">
        
        {/* SECTION 1: HERO / INTRO (CAPA) */}
        <section
          id="visao-geral"
          className="bg-white rounded-3xl border-2 border-brand-dark/15 shadow-geometric p-6 md:p-10"
        >
          <div className="max-w-4xl space-y-6">
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-brand-dark">
              Calendário de <span className="text-brand-orange">Campanhas e Ações de Saúde</span>
            </h1>

            <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-3xl font-medium">
              Mais responsabilidade e cuidado com a saúde de seus colaboradores.
            </p>



            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => openProposalModal("Proposta de Palestras")}
                className="flex items-center justify-center gap-2 rounded-xl bg-brand-blue hover:bg-brand-dark px-6 py-4 font-bold text-white shadow-geometric-sm transition-all hover:translate-x-0.5 cursor-pointer text-sm"
                id="hero-proposal-btn"
              >
                Solicitar Proposta de Palestras
                <ArrowRight className="h-4 w-4 text-brand-orange" />
              </button>
              <button
                onClick={() => scrollToSection("calendario")}
                className="flex items-center justify-center gap-1.5 rounded-xl border-2 border-brand-dark/15 hover:border-brand-dark/30 bg-slate-50 px-6 py-4 font-bold text-brand-dark transition-all cursor-pointer text-sm"
                id="hero-see-more-btn"
              >
                Conhecer o Calendário
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 3: SST ANNUAL CALENDAR (CALENDÁRIO SST) */}
        <section
          id="calendario"
          className="bg-white rounded-3xl border-2 border-brand-dark/15 shadow-geometric p-6 md:p-10 space-y-8"
        >
          <div className="border-b border-brand-dark/10 pb-5 max-w-2xl">
            <span className="text-[10px] font-bold text-brand-orange uppercase tracking-widest block">Planejamento Estruturado</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark mt-1">Cronograma de Campanhas Anuais</h2>
            <p className="text-xs md:text-sm text-gray-500 mt-1.5 leading-relaxed">
              Selecione a campanha para conhecer mais sobre os temas, acessar os materiais de divulgação e conferir as ações que podem ser realizadas para seus colaboradores.
            </p>
          </div>

          {/* Calendar visual grid - Clean & Pastel Design */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3" id="calendar-timeline-grid">
            {CALENDAR_CAMPAIGNS.map((cal) => {
              const getDownloadColor = (month: string) => {
                switch (month.toLowerCase()) {
                  case "janeiro":
                    return "bg-slate-800 hover:bg-slate-900 text-white";
                  case "julho":
                    return "bg-purple-700 hover:bg-purple-800 text-white";
                  case "setembro":
                    return "bg-amber-400 hover:bg-amber-500 text-slate-950 font-black shadow-amber-300/40";
                  case "outubro":
                    return "bg-pink-600 hover:bg-pink-700 text-white";
                  case "novembro":
                    return "bg-blue-600 hover:bg-blue-700 text-white";
                  case "dezembro":
                    return "bg-red-600 hover:bg-red-700 text-white";
                  case "abril":
                    return "bg-emerald-600 hover:bg-emerald-700 text-white";
                  default:
                    return "bg-brand-blue hover:bg-brand-dark text-white";
                }
              };

              const ribbon = getCampaignRibbon(cal.month);

              return (
                <div
                  key={cal.month}
                  className="rounded-2xl p-4 border-2 border-brand-dark/15 hover:border-brand-dark/30 hover:shadow-geometric-sm transition-all flex flex-col justify-between min-h-[175px]"
                  style={{ backgroundColor: `${cal.color}25` }}
                  id={`calendar-card-${cal.month.toLowerCase()}`}
                >
                  <div>
                    <div className="flex justify-between items-center">
                      <div className="inline-flex items-center gap-1.5 bg-white/80 px-2.5 py-0.5 rounded-full border border-brand-dark/10 shadow-xs">
                        <span className="text-[10px] font-extrabold text-brand-dark uppercase tracking-wide">
                          {cal.month}
                        </span>
                        <AwarenessRibbon
                          color={ribbon.color}
                          strokeColor={ribbon.strokeColor}
                          className="w-3.5 h-4.5"
                        />
                      </div>
                    </div>

                    <h4 className="text-xs font-bold text-brand-blue mt-2 leading-tight">
                      {cal.campaign}
                    </h4>

                    <p className="text-[10px] text-gray-600 mt-1.5 leading-relaxed">
                      {cal.description}
                    </p>

                    {cal.freeMaterialUrl && (
                      <div className="mt-3">
                        {cal.month === "Outubro" || cal.freeMaterialUrl.includes("outubro-rosa") ? (
                          <button
                            type="button"
                            onClick={navigateToOutubroRosa}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[10px] shadow-sm transition-all cursor-pointer font-bold ${getDownloadColor(cal.month)}`}
                            id="calendar-access-outubro-rosa-btn"
                          >
                            <Download className="h-3 w-3" />
                            <span>{cal.freeMaterialLabel || "Acessar Material"}</span>
                            <ArrowRight className="h-2.5 w-2.5 opacity-80" />
                          </button>
                        ) : cal.month === "Setembro" || cal.freeMaterialUrl.includes("setembro-amarelo") ? (
                          <button
                            type="button"
                            onClick={navigateToSetembroAmarelo}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[10px] shadow-sm transition-all cursor-pointer font-bold ${getDownloadColor(cal.month)}`}
                            id="calendar-access-setembro-amarelo-btn"
                          >
                            <Download className="h-3 w-3" />
                            <span>{cal.freeMaterialLabel || "Acessar Material"}</span>
                            <ArrowRight className="h-2.5 w-2.5 opacity-80" />
                          </button>
                        ) : cal.month === "Novembro" || cal.freeMaterialUrl.includes("novembro-azul") ? (
                          <button
                            type="button"
                            onClick={navigateToNovembroAzul}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[10px] shadow-sm transition-all cursor-pointer font-bold ${getDownloadColor(cal.month)}`}
                            id="calendar-access-novembro-azul-btn"
                          >
                            <Download className="h-3 w-3" />
                            <span>{cal.freeMaterialLabel || "Acessar Artigo"}</span>
                            <ArrowRight className="h-2.5 w-2.5 opacity-80" />
                          </button>
                        ) : cal.month === "Dezembro" || cal.freeMaterialUrl.includes("dezembro-vermelho") ? (
                          <button
                            type="button"
                            onClick={navigateToDezembroVermelho}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[10px] shadow-sm transition-all cursor-pointer font-bold ${getDownloadColor(cal.month)}`}
                            id="calendar-access-dezembro-vermelho-btn"
                          >
                            <Download className="h-3 w-3" />
                            <span>{cal.freeMaterialLabel || "Acessar Guia RH"}</span>
                            <ArrowRight className="h-2.5 w-2.5 opacity-80" />
                          </button>
                        ) : (
                          <a
                            href={cal.freeMaterialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[10px] shadow-sm transition-all cursor-pointer font-bold ${getDownloadColor(cal.month)}`}
                          >
                            <Download className="h-3 w-3" />
                            <span>{cal.freeMaterialLabel || "Acessar Material"}</span>
                            <ExternalLink className="h-2.5 w-2.5 opacity-80" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 4: PALESTRAS E AÇÕES RECOMENDADAS */}
        <section
          id="palestras-e-acoes"
          className="bg-white rounded-3xl border-2 border-brand-dark/15 shadow-geometric p-6 md:p-10 space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-brand-dark/10 pb-5">
            <div className="space-y-1.5 max-w-3xl">
              <span className="text-[10px] font-bold text-brand-orange uppercase tracking-widest block">
                Catálogo de Conscientização
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark">
                Palestras e Temas Recomendados
              </h2>
              <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
                Escolha o tema da palestra para sua empresa. Ao solicitar a cotação, você poderá <strong>incluir opcionalmente Ações de Saúde In Loco</strong> (cupons de desconto, exames em folha, bioimpedância, aferição de pressão + glicemia, ambulatório móvel, sorteio de exames e massagens relaxantes) no dia do evento.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => openProposalModal("Palestras e Ações de Saúde")}
                className="bg-brand-orange hover:bg-brand-orange-hover text-white px-5 py-2.5 rounded-xl text-xs font-extrabold shadow-sm transition-all cursor-pointer flex items-center gap-1.5 uppercase tracking-wider"
              >
                <span>Solicitar Proposta Geral</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Seletor de visualização: Por Campanha x Por Categoria */}
          <div className="bg-slate-100 p-1.5 rounded-2xl max-w-md mx-auto w-full flex gap-1">
            <button
              type="button"
              onClick={() => setLectureSourceMode("calendario")}
              className={`flex-1 py-2.5 px-4 rounded-xl transition-all cursor-pointer text-xs font-extrabold text-center ${
                lectureSourceMode === "calendario"
                  ? "bg-white text-brand-dark shadow-xs"
                  : "text-gray-600 hover:text-brand-dark"
              }`}
            >
              Por Campanha
            </button>
            <button
              type="button"
              onClick={() => setLectureSourceMode("catalogo")}
              className={`flex-1 py-2.5 px-4 rounded-xl transition-all cursor-pointer text-xs font-extrabold text-center ${
                lectureSourceMode === "catalogo"
                  ? "bg-white text-brand-dark shadow-xs"
                  : "text-gray-600 hover:text-brand-dark"
              }`}
            >
              Por Categoria
            </button>
          </div>

          {/* LISTA DE PALESTRAS - MODO 1: POR CAMPANHAS DO CALENDÁRIO */}
          {lectureSourceMode === "calendario" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {CALENDAR_CAMPAIGNS.map((camp) => {
                const ribbon = getCampaignRibbon(camp.month);
                return (
                  <div
                    key={camp.month}
                    className="p-5 rounded-2xl border border-gray-200 bg-white space-y-3.5 shadow-2xs hover:border-brand-blue/40 transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <AwarenessRibbon
                            color={ribbon.color}
                            strokeColor={ribbon.strokeColor}
                            className="w-4 h-5"
                          />
                          <div>
                            <span className="text-[10px] font-black text-brand-orange uppercase tracking-wider block">
                              {camp.month}
                            </span>
                            <h4 className="text-xs font-black text-brand-dark uppercase">
                              {camp.campaign}
                            </h4>
                          </div>
                        </div>
                        <span className="text-[9px] font-bold text-gray-400 bg-slate-50 px-2 py-0.5 rounded-md border border-gray-100">
                          {camp.recommendedLectures?.length || 0} temas
                        </span>
                      </div>

                      <p className="text-[11px] text-gray-500 line-clamp-2">
                        {camp.description}
                      </p>

                      <div className="pt-2 border-t border-gray-100 space-y-1.5">
                        <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-wider block">
                          Temas Sugeridos:
                        </span>
                        <div className="space-y-1">
                          {camp.recommendedLectures?.map((lec) => (
                            <div
                              key={lec}
                              className="px-2.5 py-1.5 rounded-xl bg-slate-50 border border-gray-100 flex items-center gap-2"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                              <span className="text-[11px] font-medium text-slate-700">
                                {lec}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Ação Prática / Combo In Loco Sugerido */}
                      {camp.recommendedActionCombo && (
                        <div className="pt-2 border-t border-gray-100 space-y-1">
                          <span className="text-[9px] font-black text-emerald-700 uppercase tracking-wider flex items-center gap-1">
                            <Sparkles className="h-3 w-3 text-emerald-600" />
                            Ação Prática / Exame Sugerido:
                          </span>
                          <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 space-y-1">
                            <div className="text-[11px] font-bold text-emerald-950 flex items-center gap-1.5">
                              <Activity className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                              <span>{camp.recommendedActionCombo}</span>
                            </div>
                            {camp.recommendedActionDescription && (
                              <p className="text-[10px] text-emerald-800/90 leading-tight">
                                {camp.recommendedActionDescription}
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => openProposalModal(`Campanha & Ação: ${camp.campaign} (${camp.month})`)}
                        className="w-full py-2.5 bg-slate-100 hover:bg-brand-blue hover:text-white text-brand-dark rounded-xl text-[11px] font-extrabold transition-all cursor-pointer text-center flex items-center justify-center gap-1.5 shadow-2xs"
                      >
                        <span>Solicitar Cotação para {camp.month}</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* LISTA DE PALESTRAS - MODO 2: POR CATEGORIA GERAL */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {YEAR_ROUND_LECTURES.map((cat) => (
                <div
                  key={cat.id}
                  className="p-5 rounded-2xl border border-gray-200 bg-white space-y-3.5 shadow-2xs hover:border-brand-blue/40 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black px-2.5 py-1 bg-brand-blue/10 text-brand-blue rounded-lg uppercase tracking-wider">
                        {cat.category}
                      </span>
                      <span className="text-[9px] font-bold text-gray-400 bg-slate-50 px-2 py-0.5 rounded-md border border-gray-100">
                        {cat.items.length} temas
                      </span>
                    </div>

                    <div className="pt-2 border-t border-gray-100 space-y-1.5">
                      <div className="space-y-1 max-h-[260px] overflow-y-auto pr-1">
                        {cat.items.map((lecture) => (
                          <div
                            key={lecture}
                            className="px-2.5 py-1.5 rounded-xl bg-slate-50 border border-gray-100 flex items-center gap-2"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" />
                            <span className="text-[11px] font-medium text-slate-700">
                              {lecture}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => openProposalModal(`Palestra - Categoria: ${cat.category}`)}
                      className="w-full py-2.5 bg-slate-100 hover:bg-brand-blue hover:text-white text-brand-dark rounded-xl text-[11px] font-extrabold transition-all cursor-pointer text-center flex items-center justify-center gap-1.5 shadow-2xs"
                    >
                      <span>Solicitar Cotação - {cat.category}</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Banner Informativo sobre os Serviços In Loco */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950 via-slate-900 to-brand-dark text-white flex flex-col sm:flex-row items-center justify-between gap-4 border border-emerald-500/30 shadow-md">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                <Activity className="h-5 w-5" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[9px] font-extrabold uppercase tracking-wider text-emerald-400 block">
                  Ações de Saúde In Loco Opcionais
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-white">
                  Quer incluir Aferição de Pressão, Glicemia ou Bioimpedância no dia do evento?
                </h4>
                <p className="text-[11px] text-slate-300">
                  Ao solicitar a cotação de qualquer campanha ou categoria, a primeira etapa permite selecionar as ações de saúde desejadas antes de enviar os dados.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openProposalModal("Palestra + Ações de Saúde In Loco")}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap shadow-md"
            >
              Montar Proposta
            </button>
          </div>

          {/* Banner de Destaque / Conexão com os Serviços Adicionais */}
          <div className="bg-gradient-to-r from-brand-dark via-slate-900 to-brand-blue text-white rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-[9px] font-black uppercase tracking-wider text-brand-orange block">
                Exames & Facilidades Extras
              </span>
              <h4 className="text-xs sm:text-sm font-extrabold">
                Quer adicionar Ambulatório Móvel, Cupons de Desconto, Sorteio de Exames ou Massagem?
              </h4>
              <p className="text-[11px] text-slate-300">
                Confira a seção abaixo para incluir serviços corporativos adicionais na proposta da sua empresa.
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollToSection("servicos-adicionais")}
              className="bg-brand-orange hover:bg-brand-orange-hover text-white px-5 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap shadow-md"
            >
              Ver Serviços Adicionais
            </button>
          </div>
        </section>

        {/* SECTION 5: SERVIÇOS ADICIONAIS (ADDITIONAL SERVICES) */}
        <section
          id="servicos-adicionais"
          className="bg-white rounded-3xl border-2 border-brand-dark/15 shadow-geometric p-6 md:p-10 space-y-8"
        >
          <div className="border-b border-brand-dark/10 pb-5 max-w-2xl">
            <span className="text-[10px] font-bold text-brand-orange uppercase tracking-widest block">Serviços Customizados</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark mt-1">Serviços Adicionais</h2>
            <p className="text-xs md:text-sm text-gray-500 mt-1.5">
              Agregue facilidades, exames in loco e benefícios exclusivos aos colaboradores integrados ao dia da ação presencial de saúde corporativa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" id="additional-services-grid">
            {ADDITIONAL_SERVICES.map((srv) => {
              const isSelected = selectedServices.includes(srv.title);
              return (
                <div
                  key={srv.id}
                  onClick={() => {
                    setSelectedServices((prev) =>
                      prev.includes(srv.title)
                        ? prev.filter((item) => item !== srv.title)
                        : [...prev, srv.title]
                    );
                  }}
                  className={`rounded-2xl p-5 border-2 shadow-sm transition-all cursor-pointer flex flex-col justify-between min-h-[170px] hover:shadow-geometric-sm select-none ${
                    isSelected
                      ? "border-brand-blue bg-white shadow-geometric"
                      : "border-brand-dark/15 hover:border-brand-orange/30 bg-slate-50"
                  }`}
                  id={`srv-card-${srv.id}`}
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="px-2.5 py-0.5 bg-brand-blue/10 text-brand-blue rounded text-[8px] font-extrabold uppercase tracking-wider">
                        {srv.badge}
                      </span>
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        isSelected ? "bg-brand-blue border-brand-blue text-white animate-fade-in" : "border-brand-dark/35"
                      }`}>
                        {isSelected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                      </div>
                    </div>
                    <h4 className="text-xs font-extrabold text-brand-dark pt-1 leading-tight">
                      {srv.title}
                    </h4>
                    <p className="text-[10px] text-gray-500 leading-normal">
                      {srv.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-brand-dark/5 flex justify-between items-center text-[9px] font-extrabold text-brand-blue">
                    <span>{isSelected ? "Selecionado" : "Adicionar à Proposta"}</span>
                    <Plus className={`h-3.5 w-3.5 transition-transform ${isSelected ? "rotate-45 text-brand-blue" : ""}`} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Combined Proposal Summary Box */}
          <div className="bg-slate-50 border-2 border-dashed border-brand-dark/15 rounded-2xl p-6 flex flex-col justify-between items-center gap-6">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-6 w-full">
              <div className="space-y-1 text-center lg:text-left">
                <h4 className="text-sm font-extrabold text-brand-dark">Proposta Sob Medida • Serviços Reque Saúde 360°</h4>
                <p className="text-[11px] text-gray-500">
                  Selecione os serviços adicionais desejados para gerar uma cotação personalizada para a sua empresa.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                {selectedServices.length > 0 ? (
                  <>
                    <button
                      onClick={() => setSelectedServices([])}
                      className="px-4 py-3 rounded-xl border border-gray-300 text-xs font-bold text-gray-500 hover:bg-slate-100 cursor-pointer text-center"
                    >
                      Limpar Seleção
                    </button>
                    <button
                      onClick={() => {
                        openProposalModal(`Serviços Adicionais Selecionados: ${selectedServices.join(", ")}`);
                      }}
                      className="flex-grow bg-brand-orange hover:bg-brand-orange-hover text-white px-6 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 whitespace-nowrap"
                    >
                      Solicitar Orçamento ({selectedServices.length})
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => openProposalModal("Serviços Adicionais Gerais")}
                    className="w-full bg-brand-blue hover:bg-brand-dark text-white px-6 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider shadow-sm cursor-pointer text-center whitespace-nowrap"
                  >
                    Falar com um Consultor de SST
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Bloco Discreto: Treinamentos de NRs & Plataforma EAD Formaseg Edu */}
          <div className="p-5 md:p-6 rounded-2xl bg-gradient-to-r from-brand-dark via-slate-900 to-brand-blue text-white flex flex-col md:flex-row items-center justify-between gap-5 shadow-md">
            <div className="flex items-center gap-4 text-center md:text-left">
              <div className="w-12 h-12 rounded-2xl bg-white/10 text-brand-orange flex items-center justify-center shrink-0 border border-white/10">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <span className="text-[9px] font-black uppercase tracking-wider text-brand-orange bg-brand-orange/20 px-2 py-0.5 rounded">
                    Plataforma Homologada
                  </span>
                  <span className="text-[11px] text-slate-300">Formaseg Edu • Reque SST</span>
                </div>
                <h4 className="text-sm md:text-base font-extrabold text-white">
                  Treinamentos Normativos (NRs) • Presencial &amp; EAD
                </h4>
                <p className="text-[11px] text-slate-300 max-w-xl">
                  Serviço técnico corporativo fora do cronograma de saúde: capacitações e reciclagens em NR-01, NR-05 (CIPA/Assédio), NR-06, NR-10, NR-11, NR-12, NR-18, NR-20, NR-33, NR-35 e Primeiros Socorros com certificados válidos e envio ao eSocial.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2.5 shrink-0 w-full md:w-auto">
              <a
                href="https://requesst.formasegedu.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-brand-dark text-xs font-bold transition-all shadow-md"
              >
                <span>Acessar Plataforma EAD</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={() => openProposalModal("Treinamentos de NRs Corporativos (In-Company / EAD)")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-bold transition-all shadow-md cursor-pointer"
              >
                <span>Orçamento de NRs</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* ÁLBUM DE FOTOS DAS AÇÕES */}
        <ActionsPhotoAlbum
          onRequestAction={(topic) => openProposalModal(topic)}
        />

        {/* SECTION 5: THE FAQ (DÚVIDAS) */}
        <section
          id="duvidas"
          className="bg-white rounded-3xl border-2 border-brand-dark/15 shadow-geometric p-6 md:p-10 space-y-8"
        >
          <div className="border-b border-brand-dark/10 pb-5 max-w-2xl">
            <span className="text-[10px] font-bold text-brand-orange uppercase tracking-widest block">Perguntas Frequentes</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark mt-1">Dúvidas Frequentes sobre o Saúde 360°</h2>
            <p className="text-xs md:text-sm text-gray-500 mt-1.5">
              Esclareça os principais pontos sobre contratação, logística operacional de exames presenciais e respaldo documental para conformidade do eSocial.
            </p>
          </div>

          <div className="space-y-2 max-w-4xl" id="faq-accordion-group">
            {FAQS.map((faq, idx) => {
              const isOpen = activeFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-slate-50 border border-brand-dark/10 rounded-xl overflow-hidden transition-colors"
                  id={`faq-item-${idx}`}
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left p-4 flex justify-between items-center gap-4 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <span className="text-xs font-bold text-brand-dark leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown className={`h-4 w-4 text-brand-orange shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-4 pb-4 text-[11px] text-gray-500 leading-relaxed border-t border-brand-dark/5 pt-2 bg-white">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-brand-dark text-white border-t-4 border-brand-orange py-10 px-6 mt-12 z-10 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center font-black text-brand-dark text-base italic shadow-md">
                R
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-white font-black text-sm tracking-tight">REQUE SST</span>
                <span className="text-brand-orange text-[8px] font-bold uppercase tracking-[0.2em]">Saúde &amp; Segurança</span>
              </div>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed max-w-lg">
              Empresa consolidada especializada em assessoria técnica de SST, exames in-company, eSocial, treinamentos obrigatórios e implantação de programas de saúde corporativos.
            </p>
          </div>

          <div className="md:col-span-5 space-y-2">
            <h4 className="text-[10px] font-bold text-brand-orange uppercase tracking-widest">Contatos Oficiais</h4>
            <div className="space-y-2 text-[11px] text-slate-300">
              <a
                href="tel:4230264999"
                className="flex items-center gap-2 hover:text-brand-orange transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-brand-orange shrink-0" />
                <span className="font-bold">42 3026-4999</span>
              </a>
              <a
                href="mailto:gabriela@reque.com.br"
                className="flex items-center gap-2 hover:text-brand-orange transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-brand-orange shrink-0" />
                <span>gabriela@reque.com.br</span>
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-slate-800 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Reque SST – Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-brand-orange transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-brand-orange transition-colors">Políticas de Privacidade</a>
          </div>
        </div>
      </footer>

      {/* LEAD CAPTURE MODAL */}
      <LeadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultInterest={selectedInterestForModal}
      />

    </div>
  );
}
