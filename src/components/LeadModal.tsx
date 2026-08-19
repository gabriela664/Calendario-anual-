import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Check,
  ArrowRight,
  ArrowLeft,
  Loader2,
  MessageSquare,
  Activity,
  Plus,
  BookOpen,
  Sparkles,
  Search,
  CheckCircle2,
  Building,
  User,
  Phone,
  Mail,
  Users,
  Calendar,
  Filter,
  Layers
} from "lucide-react";
import { LeadFormData } from "../types";
import { CALENDAR_CAMPAIGNS, YEAR_ROUND_LECTURES, HEALTH_ACTIONS } from "../data";

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultInterest?: string;
}

export interface DynamicThemeItem {
  id: string;
  title: string;
  category: string;
  badge: string;
  campaignName?: string;
  campaignMonth?: string;
}

// Build list of all themes based on CALENDAR_CAMPAIGNS and YEAR_ROUND_LECTURES
const buildAllThemes = (): DynamicThemeItem[] => {
  const items: DynamicThemeItem[] = [];

  // Add campaign specific themes
  CALENDAR_CAMPAIGNS.forEach((camp) => {
    camp.recommendedLectures?.forEach((lec, idx) => {
      const slug = `${camp.month.toLowerCase()}-${idx}-${lec.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
      items.push({
        id: slug,
        title: lec,
        category: camp.campaign,
        badge: `${camp.month} • ${camp.campaign}`,
        campaignName: camp.campaign,
        campaignMonth: camp.month,
      });
    });
  });

  // Add category lectures (avoiding duplicate exact titles if already in same category)
  YEAR_ROUND_LECTURES.forEach((cat) => {
    cat.items.forEach((lec, idx) => {
      const exists = items.some((i) => i.title.toLowerCase() === lec.toLowerCase() && i.category === cat.category);
      if (!exists) {
        const slug = `cat-${cat.id}-${idx}-${lec.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
        items.push({
          id: slug,
          title: lec,
          category: cat.category,
          badge: cat.category,
        });
      }
    });
  });

  // Outro tema personalizado
  items.push({
    id: "outro",
    title: "Outro tema personalizado (Digitar tema)",
    category: "Personalizado",
    badge: "Personalizado",
  });

  return items;
};

const ALL_LECTURE_THEMES = buildAllThemes();

// Helper to detect campaign or category from defaultInterest string
function detectInitialContext(interest: string): {
  campaignName: string | null;
  categoryName: string | null;
  initialThemeId: string;
  initialCustomText: string;
} {
  if (!interest) {
    return { campaignName: null, categoryName: null, initialThemeId: ALL_LECTURE_THEMES[0]?.id || "outro", initialCustomText: "" };
  }

  const lower = interest.toLowerCase();

  // 1. Check if interest matches a calendar campaign (e.g. "Janeiro", "Janeiro Branco", "Setembro Amarelo", etc.)
  for (const camp of CALENDAR_CAMPAIGNS) {
    if (lower.includes(camp.campaign.toLowerCase()) || lower.includes(camp.month.toLowerCase())) {
      const firstThemeOfCampaign = ALL_LECTURE_THEMES.find(
        (t) => t.campaignName === camp.campaign || t.campaignMonth?.toLowerCase() === camp.month.toLowerCase()
      );
      return {
        campaignName: camp.campaign,
        categoryName: null,
        initialThemeId: firstThemeOfCampaign ? firstThemeOfCampaign.id : "outro",
        initialCustomText: "",
      };
    }
  }

  // 2. Check if interest matches a category (e.g. "Ergonomia", "Segurança do Trabalho", etc.)
  for (const cat of YEAR_ROUND_LECTURES) {
    if (lower.includes(cat.category.toLowerCase()) || lower.includes(cat.id.toLowerCase())) {
      const firstThemeOfCategory = ALL_LECTURE_THEMES.find((t) => t.category === cat.category);
      return {
        campaignName: null,
        categoryName: cat.category,
        initialThemeId: firstThemeOfCategory ? firstThemeOfCategory.id : "outro",
        initialCustomText: "",
      };
    }
  }

  // 3. Check if it directly matches a specific theme title
  const directMatch = ALL_LECTURE_THEMES.find(
    (t) => t.title.toLowerCase().includes(lower) || lower.includes(t.title.toLowerCase())
  );
  if (directMatch && directMatch.id !== "outro") {
    return {
      campaignName: directMatch.campaignName || null,
      categoryName: directMatch.category || null,
      initialThemeId: directMatch.id,
      initialCustomText: "",
    };
  }

  // 4. Default / Outro
  if (interest !== "Geral" && interest !== "Palestras e Ações de Saúde" && !interest.includes("Serviços Adicionais")) {
    return { campaignName: null, categoryName: null, initialThemeId: "outro", initialCustomText: interest };
  }

  return { campaignName: null, categoryName: null, initialThemeId: ALL_LECTURE_THEMES[0]?.id || "outro", initialCustomText: "" };
}

