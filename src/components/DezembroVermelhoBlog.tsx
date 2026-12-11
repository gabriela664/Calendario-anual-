import * as React from "react";
import {
  ArrowLeft,
  Share2,
  Clock,
  BookOpen,
  CheckCircle2,
  Check,
  ShieldAlert,
  Scale,
  CalendarDays,
  ExternalLink,
  ArrowRight,
  RotateCcw,
  Eye,
  Download
} from "lucide-react";

import dezembroVermelhoCover from "../assets/images/dezembro_vermelho_capa_1796327663164.jpg";

interface DezembroVermelhoBlogProps {
  onBackToCatalog: () => void;
  onRequestProposal?: (topic?: string) => void;
}

function RedRibbonIcon({ className = "w-5 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 34"
      className={`${className} shrink-0`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4.5 32.5 L10.5 19 C6.8 14.2 6 8.5 9 4.2 C12 0.2 16.8 0.2 19.8 4.2 C22.8 8.5 22 14.2 18.3 19 L24.3 32.5 L19.8 30.5 L14.4 22.8 L9 30.5 L4.5 32.5 Z"
        fill="#DC2626"
        stroke="#991B1B"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M14.4 7.2 C12 11 12.8 15 14.4 17.5 C16 15 16.8 11 14.4 7.2 Z"
        fill="white"
        fillOpacity="0.9"
      />
    </svg>
  );
}

const RH_ACTIONS_TABLE = [
  {
    action: "Comunicação interna",
    howTo: "Divulgar cartazes, banners e informativos."
  },
  {
    action: "Palestra educativa",
    howTo: "Convidar profissional da saúde para conversar sobre prevenção."
  },
  {
    action: "Orientação sobre testagem",
    howTo: "Informar onde realizar testes gratuitos pelo SUS."
  },
  {
    action: "Campanha de conscientização",
    howTo: "Enviar mensagens nos grupos internos."
  },
  {
    action: "Dinâmica educativa",
    howTo: "Realizar uma atividade rápida durante o expediente."
  },
  {
    action: "Combate ao preconceito",
    howTo: "Reforçar o respeito e a confidencialidade."
  }
];

const CLT_LEAVE_TABLE = [
  {
    situation: "Vacinação particular ou de rotina",
    right: "Não existe uma folga geral obrigatória prevista na CLT."
  },
  {
    situation: "Exames preventivos de câncer",
    right: "Sim, até 3 dias a cada 12 meses, sem prejuízo do salário."
  },
  {
    situation: "Exames preventivos de HPV",
    right: "Sim, abrangidos pela orientação expressa da Lei nº 15.377/2026."
  }
];

const CAMPAIGN_TIMELINE = [
  {
    period: "01/12",
    title: "Lançamento da campanha",
    items: [
      "Divulgar banner nos murais e canais internos.",
      "Enviar comunicado aos colaboradores.",
      "Explicar o objetivo do Dezembro Vermelho."
    ]
  },
  {
    period: "02 a 10/12",
    title: "Informação e prevenção",
    items: [
      "Compartilhar informativos sobre HIV e ISTs.",
      "Explicar as formas de prevenção.",
      "Orientar sobre testagem gratuita pelo SUS."
    ]
  },
  {
    period: "11 a 19/12",
    title: "Conscientização",
    items: [
      "Realizar uma dinâmica rápida.",
      "Promover uma conversa com profissional da saúde.",
      "Reforçar o combate ao preconceito."
    ]
  },
  {
    period: "22 a 30/12",
    title: "Encerramento",
    items: [
      "Reforçar as principais informações.",
      "Divulgar canais de atendimento.",
      "Finalizar a campanha com uma mensagem de conscientização."
    ]
  }
];

const MYTH_OR_TRUTH_ITEMS = [
  {
    id: "m1",
    statement: "HIV pode ser transmitido por abraço?",
    answer: "Mito",
    isTruth: false
  },
  {
    id: "m2",
    statement: "Existe tratamento para HIV?",
    answer: "Verdade",
    isTruth: true
  },
  {
    id: "m3",
    statement: "Compartilhar talheres transmite HIV?",
    answer: "Mito",
    isTruth: false
  },
  {
    id: "m4",
    statement:
      "Uma pessoa em tratamento com carga viral indetectável sustentada transmite HIV por via sexual?",
    answer: "Mito",
    isTruth: false
  }
];

const CHECKLIST_ITEMS = [
  "Divulgar comunicado do Dezembro Vermelho aos colaboradores",
  "Disponibilizar banner ou informativo em local de circulação",
  "Orientar sobre prevenção e testagem de HIV e outras ISTs",
  "Informar sobre os serviços de saúde disponíveis pelo SUS",
  "Registrar as ações educativas realizadas",
  "Preservar a privacidade dos colaboradores",
  "Manter comunicação sobre os direitos previstos no art. 473 da CLT",
  "Organizar a divulgação das campanhas de vacinação e prevenção previstas na Lei 15.377/2026"
];

const LEGISLATION_TABLE = [
  {
    law: "Lei nº 13.504/2017",
    summary: "Institui o Dezembro Vermelho."
  },
  {
    law: "Lei nº 13.767/2018",
    summary: "Inclui o direito de ausência para exames preventivos de câncer."
  },
  {
    law: "Lei nº 15.377/2026",
    summary: "Inclui novas obrigações de informação e conscientização na CLT."
  },
  {
    law: "CLT, art. 473, XII e §3º",
    summary: "Trata da ausência remunerada e do dever de informar os trabalhadores."
  },
  {
    law: "LGPD – Lei nº 13.709/2018",
    summary: "Protege dados pessoais, inclusive informações de saúde."
  }
];

const OFFICIAL_SOURCES = [
  "Lei nº 15.377/2026 – Planalto",
  "Lei nº 13.504/2017 – Dezembro Vermelho",
  "Ministério da Saúde",
  "Ministério do Trabalho e Emprego"
];

const CHECKLIST_STORAGE_KEY = "reque_dezembro_vermelho_rh_checklist_v1";

export default function DezembroVermelhoBlog({
  onBackToCatalog,
  onRequestProposal
}: DezembroVermelhoBlogProps) {
  const [copySuccess, setCopySuccess] = React.useState(false);
  const [revealedMyths, setRevealedMyths] = React.useState<Record<string, boolean>>({});
  const [checkedItems, setCheckedItems] = React.useState<Record<number, boolean>>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
        return saved ? JSON.parse(saved) : {};
      } catch {
        return {};
      }
    }
    return {};
  });

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedItems));
      } catch {
        // Ignore storage errors
      }
    }
  }, [checkedItems]);

  const completedCount = CHECKLIST_ITEMS.filter((_, idx) => Boolean(checkedItems[idx])).length;
  const progressPercent = Math.round((completedCount / CHECKLIST_ITEMS.length) * 100);

  const toggleChecklistItem = (index: number) => {
    setCheckedItems((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const resetChecklist = () => {
    setCheckedItems({});
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: "Guia de Dezembro Vermelho para RH | Reque SST",
          text: "Material completo para RH, CIPA e SESMT com orientações legais (incluindo Lei nº 15.377/2026), ações, dinâmicas e checklist de conformidade.",
          url: window.location.href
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
    headline: "Guia de Dezembro Vermelho para RH – Campanha de conscientização e orientações legais",
    description:
      "Guia prático para RH, CIPA e SESMT aplicarem o Dezembro Vermelho com orientações legais (Lei nº 13.504/2017 e Lei nº 15.377/2026), dinâmicas, banners e checklist.",
    author: {
      "@type": "Organization",
      name: "Reque SST - Saúde e Segurança do Trabalho"
    },
    publisher: {
      "@type": "Organization",
      name: "Reque SST"
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        typeof window !== "undefined"
          ? window.location.href
          : "https://requesst.com.br/blog/dezembro-vermelho-rh"
    }
  };

  return (
    <div
      className="min-h-screen bg-[#FAF8F8] text-slate-800 font-sans selection:bg-red-600 selection:text-white"
      id="dezembro-vermelho-blog-page"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* TOP STICKY BAR */}
      <header className="h-16 bg-white/95 backdrop-blur-md border-b border-red-100 sticky top-0 z-50 px-4 md:px-8 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToCatalog}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-red-300 hover:bg-red-50/70 text-slate-700 hover:text-red-900 text-xs font-bold transition-all cursor-pointer"
            id="dezembro-back-to-catalog-top"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Voltar ao Catálogo de Saúde</span>
            <span className="sm:hidden">Voltar</span>
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-red-50 text-slate-600 hover:text-red-900 text-xs font-bold transition-all cursor-pointer relative"
            title="Compartilhar Guia"
            id="share-dezembro-article-btn"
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

      {/* HERO SECTION */}
      <section className="bg-gradient-to-b from-white via-rose-50/40 to-[#FAF8F8] border-b border-red-100 pt-5 pb-10 px-4 sm:px-6 md:px-12">
        <div className="max-w-4xl mx-auto space-y-5">
          {/* Clean inline metadata */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
            <span className="text-red-700 font-bold uppercase tracking-wider text-[11px]">
              Campanha de Conscientização – Dezembro
            </span>
            <span aria-hidden="true">·</span>
            <span>Material para empresas</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              7 min de leitura
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <BookOpen className="h-3.5 w-3.5 text-slate-400" />
              RH, CIPA e SESMT
            </span>
          </div>

          {/* Hero Cover Image with Overlaid Text */}
          <div className="relative rounded-3xl overflow-hidden shadow-md border border-red-200/80 bg-slate-950 min-h-[340px] sm:min-h-[400px] flex items-center">
            <img
              src={dezembroVermelhoCover}
              alt="Laço vermelho e material informativo da campanha Dezembro Vermelho sobre mesa corporativa"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-slate-950/30 sm:to-transparent" />

            <div className="relative z-10 p-6 sm:p-10 md:p-12 max-w-2xl space-y-4 text-white">
              <div className="flex items-center gap-2 text-xs font-bold text-red-300 uppercase tracking-wider">
                <RedRibbonIcon className="w-4 h-5" />
                <span>Dezembro Vermelho · Reque SST</span>
              </div>

              <h1 className="text-2xl sm:text-4xl md:text-[2.65rem] font-black text-white tracking-tight leading-[1.15]">
                Guia de Dezembro Vermelho para RH
              </h1>

              <p className="text-xs sm:text-sm md:text-base text-slate-200 font-medium leading-relaxed max-w-xl">
                O Dezembro Vermelho é uma oportunidade para as empresas promoverem a conscientização sobre HIV/AIDS e outras Infecções Sexualmente Transmissíveis (ISTs), incentivando a prevenção, a testagem, o tratamento e, principalmente, o combate ao preconceito.
              </p>

              <p className="text-xs text-slate-300 font-semibold">
                Aplicação prática para RH, CIPA e SESMT com orientações legais, ações, dinâmicas e materiais de comunicação interna.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-12 space-y-10">

        {/* 1. O QUE É O DEZEMBRO VERMELHO */}
        <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-red-50 text-red-700 font-black text-sm flex items-center justify-center border border-red-200 shrink-0 tabular-nums">
              1
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              O que é o Dezembro Vermelho?
            </h2>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            <p>
              A campanha foi instituída pela <strong className="text-slate-900">Lei nº 13.504/2017</strong>, que estabelece o mês de dezembro como período de mobilização nacional para prevenção ao HIV/AIDS e outras ISTs.
            </p>

            <div className="p-5 rounded-2xl bg-rose-50/60 border border-red-100 space-y-2.5">
              <p className="text-xs font-extrabold text-red-900 uppercase tracking-wider">
                A campanha busca incentivar:
              </p>
              <ul className="space-y-2 text-sm text-slate-700">
                {[
                  "Prevenção e diagnóstico precoce.",
                  "Testagem para HIV, sífilis e hepatites virais.",
                  "Informação sobre formas de transmissão e prevenção.",
                  "Acesso ao tratamento e aos serviços de saúde.",
                  "Combate à discriminação e ao preconceito contra pessoas que vivem com HIV."
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="font-semibold text-slate-800">
              O dia 1º de dezembro também marca o Dia Mundial de Luta contra a AIDS.
            </p>
          </div>
        </article>

        {/* 2. O QUE A EMPRESA DEVE FAZER */}
        <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-red-50 text-red-700 font-black text-sm flex items-center justify-center border border-red-200 shrink-0 tabular-nums">
              2
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              O que a empresa deve fazer?
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            A campanha não precisa ficar restrita à publicação de um banner. O RH pode aproveitar o período para desenvolver ações educativas e incentivar os colaboradores a cuidarem da saúde.
          </p>

          <div className="space-y-2">
            <p className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">
              Sugestões de ações:
            </p>
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-600">
                    <th className="py-3 px-4 font-extrabold">Ação</th>
                    <th className="py-3 px-4 font-extrabold">Como aplicar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {RH_ACTIONS_TABLE.map((row) => (
                    <tr key={row.action} className="hover:bg-rose-50/30 transition-colors">
                      <td className="py-3 px-4 font-bold text-slate-900 whitespace-nowrap">
                        {row.action}
                      </td>
                      <td className="py-3 px-4 text-slate-600">{row.howTo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            A Lei nº 13.504/2017 prevê a promoção de palestras, atividades educativas, campanhas de mídia e eventos.
          </p>
        </article>

        {/* 3. ATUALIZAÇÃO IMPORTANTE NA LEGISLAÇÃO TRABALHISTA */}
        <article className="p-6 sm:p-8 rounded-3xl bg-white border border-red-200 shadow-xs space-y-5">
          <div className="flex items-start gap-3">
            <span className="w-9 h-9 rounded-xl bg-red-600 text-white font-black text-sm flex items-center justify-center shrink-0 tabular-nums">
              3
            </span>
            <div className="space-y-1">
              <span className="text-[11px] font-extrabold text-red-700 uppercase tracking-wider block">
                Nova Legislação · Abril de 2026
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Atenção: atualização importante na legislação trabalhista
              </h2>
            </div>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            <p>
              Existe uma atualização legislativa de 2026 que merece atenção especial dos departamentos de RH.
            </p>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-black text-base">
                <Scale className="h-4.5 w-4.5 text-red-600 shrink-0" />
                <span>Lei nº 15.377/2026</span>
              </div>
              <p className="text-sm text-slate-700">
                A lei alterou a CLT e incluiu o <strong>artigo 169-A</strong>, estabelecendo que as empresas devem:
              </p>
              <ul className="space-y-2 text-sm text-slate-700">
                {[
                  "Disponibilizar informações sobre campanhas oficiais de vacinação.",
                  "Divulgar informações sobre HPV e cânceres de mama, colo do útero e próstata.",
                  "Promover ações de conscientização.",
                  "Orientar os trabalhadores sobre o acesso aos serviços de diagnóstico.",
                  "Informar sobre o direito de ausência remunerada para exames preventivos."
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-slate-500 pt-1">
                A lei entrou em vigor na data de sua publicação, em abril de 2026.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 text-sm text-slate-800 space-y-1">
              <p>
                <strong className="text-amber-950">Importante:</strong> essa lei não trata especificamente do Dezembro Vermelho ou da prevenção ao HIV. Ela amplia as obrigações de comunicação e conscientização das empresas em outros temas de saúde.
              </p>
              <p className="text-xs font-semibold text-amber-900">
                Base legal: artigos 169-A e 473, §3º, da CLT.
              </p>
            </div>
          </div>
        </article>

        {/* 4. FOLGA PARA VACINAÇÃO E EXAMES: O QUE DIZ A CLT */}
        <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-red-50 text-red-700 font-black text-sm flex items-center justify-center border border-red-200 shrink-0 tabular-nums">
              4
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Folga para vacinação e exames: o que diz a CLT?
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Essa é uma das partes mais importantes para o RH não confundir os direitos dos colaboradores.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-600">
                  <th className="py-3 px-4 font-extrabold">Situação</th>
                  <th className="py-3 px-4 font-extrabold">Existe direito legal específico?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {CLT_LEAVE_TABLE.map((row) => (
                  <tr key={row.situation} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-bold text-slate-900">{row.situation}</td>
                    <td className="py-3 px-4 text-slate-600">{row.right}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 gap-4 text-sm text-slate-600 leading-relaxed">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="font-extrabold text-slate-900">
                Sobre os três dias para exames preventivos:
              </h3>
              <p>
                O artigo 473, inciso XII, da CLT, incluído pela Lei nº 13.767/2018, garante ao empregado o direito de deixar de comparecer ao trabalho por até três dias, em cada período de 12 meses, para realizar exames preventivos de câncer, mediante comprovação.
              </p>
              <p>
                A Lei nº 15.377/2026 reforçou esse direito e tornou expressa a obrigação de o empregador informar os trabalhadores sobre essa possibilidade, incluindo exames preventivos de HPV.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <h3 className="font-extrabold text-slate-900">E sobre a vacinação?</h3>
                <p>
                  A empresa deve divulgar informações sobre campanhas oficiais de vacinação, mas isso não significa que seja obrigada a conceder três dias de folga para vacinação.
                </p>
                <p>
                  A legislação também não obriga a empresa a oferecer vacinação dentro do estabelecimento. É possível organizar campanhas ou parcerias como boa prática.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <h3 className="font-extrabold text-slate-900">E os exames periódicos?</h3>
                <p>
                  Os exames ocupacionais previstos na NR-7 fazem parte do Programa de Controle Médico de Saúde Ocupacional (PCMSO). A empresa deve providenciar sua realização, custear os procedimentos e organizar o comparecimento do trabalhador. Não devem ser tratados como uma folga pessoal ou descontados das férias.
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* 5. COMO O RH PODE TRABALHAR O DEZEMBRO VERMELHO */}
        <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-red-50 text-red-700 font-black text-sm flex items-center justify-center border border-red-200 shrink-0 tabular-nums">
              5
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Como o RH pode trabalhar o Dezembro Vermelho?
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            A sugestão é fazer uma campanha curta, de fácil execução e que não atrapalhe a rotina da empresa.
          </p>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-extrabold text-red-800 uppercase tracking-wider">
              <CalendarDays className="h-4 w-4" />
              <span>Sugestão de cronograma de ações</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              {CAMPAIGN_TIMELINE.map((step, idx) => (
                <div
                  key={step.period}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-red-700 tabular-nums">
                      {idx + 1}. {step.period}
                    </span>
                    <span className="text-xs font-bold text-slate-900">{step.title}</span>
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                    {step.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* 6. DINÂMICAS QUE A EMPRESA PODE REALIZAR */}
        <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-red-50 text-red-700 font-black text-sm flex items-center justify-center border border-red-200 shrink-0 tabular-nums">
              6
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Dinâmicas que a empresa pode realizar
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Aqui estão algumas atividades simples, que podem ser realizadas em aproximadamente 10 a 20 minutos.
          </p>

          <div className="space-y-5">
            {/* Dinâmica 1 - Mito ou Verdade Interativo */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-black text-slate-900">
                    Dinâmica 1 – Mito ou verdade?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Apresentar afirmações e pedir que os colaboradores respondam se são verdadeiras ou falsas. Clique nos itens para conferir:
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const allRevealed = MYTH_OR_TRUTH_ITEMS.every((item) => revealedMyths[item.id]);
                    if (allRevealed) {
                      setRevealedMyths({});
                    } else {
                      const next: Record<string, boolean> = {};
                      MYTH_OR_TRUTH_ITEMS.forEach((item) => {
                        next[item.id] = true;
                      });
                      setRevealedMyths(next);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer shrink-0 self-start"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>
                    {MYTH_OR_TRUTH_ITEMS.every((item) => revealedMyths[item.id])
                      ? "Ocultar respostas"
                      : "Revelar todas"}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {MYTH_OR_TRUTH_ITEMS.map((item) => {
                  const isRevealed = Boolean(revealedMyths[item.id]);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setRevealedMyths((prev) => ({
                          ...prev,
                          [item.id]: !prev[item.id]
                        }))
                      }
                      className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-red-300 text-left transition-colors cursor-pointer flex items-center justify-between gap-3"
                    >
                      <span className="text-xs sm:text-sm font-medium text-slate-800">
                        {item.statement}
                      </span>
                      <span
                        className={`text-xs font-black px-2.5 py-1 rounded-lg shrink-0 ${
                          !isRevealed
                            ? "bg-slate-100 text-slate-500"
                            : item.isTruth
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {isRevealed ? item.answer : "Ver"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dinâmica 2, 3, 4 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                <h3 className="text-sm sm:text-base font-black text-slate-900">
                  Dinâmica 2 – Quebre o preconceito
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Colocar frases em cartões e pedir que os participantes identifiquem atitudes preconceituosas.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-700 pt-1">
                  <li>• Evitar contato físico com uma pessoa vivendo com HIV.</li>
                  <li>• Compartilhar informações sobre o diagnóstico de um colega.</li>
                  <li>• Respeitar a privacidade e os direitos de todos.</li>
                </ul>
                <p className="text-xs font-bold text-red-800 pt-1">
                  Objetivo: mostrar que informação também é uma forma de prevenção.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                <h3 className="text-sm sm:text-base font-black text-slate-900">
                  Dinâmica 3 – Mural do cuidado
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Disponibilizar um mural com a pergunta:
                </p>
                <blockquote className="p-3 rounded-xl bg-white border border-red-100 text-xs sm:text-sm font-bold italic text-slate-800">
                  “O que podemos fazer para cuidar mais da nossa saúde e respeitar a saúde do próximo?”
                </blockquote>
                <p className="text-xs text-slate-600">
                  Os colaboradores podem deixar mensagens anônimas.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                <h3 className="text-sm sm:text-base font-black text-slate-900">
                  Dinâmica 4 – Quiz da prevenção
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Preparar cinco perguntas sobre prevenção, transmissão e diagnóstico. Ao final, explicar as respostas e entregar um pequeno brinde simbólico, como um laço vermelho.
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* CARTAZ DEZEMBRO VERMELHO PARA DOWNLOAD */}
        <section className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-rose-50/80 via-white to-red-50/70 border border-red-200 shadow-xs space-y-6">
          <div className="space-y-1.5">
            <span className="text-[11px] font-black text-red-700 uppercase tracking-widest block">
              Material Gratuito · Cartaz para Impressão
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Cartaz Dezembro Vermelho para sua empresa
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Disponibilize o cartaz oficial em murais, refeitórios, vestiários e áreas de convivência para ampliar a conscientização sobre prevenção e combate ao preconceito.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-8 pt-2">
            <div className="w-full md:w-1/2 flex justify-center">
              <div className="relative group rounded-2xl overflow-hidden shadow-lg border border-red-200 bg-white max-w-xs sm:max-w-sm w-full">
                <img
                  src="https://bitrix24public.com/reque.bitrix24.com.br/docs/pub/3e0ecd388f2b69f70a41bc5c5c937797/showFile?token=6s86jljy9zfq"
                  alt="Cartaz oficial Dezembro Vermelho Reque SST"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
            </div>

            <div className="w-full md:w-1/2 space-y-4 text-center md:text-left">
              <div className="space-y-1.5">
                <h3 className="text-lg font-black text-slate-900">
                  Cartaz de Conscientização e Prevenção
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Arquivo pronto para impressão e divulgação nos espaços internos da empresa, reforçando a importância da informação, testagem e respeito.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="https://bitrix24public.com/reque.bitrix24.com.br/picture/dmqZCiioaQoWyVCroIYm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-xs sm:text-sm tracking-wide shadow-md hover:shadow-lg transition-all cursor-pointer"
                  id="download-cartaz-dezembro-btn"
                >
                  <Download className="h-4 w-4" />
                  <span>BAIXAR CARTAZ</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </a>
                <p className="text-[11px] text-slate-500 font-medium mt-2">
                  Material indicado para impressão em formato A3 ou A4 e compartilhamento interno.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. CUIDADOS IMPORTANTES PARA O RH */}
        <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-red-50 text-red-700 font-black text-sm flex items-center justify-center border border-red-200 shrink-0 tabular-nums">
              7
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Cuidados importantes para o RH
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Durante a campanha, a empresa deve observar alguns cuidados:
          </p>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-700">
            {[
              "Não solicitar que colaboradores informem se vivem com HIV.",
              "Não realizar atividades que exponham ou constranjam alguém.",
              "Não divulgar resultados de exames ou informações médicas.",
              "Não obrigar colaboradores a participar de dinâmicas ou testagens.",
              "Não associar HIV a grupos específicos de pessoas.",
              "Utilizar informações oficiais e atualizadas do Ministério da Saúde."
            ].map((care) => (
              <li
                key={care}
                className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-2.5"
              >
                <ShieldAlert className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                <span>{care}</span>
              </li>
            ))}
          </ul>

          <div className="p-4 rounded-2xl bg-rose-50/70 border border-red-100 text-sm text-slate-800 font-medium">
            A confidencialidade e o respeito devem ser prioridades. Informações sobre saúde são dados pessoais sensíveis protegidos pela <strong>LGPD</strong>.
          </div>
        </article>

        {/* 8. CHECKLIST DE CONFORMIDADE PARA O RH (INTERATIVO) */}
        <article className="p-6 sm:p-8 rounded-3xl bg-white border border-red-200 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-red-600 text-white font-black text-sm flex items-center justify-center shrink-0 tabular-nums">
                8
              </span>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Checklist de conformidade para o RH
                </h2>
                <p className="text-xs text-slate-500">
                  Controle de ações de conscientização realizadas ao longo do ano
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              <span className="text-xs font-black text-red-800 bg-red-50 border border-red-200 px-3 py-1.5 rounded-xl tabular-nums">
                {completedCount}/{CHECKLIST_ITEMS.length} concluídas
              </span>
              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={resetChecklist}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
                  title="Reiniciar checklist"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Limpar</span>
                </button>
              )}
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            Além da campanha de dezembro, é recomendável que o RH mantenha um controle das ações de conscientização realizadas ao longo do ano.
          </p>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-red-600 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="space-y-2">
            {CHECKLIST_ITEMS.map((item, idx) => {
              const isChecked = Boolean(checkedItems[idx]);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleChecklistItem(idx)}
                  aria-pressed={isChecked}
                  className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                    isChecked
                      ? "bg-rose-50/70 border-red-300 text-slate-900"
                      : "bg-slate-50 border-slate-200 hover:border-red-200 text-slate-700"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                      isChecked
                        ? "bg-red-600 border-red-600 text-white"
                        : "bg-white border-slate-300"
                    }`}
                  >
                    {isChecked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </span>
                  <span
                    className={`text-xs sm:text-sm font-medium ${
                      isChecked ? "line-through text-slate-500" : ""
                    }`}
                  >
                    {item}
                  </span>
                </button>
              );
            })}
          </div>
        </article>

        {/* RECOMENDAÇÃO PARA EMPRESAS ATENDIDAS PELA REQUE SST */}
        <section className="p-7 sm:p-10 rounded-3xl bg-slate-900 text-white space-y-6 relative overflow-hidden">
          <div className="relative z-10 space-y-5 max-w-3xl">
            <span className="text-[11px] font-extrabold text-red-300 uppercase tracking-widest block">
              Aplicação Corporativa · Reque SST
            </span>

            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Recomendação para empresas atendidas pela Reque SST
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Trabalhar o Dezembro Vermelho como uma campanha de saúde ocupacional estruturada permite entregar um conjunto prático de materiais que o RH consegue aplicar sem precisar desenvolver tudo internamente:
            </p>

            <ol className="space-y-2.5 text-sm text-slate-200">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-lg bg-red-600 text-white text-xs font-black flex items-center justify-center shrink-0 tabular-nums">
                  1
                </span>
                <span>
                  <strong className="text-white">Banner digital:</strong> para WhatsApp, TV corporativa e grupos internos.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-lg bg-red-600 text-white text-xs font-black flex items-center justify-center shrink-0 tabular-nums">
                  2
                </span>
                <span>
                  <strong className="text-white">Cartaz A3:</strong> para refeitório, mural e área de convivência.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-lg bg-red-600 text-white text-xs font-black flex items-center justify-center shrink-0 tabular-nums">
                  3
                </span>
                <span>
                  <strong className="text-white">Comunicado para colaboradores:</strong> explicando a campanha e os cuidados preventivos.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-lg bg-red-600 text-white text-xs font-black flex items-center justify-center shrink-0 tabular-nums">
                  4
                </span>
                <span>
                  <strong className="text-white">Dinâmica de 15 minutos:</strong> Mito ou Verdade.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-lg bg-red-600 text-white text-xs font-black flex items-center justify-center shrink-0 tabular-nums">
                  5
                </span>
                <span>
                  <strong className="text-white">Orientação ao RH:</strong> resumo das legislações e direitos trabalhistas.
                </span>
              </li>
            </ol>

            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-sm text-slate-200 leading-relaxed space-y-2">
              <p>
                A <strong className="text-white">Lei nº 15.377/2026</strong> abre oportunidade para ampliar esse trabalho para outras campanhas, como vacinação, HPV e prevenção dos cânceres — permitindo construir um calendário anual contínuo de conscientização, em vez de ações isoladas.
              </p>
              <p className="text-xs text-slate-400">
                <strong>Observação:</strong> este guia é informativo e não substitui a validação jurídica das políticas internas ou das regras previstas em convenções coletivas.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              {onRequestProposal && (
                <button
                  type="button"
                  onClick={() => onRequestProposal("Campanha Dezembro Vermelho para RH")}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <span>Solicitar Proposta para Dezembro Vermelho</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onBackToCatalog}
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-colors cursor-pointer"
              >
                Voltar ao Catálogo de Saúde
              </button>
            </div>
          </div>
        </section>

        {/* LEGISLAÇÃO E FONTES PARA CONSULTA (DISCRETO NO FINAL) */}
        <aside className="pt-4 border-t border-slate-200/90 space-y-3 text-xs text-slate-500">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Legislação e fontes para consulta
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1.5 text-[11px] leading-relaxed">
            {LEGISLATION_TABLE.map((row) => (
              <div key={row.law} className="flex flex-wrap items-baseline gap-1.5 py-0.5">
                <span className="font-semibold text-slate-700">{row.law}:</span>
                <span className="text-slate-500">{row.summary}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 text-[11px] text-slate-500">
            <span className="font-semibold">Fontes oficiais:</span>
            {OFFICIAL_SOURCES.map((source, idx) => (
              <React.Fragment key={source}>
                <span>{source}</span>
                {idx < OFFICIAL_SOURCES.length - 1 && (
                  <span aria-hidden="true" className="text-slate-300">·</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </aside>
      </main>

      {/* RODAPÉ INSTITUCIONAL */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-10 px-4 sm:px-6 md:px-12 text-xs">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <p className="text-white font-bold text-sm">Reque SST – Saúde e Segurança do Trabalho</p>
            <p className="text-slate-400 text-xs">
              Assessoria Técnica, Saúde Ocupacional e Programas Preventivos Corporativos
            </p>
          </div>
          <button
            type="button"
            onClick={onBackToCatalog}
            className="text-red-400 hover:text-red-300 font-bold cursor-pointer"
          >
            Voltar ao Catálogo Principal
          </button>
        </div>
      </footer>
    </div>
  );
}
