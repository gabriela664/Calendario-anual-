import * as React from "react";
import {
  ArrowLeft,
  Share2,
  Download,
  Play,
  ExternalLink,
  Heart,
  Sparkles,
  ShieldCheck,
  Users,
  Eye,
  Building2,
  Award,
  CheckCircle2,
  Clock,
  BookOpen,
  MessageCircle,
  HelpCircle,
  Video
} from "lucide-react";

interface SetembroAmareloBlogProps {
  onBackToCatalog: () => void;
}

interface DynamicVideo {
  id: string;
  youtubeId: string;
  title: string;
  author: string;
  description: string;
  url: string;
}

const DYNAMICS: DynamicVideo[] = [
  {
    id: "copo-de-agua",
    youtubeId: "pVTM017TVyQ",
    title: "O Copo de Água",
    author: "Margareyh Martins",
    description:
      "Margareyh Martins explica uma dinâmica simples utilizando apenas um copo de água. A proposta é promover reflexão e diálogo de forma prática, sem necessidade de materiais ou custos, podendo ser aplicada facilmente em grupos e empresas.",
    url: "https://youtu.be/pVTM017TVyQ?si=Q7Y0PO6VUQHDQyAM",
  },
  {
    id: "eu-elimino",
    youtubeId: "GZX8JSueaQQ",
    title: "“Eu elimino…”",
    author: "Renata Melo",
    description:
      "Renata Melo apresenta uma dinâmica simples que convida os participantes a refletirem sobre o que pode ser eliminado do dia a dia para promover mais bem-estar, leveza e felicidade, de forma prática e aplicável em grupos.",
    url: "https://youtu.be/GZX8JSueaQQ?si=azPz_DVlkureKtve",
  },
  {
    id: "balao-emocional",
    youtubeId: "6fAiAaURhPc",
    title: "Saúde Emocional com Balão",
    author: "Ivan Gonsalves",
    description:
      "A dinâmica convida os participantes a encherem um balão enquanto refletem sobre situações do dia a dia. Ao estourar o balão, a atividade provoca reflexão sobre limites emocionais, acúmulo de tensões e a importância de cuidar da saúde emocional.",
    url: "https://youtu.be/6fAiAaURhPc?si=1kgSFhpp1yHBfSvT",
  },
  {
    id: "pessoa-mais-importante",
    youtubeId: "VegpADg9rXA",
    title: "A Pessoa Mais Importante",
    author: "Margareyh Martins",
    description:
      "A dinâmica utiliza uma caixa com espelho para levar os participantes a refletirem sobre quem é a pessoa mais importante de suas vidas, promovendo autoconhecimento, valorização pessoal e reflexão emocional.",
    url: "https://youtu.be/VegpADg9rXA?si=DkY_1MUaUiec5rFm",
  },
  {
    id: "soltando-medos",
    youtubeId: "9-uAeUgH1VI",
    title: "Soltando Medos",
    author: "Ludify Dinâmicas em Grupo",
    description:
      "A dinâmica utiliza balões para que os participantes liberem medos e dificuldades, compartilhem sentimentos positivos com outras pessoas e mentalizem metas e desejos para o novo ano, promovendo reflexão, conexão e bem-estar emocional.",
    url: "https://youtu.be/9-uAeUgH1VI?si=7TvOb3S0HRgcCOlB",
  },
  {
    id: "reflexao-problemas-vida",
    youtubeId: "6KJMwZruODk",
    title: "Reflexão sobre os problemas da vida",
    author: "Margareyh Martins",
    description:
      "Nesta dinâmica, são utilizados balões amarelos para promover uma reflexão sobre os problemas, desafios e situações que enfrentamos ao longo da vida. A atividade convida os participantes a refletirem sobre como lidamos com as dificuldades e sobre a importância de reconhecer, compartilhar e cuidar das próprias emoções.",
    url: "https://youtu.be/6KJMwZruODk?si=vdk1a8x1TbUEabJR",
  },
];