export default function LeadModal({ isOpen, onClose, defaultInterest = "" }: LeadModalProps) {
  // Step: 1 = Escolha o Tema, 2 = Escolha as Ações, 3 = Seus Dados
  const [currentStep, setCurrentStep] = React.useState<1 | 2 | 3>(1);
  
  // Selection states
  const [selectedThemeId, setSelectedThemeId] = React.useState<string>("");
  const [customThemeText, setCustomThemeText] = React.useState<string>("");
  const [themeSearch, setThemeSearch] = React.useState<string>("");
  const [activeCampaignFilter, setActiveCampaignFilter] = React.useState<string | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = React.useState<string | null>(null);
  const [showAllThemesView, setShowAllThemesView] = React.useState<boolean>(false);
  const [selectedComplementaryActions, setSelectedComplementaryActions] = React.useState<string[]>([]);

  const [formData, setFormData] = React.useState<LeadFormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
    employeeCount: "",
    actionDurationAndPeriods: "",
    serviceInterest: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [errors, setErrors] = React.useState<Partial<Record<keyof LeadFormData | "customTheme", string>>>({});

  // Reset modal step and sync interest when opened
  React.useEffect(() => {
    if (isOpen) {
      setCurrentStep(1);
      setIsSubmitted(false);
      setErrors({});
      setThemeSearch("");
      setShowAllThemesView(false);

      const detected = detectInitialContext(defaultInterest);
      setActiveCampaignFilter(detected.campaignName);
      setActiveCategoryFilter(detected.categoryName);
      setSelectedThemeId(detected.initialThemeId);
      setCustomThemeText(detected.initialCustomText);
    }
  }, [isOpen, defaultInterest]);

  // Compute final lecture topic title
  const getSelectedThemeTitle = () => {
    if (selectedThemeId === "outro") {
      return customThemeText.trim() ? `Tema Personalizado: ${customThemeText.trim()}` : "Tema Personalizado";
    }
    const found = ALL_LECTURE_THEMES.find((t) => t.id === selectedThemeId);
    return found ? found.title : "Palestra Corporativa";
  };

  // Get active campaign details if applicable
  const activeCampaignObj = CALENDAR_CAMPAIGNS.find((c) => c.campaign === activeCampaignFilter);

  const toggleAction = (title: string) => {
    setSelectedComplementaryActions((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const handleAdvanceFromStep1 = () => {
    if (selectedThemeId === "outro" && !customThemeText.trim()) {
      setErrors((prev) => ({ ...prev, customTheme: "Por favor, digite o tema da palestra desejada." }));
      return;
    }
    setErrors((prev) => ({ ...prev, customTheme: "" }));
    setCurrentStep(2);
  };

  const validateStep3 = (): boolean => {
    const newErrors: Partial<Record<keyof LeadFormData, string>> = {};

    if (!formData.name.trim()) newErrors.name = "O nome é obrigatório.";
    if (!formData.company.trim()) newErrors.company = "O nome da empresa é obrigatório.";
    
    if (!formData.email.trim()) {
      newErrors.email = "O e-mail é obrigatório.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Insira um e-mail válido.";
    } else if (
      formData.email.toLowerCase().endsWith("@gmail.com") ||
      formData.email.toLowerCase().endsWith("@hotmail.com") ||
      formData.email.toLowerCase().endsWith("@outlook.com") ||
      formData.email.toLowerCase().endsWith("@yahoo.com")
    ) {
      newErrors.email = "Recomendamos utilizar seu e-mail corporativo para agilizar o atendimento.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "O telefone/WhatsApp é obrigatório.";
    } else if (formData.phone.replace(/\D/g, "").length < 10) {
      newErrors.phone = "Insira um telefone válido com DDD.";
    }

    if (!formData.employeeCount || !formData.employeeCount.trim()) {
      newErrors.employeeCount = "Informe a quantidade de participantes.";
    }

    setErrors(newErrors);
    
    const hasFatalErrors = Object.keys(newErrors).some(
      (key) => key !== "email" || (newErrors.email && !newErrors.email.includes("Recomendamos"))
    );
    
    return !hasFatalErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof LeadFormData]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep3()) return;

    setIsSubmitting(true);
    // Update serviceInterest with full summary
    const chosenTheme = getSelectedThemeTitle();
    setFormData((prev) => ({ ...prev, serviceInterest: chosenTheme }));

    // Simulate API lead submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const getFullInterestSummary = () => {
    const theme = getSelectedThemeTitle();
    const campContext = activeCampaignObj ? `[Campanha: ${activeCampaignObj.campaign} (${activeCampaignObj.month})] ` : "";
    if (selectedComplementaryActions.length > 0) {
      return `${campContext}${theme} + Ações In Loco: ${selectedComplementaryActions.join(", ")}`;
    }
    return `${campContext}${theme}`;
  };

  const handleWhatsAppDirect = () => {
    const summary = getFullInterestSummary();
    const durationInfo = formData.actionDurationAndPeriods ? `\n• Duração & Períodos: ${formData.actionDurationAndPeriods}` : "";
    const text = `Olá! Gostaria de receber uma proposta sobre:\n• ${summary}\n• Empresa: ${formData.company || ""}\n• Participantes: ${formData.employeeCount || ""}${durationInfo}\n• Meu nome é ${formData.name || ""}.`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/554230264999?text=${encodedText}`, "_blank");
  };

  // Filter themes based on search and active campaign/category
  const filteredThemes = React.useMemo(() => {
    return ALL_LECTURE_THEMES.filter((t) => {
      // Always allow "outro" to appear
      if (t.id === "outro") return true;

      // If user typed in search box, filter across all themes
      if (themeSearch.trim()) {
        const query = themeSearch.toLowerCase();
        return (
          t.title.toLowerCase().includes(query) ||
          t.category.toLowerCase().includes(query) ||
          t.badge.toLowerCase().includes(query) ||
          (t.campaignMonth && t.campaignMonth.toLowerCase().includes(query))
        );
      }

      // If "Show all" is active, display everything
      if (showAllThemesView) return true;

      // If a specific campaign is active, show only its themes
      if (activeCampaignFilter) {
        return t.campaignName === activeCampaignFilter;
      }

      // If a specific category is active, show only its themes
      if (activeCategoryFilter) {
        return t.category === activeCategoryFilter;
      }

      // Default: show all
      return true;
    });
  }, [themeSearch, showAllThemesView, activeCampaignFilter, activeCategoryFilter]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-dark/80 backdrop-blur-sm"
            id="modal-backdrop"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl bg-white border-2 border-brand-dark shadow-2xl my-auto max-h-[92vh] flex flex-col"
            id="lead-modal-box"
          >
            {/* Top Accent Strip */}
            <div className="h-2 w-full bg-gradient-to-r from-brand-orange via-brand-blue to-emerald-500 shrink-0" />

            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3.5 bg-slate-50/80 shrink-0">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-orange text-white font-bold text-xs shadow-xs">
                  RS
                </div>
                <div>
                  <h3 className="text-xs font-black text-brand-dark uppercase tracking-wider">
                    Reque SST • Proposta Comercial
                  </h3>
                  <p className="text-[10px] text-gray-500">
                    Etapa {currentStep} de 3
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="rounded-full p-1.5 text-gray-400 hover:bg-gray-200 hover:text-gray-700 transition-all cursor-pointer"
                aria-label="Fechar"
                id="close-modal-btn"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body with Scroll */}
            <div className="overflow-y-auto p-5 sm:p-7 flex-1">
              {!isSubmitted ? (
                <>
                  {/* STEPPER PROGRESS BAR */}
                  <div className="mb-5">
                    <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
                      {/* Step 1 Tab */}
                      <button
                        type="button"
                        onClick={() => setCurrentStep(1)}
                        className={`py-2 px-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer text-[11px] ${
                          currentStep === 1
                            ? "bg-brand-blue text-white shadow-xs"
                            : currentStep > 1
                            ? "bg-blue-50 text-brand-blue hover:bg-blue-100"
                            : "text-gray-400"
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[9px]">1</span>
                        <span className="hidden sm:inline">Parte 1: Tema</span>
                        <span className="sm:hidden">1. Tema</span>
                      </button>

                      {/* Step 2 Tab */}
                      <button
                        type="button"
                        onClick={() => {
                          if (selectedThemeId === "outro" && !customThemeText.trim()) {
                            setErrors((prev) => ({ ...prev, customTheme: "Digite o tema antes de avançar." }));
                            return;
                          }
                          setCurrentStep(2);
                        }}
                        className={`py-2 px-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer text-[11px] ${
                          currentStep === 2
                            ? "bg-emerald-600 text-white shadow-xs"
                            : currentStep > 2
                            ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            : "text-gray-400"
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[9px]">2</span>
                        <span className="hidden sm:inline">Parte 2: Ações</span>
                        <span className="sm:hidden">2. Ações</span>
                      </button>

                      {/* Step 3 Tab */}
                      <button
                        type="button"
                        onClick={() => {
                          if (selectedThemeId === "outro" && !customThemeText.trim()) {
                            setCurrentStep(1);
                            setErrors((prev) => ({ ...prev, customTheme: "Digite o tema antes de avançar." }));
                            return;
                          }
                          setCurrentStep(3);
                        }}
                        className={`py-2 px-2 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer text-[11px] ${
                          currentStep === 3
                            ? "bg-brand-orange text-white shadow-xs"
                            : "text-gray-400"
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[9px]">3</span>
                        <span className="hidden sm:inline">Parte 3: Seus Dados</span>
                        <span className="sm:hidden">3. Dados</span>
                      </button>
                    </div>
                  </div>

                  {/* ========================================================================= */}
                  {/* PARTE 1: ESCOLHA O TEMA DA PALESTRA */}
                  {/* ========================================================================= */}
                  {currentStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="space-y-4"
                    >
                      <div>
                        <h3 className="text-xl sm:text-2xl font-black text-brand-dark leading-tight" id="modal-title-step1">
                          {activeCampaignObj
                            ? `Temas recomendados para ${activeCampaignObj.campaign}`
                            : "Qual tema de palestra você deseja?"}
                        </h3>

                        <p className="mt-1 text-xs text-gray-500 leading-relaxed">
                          {activeCampaignObj
                            ? `Selecione a palestra para a campanha de ${activeCampaignObj.month} (${activeCampaignObj.description}) ou marque outro tema personalizado:`
                            : "Selecione um dos temas abaixo ou marque a opção 'Outro tema personalizado' para digitar o assunto específico."}
                        </p>
                      </div>

                      {/* Seletor rápido de campanhas / Ver todos */}
                      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[10px] scrollbar-none">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveCampaignFilter(null);
                            setActiveCategoryFilter(null);
                            setShowAllThemesView(true);
                          }}
                          className={`px-2.5 py-1 rounded-lg font-bold shrink-0 transition-all cursor-pointer ${
                            !activeCampaignFilter && !activeCategoryFilter
                              ? "bg-brand-dark text-white shadow-2xs"
                              : "bg-slate-100 text-gray-600 hover:bg-slate-200"
                          }`}
                        >
                          Ver Todos os Temas ({ALL_LECTURE_THEMES.length - 1})
                        </button>

                        {CALENDAR_CAMPAIGNS.map((c) => {
                          const isActive = activeCampaignFilter === c.campaign;
                          return (
                            <button
                              key={c.campaign}
                              type="button"
                              onClick={() => {
                                setActiveCampaignFilter(c.campaign);
                                setActiveCategoryFilter(null);
                                setShowAllThemesView(false);
                                // Preselect first theme of this campaign
                                const first = ALL_LECTURE_THEMES.find((t) => t.campaignName === c.campaign);
                                if (first) setSelectedThemeId(first.id);
                              }}
                              className={`px-2.5 py-1 rounded-lg font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1 ${
                                isActive
                                  ? "bg-brand-blue text-white shadow-2xs"
                                  : "bg-slate-100 text-gray-600 hover:bg-slate-200"
                              }`}
                            >
                              <span>{c.month}: {c.campaign}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Search theme input */}
                      <div className="relative">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                        <input
                          type="text"
                          value={themeSearch}
                          onChange={(e) => setThemeSearch(e.target.value)}
                          placeholder="Buscar tema por palavra-chave (ex: Saúde Mental, Ergonomia, Acidentes...)"
                          className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-brand-blue bg-slate-50 focus:bg-white transition-all"
                        />
                      </div>

                      {/* Grid de Temas Selecionáveis */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[260px] overflow-y-auto pr-1">
                        {filteredThemes.map((theme) => {
                          const isSelected = selectedThemeId === theme.id;
                          return (
                            <div
                              key={theme.id}
                              onClick={() => {
                                setSelectedThemeId(theme.id);
                                if (errors.customTheme) {
                                  setErrors((prev) => ({ ...prev, customTheme: "" }));
                                }
                              }}
                              className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer select-none flex items-center justify-between gap-3 ${
                                isSelected
                                  ? "bg-blue-50/80 border-brand-blue shadow-xs ring-2 ring-brand-blue/20"
                                  : "bg-slate-50 border-gray-200/80 hover:border-brand-blue/40 hover:bg-white"
                              }`}
                            >
                              <h4 className={`text-xs font-bold leading-snug ${
                                isSelected ? "text-brand-dark" : "text-gray-800"
                              }`}>
                                {theme.title}
                              </h4>

                              <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                                isSelected ? "bg-brand-blue border-brand-blue text-white shadow-2xs" : "border-gray-300 bg-white"
                              }`}>
                                {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Campo de Texto Aberto caso "Outro tema personalizado" esteja selecionado */}
                      {selectedThemeId === "outro" && (
                        <motion.div
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-4 rounded-2xl bg-amber-50/70 border-2 border-amber-300 space-y-2"
                        >
                          <label className="block text-[11px] font-extrabold text-amber-900 uppercase tracking-wider">
                            Digite o tema da palestra desejada:
                          </label>
                          <input
                            type="text"
                            value={customThemeText}
                            onChange={(e) => {
                              setCustomThemeText(e.target.value);
                              if (errors.customTheme) {
                                setErrors((prev) => ({ ...prev, customTheme: "" }));
                              }
                            }}
                            placeholder="Ex: Ergonomia para operadores de máquinas, Riscos psicossociais e NR-01..."
                            className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-orange transition-all ${
                              errors.customTheme ? "border-red-500" : "border-amber-300"
                            }`}
                            autoFocus
                          />
                          {errors.customTheme && (
                            <p className="text-[10px] font-bold text-red-600">{errors.customTheme}</p>
                          )}
                          <p className="text-[10px] text-amber-800">
                            Nossa equipe técnica customiza o conteúdo e os materiais sob medida para o setor da sua empresa.
                          </p>
                        </motion.div>
                      )}

                      {/* Footer Buttons Step 1 */}
                      <div className="pt-2 border-t border-gray-100 flex justify-end">
                        <button
                          type="button"
                          onClick={handleAdvanceFromStep1}
                          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-black shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
                        >
                          <span>Avançar para Ações Desejadas (Parte 2)</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* ========================================================================= */}
                  {/* PARTE 2: ESCOLHA AS AÇÕES DESEJADAS (AÇÕES DE SAÚDE IN LOCO) */}
                  {/* ========================================================================= */}
                  {currentStep === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="space-y-5"
                    >
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-black text-emerald-800 uppercase tracking-wider">
                            <Activity className="h-3 w-3" />
                            Parte 2 de 3 • Escolha as Ações Desejadas
                          </span>
                          <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800 uppercase tracking-wider">
                            Opcional
                          </span>
                        </div>

                        <h3 className="mt-2 text-xl sm:text-2xl font-black text-brand-dark leading-tight" id="modal-title-step2">
                          Deseja incluir Ações de Saúde In Loco?
                        </h3>

                        {/* Tema Selecionado na Parte 1 */}
                        <div className="mt-2.5 p-3 rounded-xl bg-blue-50/80 border border-brand-blue/20 flex items-center justify-between gap-2.5 text-xs text-brand-dark">
                          <div className="flex items-center gap-2 min-w-0 flex-1">
                            <div className="p-1 bg-brand-blue text-white rounded-md shrink-0">
                              <BookOpen className="h-3.5 w-3.5" />
                            </div>
                            <div className="min-w-0">
                              <span className="text-[9px] font-bold text-brand-blue uppercase tracking-wider block">
                                Tema Selecionado (Parte 1):
                              </span>
                              <strong className="text-xs text-brand-dark truncate block">
                                {getSelectedThemeTitle()}
                              </strong>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setCurrentStep(1)}
                            className="text-[10px] font-bold text-brand-blue hover:underline shrink-0 cursor-pointer"
                          >
                            Alterar Tema
                          </button>
                        </div>

                        {/* Sugestão de ação recomendada para a campanha selecionada */}
                        {activeCampaignObj?.recommendedActionCombo && (
                          <div className="mt-2 p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-xs text-emerald-950 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <Sparkles className="h-4 w-4 text-emerald-600 shrink-0" />
                              <div>
                                <span className="text-[9px] font-extrabold text-emerald-700 uppercase tracking-wider block">
                                  Sugestão para {activeCampaignObj.campaign}:
                                </span>
                                <strong className="text-xs">{activeCampaignObj.recommendedActionCombo}</strong>
                                {activeCampaignObj.recommendedActionDescription && (
                                  <p className="text-[10px] text-emerald-800 mt-0.5">{activeCampaignObj.recommendedActionDescription}</p>
                                )}
                              </div>
                            </div>
                          </div>
                        )}

                        <p className="mt-2 text-xs text-gray-500 leading-relaxed">
                          Selecione abaixo as ações presenciais (massagem, aferições, ambulatório móvel ou cupons) para o dia do evento, ou avance direto sem serviços adicionais.
                        </p>
                      </div>

                      {/* Grid de Cards Selecionáveis das Ações de Saúde In Loco */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[260px] overflow-y-auto pr-1">
                        {HEALTH_ACTIONS.map((action) => {
                          const isChecked = selectedComplementaryActions.includes(action.title);
                          return (
                            <div
                              key={action.title}
                              onClick={() => toggleAction(action.title)}
                              className={`p-3 rounded-xl border-2 transition-all cursor-pointer select-none flex flex-col justify-between space-y-1.5 ${
                                isChecked
                                  ? "bg-white border-emerald-500 shadow-xs ring-2 ring-emerald-500/20"
                                  : "bg-slate-50 border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/30"
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <h4 className="text-xs font-bold text-brand-dark">
                                  {action.title}
                                </h4>
                                <div
                                  className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-all ${
                                    isChecked
                                      ? "bg-emerald-600 border-emerald-600 text-white"
                                      : "border-gray-300 bg-white"
                                  }`}
                                >
                                  {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                                </div>
                              </div>
                              <p className="text-[10px] text-gray-500 leading-relaxed">
                                {action.description}
                              </p>
                            </div>
                          );
                        })}
                      </div>

                      {/* Selected Count Indicator */}
                      <div className="flex items-center justify-between text-xs text-gray-500 pt-1">
                        <span>
                          {selectedComplementaryActions.length > 0
                            ? `✓ ${selectedComplementaryActions.length} ação(ões) in loco selecionada(s)`
                            : "Nenhuma ação presencial selecionada (apenas a palestra)"}
                        </span>
                        {selectedComplementaryActions.length > 0 && (
                          <button
                            type="button"
                            onClick={() => setSelectedComplementaryActions([])}
                            className="text-[10px] text-gray-400 hover:text-red-500 underline cursor-pointer"
                          >
                            Limpar Seleção
                          </button>
                        )}
                      </div>

                      {/* Footer Buttons Step 2 */}
                      <div className="pt-2 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-2.5">
                        <button
                          type="button"
                          onClick={() => setCurrentStep(1)}
                          className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                          <span>Voltar para Temas (Parte 1)</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setCurrentStep(3)}
                          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-black shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
                        >
                          <span>Avançar para Seus Dados (Parte 3)</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* ========================================================================= */}
                  {/* PARTE 3: SEUS DADOS & SOLICITAÇÃO OFICIAL */}
                  {/* ========================================================================= */}
                  {currentStep === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="space-y-4"
                    >
                      <div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 text-brand-orange px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider border border-brand-orange/20">
                          <User className="h-3 w-3 text-brand-orange" />
                          Parte 3 de 3 • Seus Dados
                        </span>

                        <h3 className="mt-2 text-xl sm:text-2xl font-black text-brand-dark" id="modal-title-step3">
                          Solicite sua Proposta Comercial
                        </h3>

                        {/* Resumo Completo das Escolhas */}
                        <div className="mt-2.5 p-3.5 rounded-2xl bg-slate-100 border border-gray-200 text-xs space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                              Resumo da Solicitação:
                            </span>
                            <span className="text-[9px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                              {selectedComplementaryActions.length > 0 ? "Combo Palestra + Ações" : "Palestra Individual"}
                            </span>
                          </div>
                          
                          <div className="flex items-start gap-1.5 text-xs text-brand-dark">
                            <BookOpen className="h-3.5 w-3.5 text-brand-blue shrink-0 mt-0.5" />
                            <div>
                              <span className="text-gray-500 text-[10px] block">Tema Selecionado:</span>
                              <strong className="text-brand-dark">{getSelectedThemeTitle()}</strong>
                            </div>
                          </div>

                          {selectedComplementaryActions.length > 0 ? (
                            <div className="flex items-start gap-1.5 text-[11px] text-emerald-800 pt-1 border-t border-gray-200/60">
                              <Activity className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                              <div>
                                <span className="text-gray-500 text-[10px] block">Ações In Loco:</span>
                                <span>{selectedComplementaryActions.join(", ")}</span>
                              </div>
                            </div>
                          ) : (
                            <p className="text-[10px] text-gray-500 italic pt-1 border-t border-gray-200/60">
                              • Nenhuma ação presencial adicional selecionada
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Formulário */}
                      <form onSubmit={handleSubmit} className="space-y-3" id="lead-capture-form">
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {/* Name */}
                          <div>
                            <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                              Seu Nome completo *
                            </label>
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="Ex: Carlos Silva"
                              className={`w-full rounded-xl border px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all ${
                                errors.name ? "border-red-500" : "border-gray-200"
                              }`}
                              id="input-name"
                            />
                            {errors.name && <p className="mt-0.5 text-[10px] text-red-500">{errors.name}</p>}
                          </div>

                          {/* Corporate Email */}
                          <div>
                            <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                              E-mail Corporativo *
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="Ex: carlos@suaempresa.com.br"
                              className={`w-full rounded-xl border px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all ${
                                errors.email ? "border-amber-400" : "border-gray-200"
                              }`}
                              id="input-email"
                            />
                            {errors.email && (
                              <p className={`mt-0.5 text-[10px] ${errors.email.includes("Recomendamos") ? "text-amber-600" : "text-red-500"}`}>
                                {errors.email}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {/* Phone */}
                          <div>
                            <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                              Telefone / WhatsApp (com DDD) *
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              placeholder="Ex: (42) 99999-9999"
                              className={`w-full rounded-xl border px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all ${
                                errors.phone ? "border-red-500" : "border-gray-200"
                              }`}
                              id="input-phone"
                            />
                            {errors.phone && <p className="mt-0.5 text-[10px] text-red-500">{errors.phone}</p>}
                          </div>

                          {/* Company Name */}
                          <div>
                            <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                              Nome da Empresa *
                            </label>
                            <input
                              type="text"
                              name="company"
                              value={formData.company}
                              onChange={handleChange}
                              placeholder="Ex: Indústrias Metalúrgicas Ltda"
                              className={`w-full rounded-xl border px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all ${
                                errors.company ? "border-red-500" : "border-gray-200"
                              }`}
                              id="input-company"
                            />
                            {errors.company && <p className="mt-0.5 text-[10px] text-red-500">{errors.company}</p>}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {/* Number of participants */}
                          <div>
                            <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                              Nº de Participantes *
                            </label>
                            <input
                              type="number"
                              min="1"
                              name="employeeCount"
                              value={formData.employeeCount}
                              onChange={handleChange}
                              placeholder="Ex: 50"
                              className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all ${
                                errors.employeeCount ? "border-red-500" : "border-gray-200"
                              }`}
                              id="input-employee-count"
                            />
                            {errors.employeeCount && <p className="mt-0.5 text-[10px] text-red-500">{errors.employeeCount}</p>}
                          </div>

                          {/* Action Duration and Periods */}
                          <div>
                            <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                              Duração da Ação e Períodos
                            </label>
                            <input
                              type="text"
                              name="actionDurationAndPeriods"
                              value={formData.actionDurationAndPeriods || ""}
                              onChange={handleChange}
                              placeholder="Ex: 2h de ação na manhã e tarde, ou 1h em 3 turnos"
                              className="w-full rounded-xl border bg-white px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all border-gray-200"
                              id="input-action-duration-periods"
                            />
                          </div>
                        </div>

                        {/* Observations / Date */}
                        <div>
                          <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                            Observações / Previsão de Data
                          </label>
                          <input
                            type="text"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Ex: Previsão para o próximo mês ou na SIPAT"
                            className="w-full rounded-xl border bg-white px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all border-gray-200"
                            id="input-message"
                          />
                        </div>

                        {/* Submit Buttons */}
                        <div className="pt-3 flex flex-col sm:flex-row items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setCurrentStep(2)}
                            className="w-full sm:w-auto px-4 py-3.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1"
                          >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            <span>Voltar</span>
                          </button>

                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex-1 w-full flex items-center justify-center gap-2 rounded-xl bg-brand-orange hover:bg-brand-orange-hover px-5 py-3.5 font-bold text-white text-xs uppercase tracking-wider shadow-lg transition-all hover:shadow-xl active:scale-98 disabled:opacity-75 disabled:pointer-events-none cursor-pointer"
                            id="submit-proposal-btn"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                <span>Enviando solicitação...</span>
                              </>
                            ) : (
                              <>
                                <span>Solicitar Orçamento Oficial</span>
                                <ArrowRight className="h-4 w-4" />
                              </>
                            )}
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}
                </>
              ) : (
                /* ESTADO DE SUCESSO */
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-6"
                  id="modal-success-state"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Check className="h-7 w-7 stroke-[3]" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-brand-dark">
                    Solicitação Recebida com Sucesso!
                  </h3>
                  <p className="mt-2.5 max-w-md text-xs text-gray-600 leading-relaxed">
                    Muito obrigado pelo contato, <strong>{formData.name}</strong>. Nossa equipe técnica e comercial da <strong>Reque SST</strong> já recebeu a sua solicitação.
                  </p>
                  
                  <div className="my-4 p-4 bg-slate-50 border border-gray-200 rounded-2xl text-left max-w-md w-full text-xs space-y-1.5">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Resumo do Pedido:</span>
                    <p className="font-bold text-brand-dark">• Tema: {getSelectedThemeTitle()}</p>
                    {selectedComplementaryActions.length > 0 && (
                      <p className="text-emerald-700 font-semibold">• Ações In Loco: {selectedComplementaryActions.join(", ")}</p>
                    )}
                    <p className="text-gray-600 text-[11px]">• Participantes: {formData.employeeCount}</p>
                    {formData.actionDurationAndPeriods && (
                      <p className="text-gray-600 text-[11px]">• Duração & Períodos: {formData.actionDurationAndPeriods}</p>
                    )}
                  </div>

                  <p className="text-[11px] text-gray-500">
                    Retornaremos para o e-mail da empresa <strong>{formData.company}</strong> com a proposta e disponibilidade em até 4 horas úteis.
                  </p>

                  <div className="mt-6 flex flex-col gap-2.5 w-full sm:flex-row sm:justify-center">
                    <button
                      onClick={handleWhatsAppDirect}
                      className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-3 text-xs font-bold text-white shadow-md transition-all cursor-pointer"
                      id="whatsapp-direct-btn"
                    >
                      <MessageSquare className="h-4 w-4" />
                      Falar no WhatsApp Comercial
                    </button>
                    <button
                      onClick={onClose}
                      className="flex items-center justify-center rounded-xl border border-gray-300 hover:bg-gray-50 px-5 py-3 text-xs font-semibold text-gray-700 transition-all cursor-pointer"
                    >
                      Fechar
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
