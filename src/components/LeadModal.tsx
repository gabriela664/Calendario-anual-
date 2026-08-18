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
  Sparkles,
  ShieldCheck,
  BookOpen
} from "lucide-react";
import { LeadFormData } from "../types";
import { HEALTH_ACTIONS } from "../data";

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultInterest?: string;
}

export default function LeadModal({ isOpen, onClose, defaultInterest = "" }: LeadModalProps) {
  // Step: 1 = Optional Health Actions, 2 = Contact Form, 3 = Success
  const [currentStep, setCurrentStep] = React.useState<1 | 2>(1);
  const [selectedComplementaryActions, setSelectedComplementaryActions] = React.useState<string[]>([]);

  const [formData, setFormData] = React.useState<LeadFormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
    employeeCount: "",
    serviceInterest: defaultInterest,
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [errors, setErrors] = React.useState<Partial<Record<keyof LeadFormData, string>>>({});

  // Reset modal step and sync interest when opened
  React.useEffect(() => {
    if (isOpen) {
      setCurrentStep(1);
      setIsSubmitted(false);
      setErrors({});
      if (defaultInterest) {
        setFormData((prev) => ({ ...prev, serviceInterest: defaultInterest }));
      }
    }
  }, [isOpen, defaultInterest]);

  const toggleAction = (title: string) => {
    setSelectedComplementaryActions((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const validate = (): boolean => {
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
      newErrors.employeeCount = "Informe a quantidade de colaboradores.";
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
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API lead submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const getFullInterestSummary = () => {
    const base = formData.serviceInterest || "Palestra Corporativa";
    if (selectedComplementaryActions.length > 0) {
      return `${base} + Ações In Loco: ${selectedComplementaryActions.join(", ")}`;
    }
    return base;
  };

  const handleWhatsAppDirect = () => {
    const summary = getFullInterestSummary();
    const text = `Olá! Gostaria de receber uma proposta sobre: ${summary} para a empresa ${formData.company || ""}. Meu nome é ${formData.name || ""}.`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/554230264999?text=${encodedText}`, "_blank");
  };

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
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl bg-white border-2 border-brand-dark shadow-2xl my-auto"
            id="lead-modal-box"
          >
            {/* Top decorative bar */}
            <div className="h-2 bg-gradient-to-r from-brand-blue via-brand-orange to-emerald-500" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors z-20 cursor-pointer"
              id="modal-close-btn"
              aria-label="Fechar"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="p-6 sm:p-8 md:p-9 max-h-[90vh] overflow-y-auto">
              {!isSubmitted ? (
                <>
                  {/* ETAPA 1: AÇÕES DE SAÚDE IN LOCO (SERVIÇOS OPCIONAIS) */}
                  {currentStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="space-y-5"
                    >
                      {/* Header da Etapa 1 */}
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-black text-emerald-800 uppercase tracking-wider">
                            <Activity className="h-3 w-3" />
                            Etapa 1 de 2 • Serviços Adicionais
                          </span>
                          <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800 uppercase tracking-wider">
                            Opcional (Não obrigatório)
                          </span>
                        </div>

                        <h3 className="mt-2.5 text-xl sm:text-2xl font-black text-brand-dark leading-tight" id="modal-title">
                          Deseja incluir Ações e Serviços Adicionais?
                        </h3>

                        {/* Palestra Selecionada em Destaque */}
                        <div className="mt-3 p-3 rounded-xl bg-blue-50/80 border border-brand-blue/20 flex items-center gap-2.5 text-xs text-brand-dark">
                          <div className="p-1 bg-brand-blue text-white rounded-md shrink-0">
                            <BookOpen className="h-3.5 w-3.5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[9px] font-bold text-brand-blue uppercase tracking-wider block">
                                Palestra Selecionada:
                              </span>
                              <span className="text-[9px] text-gray-500 font-medium">
                                (Tema definido na confirmação da proposta)
                              </span>
                            </div>
                            <strong className="text-xs text-brand-dark truncate block">
                              {formData.serviceInterest || "Palestra Corporativa Geral"}
                            </strong>
                          </div>
                        </div>

                        <p className="mt-2.5 text-xs text-gray-500 leading-relaxed">
                          Selecione abaixo as ações de saúde in loco, ambulatório móvel, massagem, cupons ou exames com desconto em folha que gostaria de incluir para sua empresa, ou avance direto sem serviços adicionais.
                        </p>
                      </div>

                      {/* Grid de Cards Selecionáveis das Ações de Saúde In Loco */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[300px] overflow-y-auto pr-1">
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
                                <h4 className="text-xs font-bold text-brand-dark leading-tight flex items-center gap-1.5">
                                  <span className={`w-2 h-2 rounded-full shrink-0 ${isChecked ? "bg-emerald-500" : "bg-gray-300"}`} />
                                  {action.title}
                                </h4>
                                <div className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-all ${
                                  isChecked ? "bg-emerald-600 border-emerald-600 text-white" : "border-gray-300 bg-white"
                                }`}>
                                  {isChecked && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                                </div>
                              </div>
                              <p className="text-[10px] text-gray-500 leading-tight">
                                {action.description}
                              </p>
                            </div>
                          );
                        })}
                      </div>

                      {/* Barra de Ações do Rodapé da Etapa 1 */}
                      <div className="pt-2 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedComplementaryActions([]);
                            setCurrentStep(2);
                          }}
                          className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 text-xs font-bold transition-all cursor-pointer text-center"
                        >
                          Avançar sem Ações Adicionais
                        </button>

                        <button
                          type="button"
                          onClick={() => setCurrentStep(2)}
                          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-black shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase tracking-wider"
                        >
                          <span>
                            {selectedComplementaryActions.length > 0
                              ? `Avançar com ${selectedComplementaryActions.length} Ação(ões)`
                              : `Avançar para Dados de Contato`}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* ETAPA 2: FORMULÁRIO DE DADOS DE CONTATO */}
                  {currentStep === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="space-y-4"
                    >
                      {/* Header da Etapa 2 */}
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="inline-block rounded-full bg-brand-blue/10 px-2.5 py-0.5 text-[10px] font-black text-brand-blue uppercase tracking-wider">
                            Etapa 2 de 2 • Dados da Empresa
                          </span>
                          <button
                            type="button"
                            onClick={() => setCurrentStep(1)}
                            className="text-[10px] font-bold text-brand-blue hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <ArrowLeft className="h-3 w-3" />
                            <span>Alterar Ações In Loco</span>
                          </button>
                        </div>

                        <h3 className="mt-2 text-xl sm:text-2xl font-black text-brand-dark">
                          Solicite sua Proposta Comercial
                        </h3>

                        {/* Resumo do que foi selecionado */}
                        <div className="mt-2.5 p-3 rounded-xl bg-slate-100 border border-gray-200 text-xs space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                              Escopo da Cotação:
                            </span>
                            <span className="text-[9px] font-extrabold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                              {selectedComplementaryActions.length > 0 ? "Combo Personalizado" : "Palestra Individual"}
                            </span>
                          </div>
                          <p className="font-bold text-brand-dark text-xs truncate">
                            • Palestra: {formData.serviceInterest || "Tema Geral"}
                          </p>
                          {selectedComplementaryActions.length > 0 ? (
                            <p className="text-[11px] text-emerald-800 font-semibold leading-tight">
                              • Ações In Loco: {selectedComplementaryActions.join(", ")}
                            </p>
                          ) : (
                            <p className="text-[10px] text-gray-500 italic">
                              • Ações In Loco: Nenhuma ação adicional selecionada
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
                              Seu Nome completo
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
                              E-mail Corporativo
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
                              Telefone / WhatsApp (com DDD)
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
                              Nome da Empresa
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
                          {/* Company Size */}
                          <div>
                            <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                              Nº de Colaboradores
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

                          {/* Subject / Service interest */}
                          <div>
                            <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                              Observações / Data Prevista
                            </label>
                            <input
                              type="text"
                              name="message"
                              value={formData.message}
                              onChange={handleChange}
                              placeholder="Ex: Previsão para o mês que vem ou na SIPAT"
                              className="w-full rounded-xl border bg-white px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all border-gray-200"
                              id="input-message"
                            />
                          </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-2">
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-orange hover:bg-brand-orange-hover px-5 py-3.5 font-bold text-white text-xs uppercase tracking-wider shadow-lg transition-all hover:shadow-xl active:scale-98 disabled:opacity-75 disabled:pointer-events-none cursor-pointer"
                            id="submit-proposal-btn"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                <span>Enviando dados da solicitação...</span>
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
                  
                  <div className="my-4 p-3 bg-slate-50 border border-gray-200 rounded-xl text-left max-w-md w-full text-xs space-y-1">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Resumo do Pedido:</span>
                    <p className="font-bold text-brand-dark">• {formData.serviceInterest || "Palestra"}</p>
                    {selectedComplementaryActions.length > 0 && (
                      <p className="text-emerald-700 font-semibold">• Ações: {selectedComplementaryActions.join(", ")}</p>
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
                      id="close-success-btn"
                    >
                      Fechar Janela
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