const SEVEN_REASONS = [
  {
    number: "01",
    title: "FORTALECIMENTO DA CULTURA DE CUIDADO",
    description:
      "Cria um ambiente mais aberto ao diálogo, à escuta e ao acolhimento entre os colaboradores.",
    icon: Heart,
  },
  {
    number: "02",
    title: "VALORIZAÇÃO DA VIDA",
    description:
      "Promove conscientização sobre a importância de cuidar da saúde mental e buscar ajuda quando necessário.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "IDENTIFICAÇÃO DE SINAIS DE ALERTA",
    description:
      "Amplia o conhecimento para reconhecer mudanças de comportamento e possíveis sinais de sofrimento emocional.",
    icon: Eye,
  },
  {
    number: "04",
    title: "PREVENÇÃO E CONSCIENTIZAÇÃO",
    description:
      "Incentiva atitudes preventivas e ajuda a quebrar tabus relacionados à saúde mental e ao suicídio.",
    icon: ShieldCheck,
  },
  {
    number: "05",
    title: "FORTALECIMENTO DAS RELAÇÕES",
    description:
      "Ações de conscientização estimulam a empatia, a escuta e o apoio entre equipes e lideranças.",
    icon: Users,
  },
  {
    number: "06",
    title: "CONTRIBUIÇÃO PARA UM AMBIENTE DE TRABALHO MAIS SAUDÁVEL",
    description:
      "Falar sobre saúde mental favorece relações mais humanizadas e uma cultura organizacional de cuidado.",
    icon: Building2,
  },
  {
    number: "07",
    title: "POSICIONAMENTO INSTITUCIONAL POSITIVO",
    description:
      "Demonstra o compromisso da empresa com a valorização da vida, o bem-estar e a saúde de seus colaboradores.",
    icon: Award,
  },
];

