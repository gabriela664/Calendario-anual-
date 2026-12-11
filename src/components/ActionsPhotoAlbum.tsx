import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
  ArrowRight
} from "lucide-react";

export interface AlbumPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: "Palestras" | "Exames In Loco" | "Bem-Estar";
  context: string;
  description: string;
  proposalTopic: string;
  featured?: boolean;
  aspectClass: string;
  desktopGridClass: string;
  objectPosClass: string;
}

const ALBUM_PHOTOS: AlbumPhoto[] = [
  {
    id: "palestra-corporativa",
    src: "https://bitrix24public.com/reque.bitrix24.com.br/docs/pub/999d2d039ced1627439d40b36f6e56bf/showFile?token=51qyxzv2cn1h",
    alt: "Especialista ministrando palestra de prevenção e bem-estar no trabalho para colaboradores",
    title: "Palestras & Campanhas Temáticas",
    category: "Palestras",
    context: "Auditório In-Company · Conscientização",
    description:
      "Encontros presenciais e dinâmicos conduzidos por profissionais de saúde para engajar equipes nos temas do calendário anual e na SIPAT.",
    proposalTopic: "Palestras & Campanhas Mensais",
    featured: true,
    aspectClass: "aspect-[16/10]",
    desktopGridClass: "lg:col-span-6 lg:h-[380px] lg:aspect-auto",
    objectPosClass: "object-center"
  },
  {
    id: "bioimpedancia-corporal",
    src: "https://bitrix24public.com/reque.bitrix24.com.br/docs/pub/ae088d51270a53521fc1a3ae0ef9a856/showFile?token=r63tmo0527h7",
    alt: "Especialista analisando resultados de bioimpedância corporal junto ao colaborador",
    title: "Avaliação por Bioimpedância",
    category: "Exames In Loco",
    context: "Composição Corporal · Prevenção",
    description:
      "Exame prático de composição corporal avaliando massa magra, percentual de gordura, hidratação e indicadores metabólicos.",
    proposalTopic: "Bioimpedância Corporal",
    aspectClass: "aspect-[3/4]",
    desktopGridClass: "lg:col-span-3 lg:h-[380px] lg:aspect-auto",
    objectPosClass: "object-[50%_20%]"
  },
  {
    id: "triagem-pressao",
    src: "https://bitrix24public.com/reque.bitrix24.com.br/docs/pub/21e7439c93a6ee60b764211ceeaf6c94/showFile?token=lkiqd2ib5p3m",
    alt: "Profissional de saúde realizando aferição de pressão arterial em colaborador",
    title: "Aferição de Pressão & Glicemia",
    category: "Exames In Loco",
    context: "Triagem Rápida · Saúde Cardiovascular",
    description:
      "Estação de atendimento presencial no dia do evento para rastreamento de hipertensão e diabetes com orientação imediata ao colaborador.",
    proposalTopic: "Aferição de Pressão + Glicemia In Loco",
    aspectClass: "aspect-[4/5]",
    desktopGridClass: "lg:col-span-3 lg:h-[380px] lg:aspect-auto",
    objectPosClass: "object-[50%_20%]"
  },
  {
    id: "ambulatorio-movel",
    src: "https://bitrix24public.com/reque.bitrix24.com.br/docs/pub/ec707f7796d9067b638ba9215156cf89/showFile?token=5kvvw9nti5ob",
    alt: "Unidade móvel clínica da Reque estacionada em frente a prédio corporativo",
    title: "Ambulatório Móvel In-Company",
    category: "Exames In Loco",
    context: "Unidade Móvel · Check-up Presencial",
    description:
      "Estrutura clínica completa estacionada na sede da empresa para realização de exames preventivos e coletas sem deslocamento da equipe.",
    proposalTopic: "Ambulatório Móvel para Exames de Check-up Incompany",
    aspectClass: "aspect-[4/3]",
    desktopGridClass: "lg:col-span-5 lg:h-[340px] lg:aspect-auto",
    objectPosClass: "object-center"
  },
  {
    id: "quick-massage",
    src: "https://bitrix24public.com/reque.bitrix24.com.br/docs/pub/ef5872177e2fae088b66c19414fdaf70/showFile?token=akvkjsg0f6zj",
    alt: "Terapeuta realizando sessão de Quick Massage em colaborador em cadeira ergonômica",
    title: "Sessões de Quick Massage",
    category: "Bem-Estar",
    context: "Descompressão · Ergonomia e Alívio",
    description:
      "Atendimento rápido em cadeira ergonômica para alívio de tensões musculares, redução do estresse e valorização das equipes.",
    proposalTopic: "Ações de Massagem Relaxante",
    aspectClass: "aspect-[4/5]",
    desktopGridClass: "lg:col-span-3 lg:h-[340px] lg:aspect-auto",
    objectPosClass: "object-[50%_20%]"
  },
  {
    id: "voucher-checkup",
    src: "https://bitrix24public.com/reque.bitrix24.com.br/docs/pub/a9952ad029289f758eaac27e62fa7000/showFile?token=hkzz7d7mpu13",
    alt: "Cupom de desconto para exames preventivos e check-up corporativo",
    title: "Cupom de Desconto & Voucher Saúde",
    category: "Bem-Estar",
    context: "Rede Credenciada · Exames Preventivos",
    description:
      "Benefício corporativo que facilita o acesso a baterias de exames preventivos para homens e mulheres com condições exclusivas.",
    proposalTopic: "Cupom de Desconto para Exames / Voucher Saúde",
    aspectClass: "aspect-square",
    desktopGridClass: "lg:col-span-4 lg:h-[340px] lg:aspect-auto",
    objectPosClass: "object-center"
  }
];