export default function SetembroAmareloBlog({
  onBackToCatalog,
}: SetembroAmareloBlogProps) {
  const [copySuccess, setCopySuccess] = React.useState(false);
  const [activeVideoEmbed, setActiveVideoEmbed] = React.useState<string | null>(null);

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: "Setembro Amarelo 2026: saúde mental e valorização da vida no trabalho | Reque SST",
          text: "Confira 7 motivos para abordar o Setembro Amarelo nas empresas e tenha acesso gratuito a cartaz e dinâmicas.",
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2500);
    }
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Setembro Amarelo 2026: saúde mental e valorização da vida no trabalho",
    description:
      "Confira 7 motivos para abordar o Setembro Amarelo nas empresas e tenha acesso gratuito a cartaz e dinâmicas para promover reflexão, cuidado e valorização da vida no ambiente de trabalho.",
    keywords: [
      "Setembro Amarelo nas empresas",
      "Setembro Amarelo 2026",
      "saúde mental no trabalho",
      "valorização da vida",
      "campanha Setembro Amarelo",
      "saúde emocional no trabalho",
      "dinâmicas Setembro Amarelo",
      "ações de saúde mental nas empresas",
    ],
    author: {
      "@type": "Organization",
      name: "Reque SST - Saúde e Segurança do Trabalho",
    },
    publisher: {
      "@type": "Organization",
      name: "Reque SST",
      logo: {
        "@type": "ImageObject",
        url: "https://requesst.com.br/logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        typeof window !== "undefined"
          ? window.location.href
          : "https://requesst.com.br/blog/setembro-amarelo-2026",
    },
  };

  return (
    <div
      className="min-h-screen bg-[#FAF9F7] text-slate-800 font-sans selection:bg-amber-400 selection:text-slate-900"
      id="setembro-amarelo-blog-page"
    >
      {/* Inject Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* TOP STICKY BAR */}
      <header className="h-16 bg-white/95 backdrop-blur-md border-b border-amber-200/60 sticky top-0 z-50 px-4 md:px-8 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToCatalog}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-amber-400 hover:bg-amber-50/70 text-slate-700 hover:text-amber-950 text-xs font-bold transition-all cursor-pointer"
            id="setembro-back-to-catalog-top"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Voltar ao Catálogo de Saúde</span>
            <span className="sm:hidden">Voltar</span>
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-amber-50 text-slate-600 hover:text-amber-950 text-xs font-bold transition-all cursor-pointer relative"
            title="Compartilhar Conteúdo"
            id="share-setembro-article-btn"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Compartilhar</span>
            {copySuccess && (
              <span className="absolute -bottom-8 right-0 bg-slate-900 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-md whitespace-nowrap">
                Link copiado!
              </span>
            )}
          </button>
        </div>
      </header>

      {/* HERO SECTION / CAPA */}
      <section className="bg-gradient-to-b from-white via-amber-50/40 to-[#FAF9F7] border-b border-amber-200/50 pt-5 pb-8 px-4 sm:px-6 md:px-12">
        <div className="max-w-4xl mx-auto space-y-4">
          
          {/* Breadcrumbs & Category Badge */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/90 text-amber-950 font-extrabold text-[11px] uppercase tracking-wider border border-amber-300/80">
              <Sparkles className="h-3 w-3 text-amber-700" />
              Conteúdo Institucional | Setembro Amarelo 2026
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500 font-medium flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              6 min de leitura
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500 font-medium flex items-center gap-1">
              <BookOpen className="h-3.5 w-3.5 text-slate-400" />
              Material Gratuito & Dinâmicas
            </span>
          </div>

          {/* CAPA COM ALTURA MAIS FINA E COMPACTA */}
          <div className="pt-1">
            <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-sm border border-amber-200/80 bg-white max-h-[260px] sm:max-h-[320px] md:max-h-[360px] flex items-center justify-end">
              <img
                src="https://reque.bitrix24.com.br/docs/pub/9770b4968128be3c7d464b445f77c138/showFile?token=5pyuzh9zfy5"
                alt="Setembro Amarelo 2026 - Valorização da vida, cuidado e saúde mental no ambiente de trabalho"
                className="w-full h-full max-h-[260px] sm:max-h-[320px] md:max-h-[360px] object-cover object-right block"
              />
              <div className="absolute inset-0 flex flex-col justify-center p-4 sm:p-6 md:p-8 max-w-[65%] sm:max-w-md md:max-w-lg pointer-events-none bg-gradient-to-r from-white/95 via-white/80 to-transparent">
                <div className="space-y-1 sm:space-y-2 pointer-events-auto">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950 border border-amber-300 text-[9px] sm:text-[11px] font-black uppercase tracking-wider shadow-2xs">
                    Campanha de Saúde Mental & Cuidado
                  </span>
                  
                  <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight leading-tight">
                    Setembro Amarelo 2026
                  </h1>

                  <p className="text-xs sm:text-sm md:text-base font-bold text-slate-700 leading-snug line-clamp-2 sm:line-clamp-none">
                    Valorização da vida, cuidado e saúde mental no ambiente de trabalho
                  </p>
                  
                  <p className="text-[11px] text-slate-500 font-semibold pt-0.5">
                    Por Reque SST
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* TEXTO DE ABERTURA */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-amber-200/70 shadow-xs space-y-3.5">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              2026 marca o início de uma nova fase sobre os cuidados com a saúde mental no ambiente de trabalho!
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Nesse Setembro Amarelo, aproveite para promover um ambiente mais receptivo para abordar o tema, estimular o diálogo e fortalecer uma cultura de cuidado dentro da empresa.
            </p>
          </div>
        </div>
      </section>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-12 space-y-16">
        
        {/* SEÇÃO — O QUE É O SETEMBRO AMARELO? */}
        <section id="o-que-e-setembro-amarelo" className="space-y-8">
          <div className="p-8 sm:p-10 rounded-3xl bg-white border border-amber-200/80 shadow-xs space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-black text-amber-800 uppercase tracking-widest block">
                Contexto & Conscientização
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                O que é o Setembro Amarelo e por que falar sobre isso?
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              <p>
                O Setembro Amarelo é uma campanha de conscientização dedicada à <strong className="text-amber-950 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200/60">valorização da vida</strong>, à prevenção do suicídio e à promoção do cuidado com a <strong className="text-amber-950 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200/60">saúde mental</strong>.
              </p>
              
              <p>
                A campanha busca ampliar o diálogo sobre saúde emocional, incentivar a busca por ajuda e contribuir para a construção de ambientes onde as pessoas possam falar sobre o que estão vivendo com mais segurança, respeito e <strong className="text-amber-950 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200/60">acolhimento</strong>.
              </p>

              <p>
                No ambiente de trabalho, essa conversa também é importante.
              </p>

              <p>
                As empresas fazem parte da rotina das pessoas e podem contribuir para a construção de relações mais saudáveis, espaços de <strong className="text-amber-950 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200/60">escuta</strong> e uma cultura que valorize o cuidado e o bem-estar.
              </p>

              <p>
                Falar sobre saúde mental não significa ter todas as respostas ou saber resolver os problemas dos colaboradores. Significa criar um ambiente em que pedir ajuda não seja motivo de vergonha e em que o cuidado seja tratado com responsabilidade.
              </p>
            </div>

            {/* DESTAQUE VISUAL DE FRASE */}
            <div className="mt-6 p-6 rounded-2xl bg-gradient-to-r from-amber-500/15 via-amber-100/40 to-amber-500/10 border-l-4 border-amber-500 text-slate-900">
              <blockquote className="text-base sm:text-lg md:text-xl font-black italic text-slate-900 leading-snug">
                “Valorizar a vida também é criar espaços para falar, ouvir e acolher.”
              </blockquote>
            </div>
          </div>
        </section>

        {/* SEÇÃO 1 — POR QUE FALAR SOBRE SETEMBRO AMARELO NAS EMPRESAS? */}
        <section id="motivos-setembro-amarelo" className="space-y-8">
          <div className="space-y-3">
            <span className="text-xs font-black text-amber-800 uppercase tracking-widest block">
              Conscientização & Impacto
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              7 motivos para falar sobre Setembro Amarelo no trabalho
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Falar sobre saúde mental no ambiente de trabalho é uma forma de fortalecer relações, ampliar a conscientização e criar espaços onde as pessoas possam se sentir mais acolhidas.
            </p>
          </div>

          {/* CARDS DOS 7 MOTIVOS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {SEVEN_REASONS.map((reason, index) => {
              const IconComponent = reason.icon;
              const isFullWidth = index === SEVEN_REASONS.length - 1;

              return (
                <div
                  key={reason.number}
                  className={`p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:border-amber-300 hover:shadow-sm transition-all flex flex-col justify-between space-y-4 ${
                    isFullWidth ? "md:col-span-2 bg-gradient-to-r from-white via-amber-50/30 to-white border-amber-200/80" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-2xl bg-amber-100 text-amber-900 font-black text-xs flex items-center justify-center shrink-0 border border-amber-200/80">
                        {reason.number}
                      </span>
                      <h3 className="text-sm font-black text-slate-900 tracking-tight leading-snug">
                        {reason.title}
                      </h3>
                    </div>
                    <div className="p-2 rounded-xl bg-amber-50 text-amber-700 shrink-0">
                      <IconComponent className="h-4 w-4" />
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* SEÇÃO 2 — MATERIAL GRATUITO PARA SUA EMPRESA (CARTAZ) */}
        <section id="material-gratuito" className="space-y-6">
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-amber-500/10 via-white to-amber-100/30 border-2 border-amber-300/80 shadow-sm space-y-8">
            <div className="space-y-2">
              <span className="text-xs font-black text-amber-900 uppercase tracking-widest block">
                Material Gratuito
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Leve o Setembro Amarelo para dentro da sua empresa
              </h2>
            </div>

            <div className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
              <p>
                Disponibilizamos um cartaz desenvolvido para promover a valorização da vida, a escuta e o cuidado com a saúde emocional.
              </p>
              <p>
                Com uma comunicação simples e acolhedora, o material reforça a importância de falar, ouvir, procurar ajuda e valorizar a vida, ajudando a criar um ambiente de trabalho mais atento e humano.
              </p>
            </div>

            {/* MOCKUP DO CARTAZ COM DESTAQUE */}
            <div className="flex flex-col md:flex-row items-center gap-8 pt-2">
              <div className="w-full md:w-1/2 flex justify-center">
                <div className="relative group rounded-2xl overflow-hidden shadow-lg border border-amber-200 bg-white max-w-sm">
                  <img
                    src="https://reque.bitrix24.com.br/docs/pub/2c65694d251f1020e9264d1bc4650b41/showFile?token=a3nx64ldooal"
                    alt="Mockup do Cartaz Setembro Amarelo 2026"
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-102"
                  />
                  <div className="absolute inset-0 bg-amber-900/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </div>
              </div>

              <div className="w-full md:w-1/2 space-y-4 text-center md:text-left">
                <div className="space-y-1">
                  <h3 className="text-base font-black text-slate-900">
                    Cartaz de Conscientização & Acolhimento
                  </h3>
                  <p className="text-xs text-slate-500">
                    Pronto para download e impressão para murais, refeitórios e áreas comuns.
                  </p>
                </div>

                <div className="pt-2">
                  <a
                    href="https://drive.google.com/file/d/1ooehBhSM-lOPVTI_r1eRet0rr-jgzkn8/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-sm tracking-wide shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
                    id="download-cartaz-setembro-btn"
                  >
                    <Download className="h-4 w-4 text-slate-950" />
                    <span>BAIXAR CARTAZ</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                  </a>
                  <p className="text-[11px] text-slate-500 font-medium mt-2">
                    Material indicado para impressão em A3 ou A2.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 3 — DINÂMICAS PARA REFLEXÃO E BEM-ESTAR EMOCIONAL */}
        <section id="dinamicas" className="space-y-8">
          <div className="space-y-3">
            <span className="text-xs font-black text-amber-800 uppercase tracking-widest block">
              Práticas para Grupos e Equipes
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Dinâmicas para reflexão e bem-estar emocional
            </h2>
            <div className="space-y-2 text-sm sm:text-base text-slate-600 leading-relaxed">
              <p>
                Neste espaço, reunimos vídeos com dinâmicas simples e acessíveis, conduzidas por diferentes profissionais, que promovem reflexão, autoconhecimento e cuidado com a saúde emocional.
              </p>
              <p className="text-xs sm:text-sm text-slate-500">
                As atividades podem ser utilizadas em empresas, grupos e ações de bem-estar, sempre considerando o perfil dos participantes e conduzidas de forma respeitosa e acolhedora.
              </p>
            </div>
          </div>

          {/* LISTA DOS VÍDEOS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DYNAMICS.map((dynamic) => {
              const isPlayingInline = activeVideoEmbed === dynamic.youtubeId;

              return (
                <article
                  key={dynamic.id}
                  className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs flex flex-col justify-between space-y-4 hover:border-amber-300 transition-all"
                >
                  <div className="space-y-3">
                    {/* VIDEO CONTAINER / THUMBNAIL */}
                    <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-video w-full shadow-inner border border-slate-100">
                      {isPlayingInline ? (
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${dynamic.youtubeId}?autoplay=1&rel=0`}
                          title={dynamic.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full border-0"
                        />
                      ) : (
                        <div className="relative w-full h-full group cursor-pointer" onClick={() => setActiveVideoEmbed(dynamic.youtubeId)}>
                          <img
                            src={`https://img.youtube.com/vi/${dynamic.youtubeId}/hqdefault.jpg`}
                            alt={`Thumbnail da dinâmica: ${dynamic.title}`}
                            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                              <Play className="h-5 w-5 fill-slate-950 translate-x-0.5" />
                            </div>
                          </div>
                          <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-slate-900/80 text-white text-[10px] font-bold backdrop-blur-xs">
                            Assistir vídeo
                          </span>
                        </div>
                      )}
                    </div>

                    {/* TEXT CONTENT */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base sm:text-lg font-black text-slate-900">
                          {dynamic.title}
                        </h3>
                      </div>
                      <p className="text-xs font-bold text-amber-900">
                        Por: {dynamic.author}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed pt-1">
                        {dynamic.description}
                      </p>
                    </div>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="pt-2 flex flex-wrap items-center gap-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setActiveVideoEmbed(dynamic.youtubeId)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5 fill-amber-950" />
                      <span>{isPlayingInline ? "Reproduzindo" : "Assistir dinâmica"}</span>
                    </button>

                    <a
                      href={dynamic.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-50 text-xs font-medium transition-colors"
                      title="Abrir no YouTube em nova aba"
                    >
                      <span>Abrir no YouTube</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SEÇÃO FINAL — UMA EMPRESA QUE CUIDA TAMBÉM SABE OUVIR */}
        <section id="conclusao" className="space-y-6">
          <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white space-y-6 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute left-0 bottom-0 w-64 h-64 bg-amber-600/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 space-y-4 max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-full bg-amber-950/80 text-amber-300 border border-amber-800/60 text-[10px] font-black uppercase tracking-widest">
                Reflexão & Compromisso
              </span>

              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Uma empresa que cuida também sabe ouvir
              </h2>

              <div className="space-y-3 text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                <p>
                  Promover saúde mental no trabalho vai além de uma campanha.
                </p>
                <p>
                  É criar espaços onde as pessoas possam falar, ouvir, acolher e buscar ajuda quando necessário.
                </p>
                <p className="text-amber-200 font-medium">
                  Neste Setembro Amarelo, incentive sua equipe a olhar para o cuidado emocional com mais atenção, respeito e humanidade.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <p className="text-xs text-slate-400 font-medium">
                  Compartilhe os materiais com sua equipe e ajude a levar essa conversa para dentro da sua empresa.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* RODAPÉ INSTITUCIONAL DA REQUE SST */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-10 px-4 sm:px-6 md:px-12 text-xs">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <p className="text-white font-bold text-sm">Reque SST – Saúde e Segurança do Trabalho</p>
            <p className="text-slate-400 text-xs">Assessoria Técnica, Saúde Ocupacional e Programas Preventivos Corporativos</p>
          </div>
          <button
            onClick={onBackToCatalog}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold transition-colors cursor-pointer"
          >
            Voltar ao Catálogo
          </button>
        </div>
      </footer>
    </div>
  );
}