type AlbumFilter = "Todas" | "Palestras" | "Exames In Loco" | "Bem-Estar";

const FILTERS: AlbumFilter[] = [
  "Todas",
  "Palestras",
  "Exames In Loco",
  "Bem-Estar"
];

interface ActionsPhotoAlbumProps {
  onRequestAction: (topic: string) => void;
}

export default function ActionsPhotoAlbum({
  onRequestAction
}: ActionsPhotoAlbumProps) {
  const [activeFilter, setActiveFilter] = React.useState<AlbumFilter>("Todas");
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);
  const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>({});

  const visiblePhotos = React.useMemo(() => {
    if (activeFilter === "Todas") return ALBUM_PHOTOS;
    return ALBUM_PHOTOS.filter((photo) => photo.category === activeFilter);
  }, [activeFilter]);

  const activePhoto =
    lightboxIndex !== null && visiblePhotos[lightboxIndex]
      ? visiblePhotos[lightboxIndex]
      : null;

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const handleNext = React.useCallback(() => {
    if (lightboxIndex === null || visiblePhotos.length === 0) return;
    setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length);
  }, [lightboxIndex, visiblePhotos.length]);

  const handlePrev = React.useCallback(() => {
    if (lightboxIndex === null || visiblePhotos.length === 0) return;
    setLightboxIndex(
      (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length
    );
  }, [lightboxIndex, visiblePhotos.length]);

  React.useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, handleNext, handlePrev]);

  return (
    <section
      id="album-acoes"
      className="bg-white rounded-3xl border-2 border-brand-dark/15 shadow-geometric p-6 md:p-10 space-y-8"
    >
      {/* Header + Filter Controls */}
      <div className="border-b border-brand-dark/10 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="max-w-2xl space-y-1.5">
          <span className="text-[10px] font-bold text-brand-orange uppercase tracking-widest block">
            Registro das Ações In-Company
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-brand-dark">
            Álbum de Fotos das Ações
          </h2>
          <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
            Confira como nossas campanhas, triagens preventivas, unidade móvel e atividades de bem-estar acontecem na rotina das empresas.
          </p>
        </div>

        {/* Segmented Category Filter */}
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl border border-brand-dark/10 self-start lg:self-auto"
          role="tablist"
          aria-label="Filtrar fotos por tipo de ação"
        >
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveFilter(filter);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? "bg-brand-dark text-white shadow-xs"
                    : "text-slate-600 hover:text-brand-dark hover:bg-white/70"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gallery Grid tailored to each photo's real aspect ratio */}
      <div
        className={
          activeFilter === "Todas"
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-stretch"
            : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-start"
        }
        id="actions-photo-album-grid"
      >
        {visiblePhotos.map((photo, index) => {
          const isFeatured = activeFilter === "Todas" && photo.featured;
          const hasFailed = Boolean(failedImages[photo.id]);

          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className={`group relative w-full overflow-hidden rounded-2xl border border-brand-dark/15 bg-slate-900 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange transition-transform duration-200 ${
                activeFilter === "Todas"
                  ? `${photo.aspectClass} ${photo.desktopGridClass} ${
                      isFeatured ? "sm:col-span-2 lg:col-span-6" : ""
                    }`
                  : photo.aspectClass
              }`}
              aria-label={`Ampliar foto: ${photo.title}`}
            >
              {!hasFailed ? (
                <img
                  src={photo.src}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => handleImageError(photo.id)}
                  className={`absolute inset-0 w-full h-full object-cover ${photo.objectPosClass} transition-transform duration-300 ease-out group-hover:scale-[1.03]`}
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-brand-dark via-slate-900 to-brand-blue flex flex-col items-center justify-center p-6 text-center gap-2">
                  <Camera className="h-8 w-8 text-brand-orange" />
                  <span className="text-xs font-bold text-white">{photo.title}</span>
                </div>
              )}

              {/* Subtle Bottom Scrim preserving top image brightness */}
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent pointer-events-none" />

              {/* Top-right expand cue */}
              <div className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-slate-950/55 backdrop-blur-xs border border-white/20 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-brand-orange group-hover:border-brand-orange transition-all">
                <Expand className="h-4 w-4" />
              </div>

              {/* Clean unboxed caption metadata */}
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-5 flex flex-col gap-1">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-200">
                  <span className="text-brand-orange font-bold">{photo.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{photo.context}</span>
                </div>
                <h3
                  className={`font-extrabold text-white leading-snug ${
                    isFeatured ? "text-lg md:text-2xl" : "text-sm md:text-base"
                  }`}
                >
                  {photo.title}
                </h3>
                {isFeatured && (
                  <p className="text-xs text-slate-200 leading-relaxed max-w-xl hidden sm:block">
                    {photo.description}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-white rounded-3xl border border-brand-dark/20 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
            >
              {/* Top Bar inside Lightbox */}
              <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4 bg-white shrink-0">
                <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold min-w-0">
                  <span className="font-mono tabular-nums text-brand-dark font-bold">
                    {lightboxIndex + 1} / {visiblePhotos.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-brand-orange font-bold whitespace-nowrap">
                    {activePhoto.category}
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline">·</span>
                  <span className="truncate hidden sm:inline">{activePhoto.context}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="w-10 h-10 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  aria-label="Fechar visualização"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Photo Stage */}
              <div className="relative bg-slate-950 w-full h-[52vh] sm:h-[60vh] flex items-center justify-center overflow-hidden">
                {!failedImages[activePhoto.id] ? (
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-full w-auto h-auto object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2 text-white p-8">
                    <Camera className="h-10 w-10 text-brand-orange" />
                    <span className="text-sm font-bold">{activePhoto.title}</span>
                  </div>
                )}

                {visiblePhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-950/75 hover:bg-brand-orange text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Foto anterior"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-950/75 hover:bg-brand-orange text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Próxima foto"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption + CTA */}
              <div className="p-5 md:p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200 shrink-0">
                <div className="space-y-1">
                  <h3 className="text-base md:text-lg font-extrabold text-brand-dark">
                    {activePhoto.title}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed max-w-2xl">
                    {activePhoto.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const topic = activePhoto.proposalTopic;
                    setLightboxIndex(null);
                    onRequestAction(topic);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-extrabold uppercase tracking-wider shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Solicitar esta Ação</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
