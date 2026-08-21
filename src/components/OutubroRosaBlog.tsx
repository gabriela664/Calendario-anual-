import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Share2,
  Calendar,
  Sparkles,
  Heart,
  MessageSquare,
  HelpCircle,
  Users,
  Shield,
  Ticket,
  CreditCard,
  Building2,
  Stethoscope,
  ChevronRight,
  ExternalLink,
  Send,
  Loader2,
  Bookmark,
  CheckCircle2,
  BookOpen,
  Coffee,
  CheckSquare,
  Smile,
  Flame,
  Lightbulb,
  ListTodo,
  ShieldCheck,
  Target
} from "lucide-react";

interface OutubroRosaBlogProps {
  onBackToCatalog: () => void;
  onRequestProposal: (topic?: string) => void;
}

export default function OutubroRosaBlog({
  onBackToCatalog,
  onRequestProposal,
}: OutubroRosaBlogProps) {
  // Lead Form State
  const [formData, setFormData] = React.useState({
    name: "",
    company: "",
    whatsapp: "",
    email: "",
    participantsCount: "",
    city: "",
    interest: "Palestra",
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [copySuccess, setCopySuccess] = React.useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elRect = el.getBoundingClientRect().top;
      const elPosition = elRect - bodyRect;
      window.scrollTo({
        top: elPosition - offset,
        behavior: "smooth",
      });
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: "Outubro Rosa nas empresas: como transformar uma campanha em experiência real | Reque SST",
          text: "Guia prático para RH com 8 ideias para tirar a campanha de saúde do óbvio e gerar cuidado de verdade.",
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2500);
    }
  };

  const handleWhatsAppSpecialist = () => {
    const message = encodeURIComponent(
      "Olá! Li o artigo sobre o Outubro Rosa nas Empresas e gostaria de conhecer as opções de palestras e ações de saúde da Reque SST para a minha equipe."
    );
    window.open(`https://wa.me/554230264999?text=${message}`, "_blank");
  };

  const handleSubmitLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.company || !formData.whatsapp) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Outubro Rosa nas empresas: como transformar uma campanha de calendário em uma experiência que gera cuidado de verdade",
    description: "Descubra o que é o Outubro Rosa, por que ele faz sentido no ambiente corporativo e 8 ideias detalhadas de dinâmicas para o RH fugir do óbvio.",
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
      "@id": typeof window !== "undefined" ? window.location.href : "https://requesst.com.br/blog/outubro-rosa-nas-empresas",
    },
  };

  return (
    <div className="min-h-screen bg-[#FAF9F8] text-slate-800 font-sans selection:bg-[#9D174D] selection:text-white" id="outubro-rosa-blog-page">
      {/* Inject Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* TOP STICKY BAR - BLOG EDITORIAL CLEAN */}
      <header className="h-16 bg-white/95 backdrop-blur-md border-b border-rose-100/90 sticky top-0 z-50 px-4 md:px-8 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToCatalog}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-rose-300 hover:bg-rose-50/50 text-slate-700 hover:text-rose-900 text-xs font-bold transition-all cursor-pointer"
            id="blog-back-to-catalog-top"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Voltar ao Catálogo de Saúde</span>
            <span className="sm:hidden">Voltar</span>
          </button>
          
          <div className="h-4 w-px bg-slate-200 hidden sm:block" />

          <span className="text-xs font-black text-rose-950 tracking-tight hidden md:inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
            Reque SST • Blog & Editorial de Saúde Corporativa
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-rose-50 text-slate-600 hover:text-rose-900 text-xs font-bold transition-all cursor-pointer relative"
            title="Compartilhar Artigo"
            id="share-article-btn"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Compartilhar</span>
            {copySuccess && (
              <span className="absolute -bottom-8 right-0 bg-slate-900 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-md whitespace-nowrap">
                Link copiado!
              </span>
            )}
          </button>

          <button
            onClick={() => scrollToSection("formulario-contato")}
            className="hidden sm:inline-flex text-xs font-bold text-rose-800 hover:text-rose-950 px-3 py-1.5 rounded-xl hover:bg-rose-50 transition-colors cursor-pointer"
          >
            Ir para o final
          </button>
        </div>
      </header>

      {/* HERO SECTION / PRIMEIRA DOBRA */}
      <section className="bg-gradient-to-b from-white via-[#FFF7F9] to-[#FAF9F8] border-b border-rose-100/80 pt-10 pb-12 px-4 sm:px-6 md:px-12">
        <div className="max-w-4xl mx-auto space-y-6">
          
          {/* Breadcrumbs & Category Badge */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100/80 text-rose-900 font-extrabold text-[11px] uppercase tracking-wider border border-rose-200">
              <Sparkles className="h-3 w-3 text-rose-600" />
              Conteúdo para RH e empresas | Outubro Rosa
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500 font-medium flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              8 min de leitura
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500 font-medium flex items-center gap-1">
              <BookOpen className="h-3.5 w-3.5 text-slate-400" />
              Guia Prático
            </span>
          </div>

          {/* H1 Title */}
          <h1 className="text-2xl sm:text-4xl md:text-[2.75rem] font-black text-slate-900 tracking-tight leading-[1.18]">
            Outubro Rosa nas empresas: como transformar uma campanha de calendário em uma experiência que gera cuidado de verdade
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-slate-600 font-medium leading-relaxed max-w-3xl">
            Mais do que usar rosa, uma campanha corporativa pode criar conversas, estimular o autocuidado e facilitar o acesso dos colaboradores à prevenção.
          </p>

          {/* Hero Editorial Photo */}
          <div className="pt-3">
            <div className="relative rounded-3xl overflow-hidden shadow-md border border-rose-100 bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1400&q=85"
                alt="Profissional em ambiente corporativo de saúde e liderança"
                className="w-full h-64 sm:h-80 md:h-[380px] object-cover object-center opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
                <div className="max-w-2xl space-y-1">
                  <span className="text-rose-300 text-[11px] font-black uppercase tracking-widest">
                    Artigo & Metodologia
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-slate-200 leading-snug">
                    Por Reque SST • Especialistas em Gestão de Saúde Ocupacional e Campanhas Preventivas
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ELEMENTO DE IMPACTO */}
      <section className="bg-slate-900 text-white py-12 px-4 sm:px-6 md:px-12 relative overflow-hidden border-y border-slate-800">
        <div className="absolute right-0 top-0 w-96 h-96 bg-rose-900/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-0 bottom-0 w-80 h-80 bg-rose-950/30 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center space-y-5 relative z-10">
          <blockquote className="text-xl sm:text-3xl md:text-4xl font-black text-rose-50 leading-snug tracking-tight">
            “Depois que o rosa sai das paredes, alguma coisa realmente mudou para quem trabalha ali?”
          </blockquote>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Uma campanha de saúde pode ser muito mais do que um calendário, um mural ou uma palestra. Ela pode ser uma oportunidade real de transformar informação em atitude.
          </p>
        </div>
      </section>

      {/* MAIN ARTICLE BODY */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-12">
        <main className="space-y-14">
            
            {/* NOVO: INTRODUÇÃO BREVE E CONTEXTUALIZAÇÃO DO OUTUBRO ROSA */}
            <section id="o-que-e-outubro-rosa" className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-black text-rose-700 uppercase tracking-widest block">
                  Contexto & Fundamentos
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  O que é o Outubro Rosa e por que levá-lo para as empresas?
                </h2>
              </div>

              <div className="space-y-4 text-base text-slate-700 leading-relaxed">
                <p>
                  Criado na década de 1990, o <strong>Outubro Rosa</strong> é um movimento internacional nascido com um objetivo claro: conscientizar a sociedade sobre o <strong>câncer de mama</strong> e, mais recentemente no Brasil, também sobre a prevenção do <strong>câncer de colo do útero</strong>.
                </p>
                
                <p>
                  A razão pela qual o tema ganha tanta força todos os anos é simples e científica: quando diagnosticado precocemente, as chances de cura do câncer de mama chegam a <strong>95%</strong>. No entanto, por falta de tempo, medo, desinformação ou simples rotina acelerada, milhares de mulheres postergam consultas e exames básicos de rotina, como a mamografia e o preventivo.
                </p>

                <div className="p-5 rounded-2xl bg-white border border-rose-200/80 shadow-xs space-y-2">
                  <h3 className="text-sm font-black text-rose-950 flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-rose-700" />
                    <span>Por que falar sobre isso no ambiente de trabalho?</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Passamos cerca de um terço do nosso dia dentro das empresas. O ambiente corporativo não é apenas um espaço de produção de resultados, mas também uma <strong>comunidade de convivência e apoio mútuo</strong>. Quando a empresa abre espaço para falar sobre saúde sem tabus, ela quebra a barreira da procrastinação, valida o autocuidado e cria uma rede de acolhimento que impacta diretamente a vida e as famílias dos colaboradores.
                  </p>
                </div>
              </div>
            </section>

            {/* O PROBLEMA DE FAZER UMA CAMPANHA QUE TODO MUNDO JÁ VIU */}
            <section id="problema-obvio" className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-black text-rose-700 uppercase tracking-widest block">
                  Reflexão Crítica
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  O problema de fazer uma campanha que todo mundo já viu
                </h2>
              </div>

              <div className="p-5 rounded-2xl bg-rose-50/70 border-l-4 border-rose-700 space-y-1 text-sm font-semibold text-rose-950 italic">
                <p>“Cuide da sua saúde.”</p>
                <p>“Faça seus exames.”</p>
                <p>“Previna-se.”</p>
                <p>“Outubro Rosa: mês de conscientização sobre o câncer de mama.”</p>
              </div>

              <div className="space-y-4 text-base text-slate-700 leading-relaxed">
                <p>
                  As mensagens são importantes. Mas, quando são repetidas todos os anos exatamente da mesma maneira, elas começam a passar despercebidas.
                </p>
                <p>
                  O colaborador lê, concorda e segue para a próxima tarefa.
                </p>
                <p className="font-semibold text-slate-900">
                  Por isso, talvez a pergunta não seja <em>“O que vamos falar no Outubro Rosa?”</em>, mas sim: <strong>“O que podemos fazer para que as pessoas parem por alguns minutos e realmente pensem sobre a própria saúde?”</strong>
                </p>
                <p>
                  É aí que entram as ações diferentes. Ações que provocam reflexão sem culpar, que convidam sem constranger e que oferecem caminhos práticos para transformar o cuidado em rotina.
                </p>
              </div>
            </section>

            {/* SEÇÃO: 8 IDEIAS DE AÇÕES APROFUNDADAS */}
            <section id="8-ideias-acoes" className="space-y-8">
              <div className="space-y-2">
                <span className="text-xs font-black text-rose-700 uppercase tracking-widest block">
                  Guia Prático para o RH
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  8 ideias para tirar o Outubro Rosa do óbvio
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Confira dinâmicas detalhadas e aplicáveis que qualquer equipe de RH ou SESMT pode estruturar para engajar de verdade os colaboradores:
                </p>
              </div>

              <div className="space-y-8">
                
                {/* AÇÃO 01: A Lista do "Depois" */}
                <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-5 relative">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-2xl bg-rose-100 text-rose-800 font-black text-sm flex items-center justify-center">
                        01
                      </span>
                      <h3 className="text-lg sm:text-xl font-black text-slate-900">
                        A Lista do “Depois”
                      </h3>
                    </div>
                    <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-200">
                      Dinâmica Anônima
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-2xl">
                      <span className="font-black text-rose-900 uppercase tracking-wider block text-[10px]">
                        O que é a dinâmica?
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        Uma experiência acolhedora com cartões anônimos para mapear os cuidados de saúde que as pessoas costumam procrastinar no dia a dia.
                      </p>
                    </div>

                    <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-2xl">
                      <span className="font-black text-rose-900 uppercase tracking-wider block text-[10px]">
                        Qual reflexão provoca?
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        Mostrar que adiar o autocuidado é um hábito comum e perigoso, trazendo a pergunta: <em>“Quantas coisas importantes da sua saúde estão na lista do depois?”</em>
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs text-slate-700">
                    <div className="space-y-1">
                      <h4 className="font-black text-slate-900">Como o RH pode colocar em prática:</h4>
                      <p className="leading-relaxed">
                        Disponibilize uma urna ou caixa discreta no refeitório, hall ou recepção (ou crie um formulário digital 100% anônimo) com a pergunta central: <strong>“Qual cuidado com a sua saúde você está sempre deixando para depois?”</strong>.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-black text-slate-900">O que precisa preparar:</h4>
                      <p className="leading-relaxed">
                        Cartões de papel estilizados (sem campo de identificação/nome) ou link de formulário online, uma urna decorada de forma sóbria e canetas no local.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-black text-slate-900">Como deixar mais interessante:</h4>
                      <p className="leading-relaxed">
                        No final da semana, o RH agrupa as respostas mais frequentes por temas (ex: sono, exame de mamografia, consulta ginecológica, atividade física) e monta um <strong>painel de conscientização</strong> com dados da própria empresa, mostrando que ninguém está sozinho e sugerindo passos práticos para tirar esses itens da lista de espera.
                      </p>
                    </div>
                  </div>
                </article>

                {/* AÇÃO 02: O Check-up da Rotina */}
                <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-2xl bg-rose-100 text-rose-800 font-black text-sm flex items-center justify-center">
                        02
                      </span>
                      <h3 className="text-lg sm:text-xl font-black text-slate-900">
                        O Check-up da Rotina
                      </h3>
                    </div>
                    <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-200">
                      Autoavaliação Pessoal
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-2xl">
                      <span className="font-black text-rose-900 uppercase tracking-wider block text-[10px]">
                        O que é a dinâmica?
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        Uma reflexão estritamente individual sobre hábitos e cuidados que estão sendo adiados. <strong>Não é um exame médico</strong>, mas um exercício de auto-observação.
                      </p>
                    </div>

                    <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-2xl">
                      <span className="font-black text-rose-900 uppercase tracking-wider block text-[10px]">
                        Qual reflexão provoca?
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        Fazer o colaborador enxergar com clareza se sua rotina diária está sufocando as necessidades biológicas e preventivas básicas do seu corpo.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs text-slate-700">
                    <div className="space-y-1">
                      <h4 className="font-black text-slate-900">Exemplos de perguntas para o roteiro:</h4>
                      <ul className="list-disc pl-4 space-y-1 text-slate-600">
                        <li>“Quando foi a última vez que você foi ao médico sem estar sentindo dor ou sintomas?”</li>
                        <li>“Seus exames de rotina (sangue, ginecológico, mamografia) estão em dia?”</li>
                        <li>“Como tem sido a qualidade do seu sono e a hidratação diária?”</li>
                        <li>“Você sabe qual foi o histórico de saúde das mulheres da sua família?”</li>
                      </ul>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-black text-slate-900">Como o RH coloca em prática:</h4>
                      <p className="leading-relaxed">
                        Entregar um cartão impresso elegante e dobrável ou enviar um PDF interativo individual. Deixe claro que <strong>as respostas são 100% particulares</strong> e não precisam ser devolvidas ao RH.
                      </p>
                    </div>
                  </div>
                </article>

                {/* AÇÃO 03: Perguntas que não cabem no café */}
                <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-2xl bg-rose-100 text-rose-800 font-black text-sm flex items-center justify-center">
                        03
                      </span>
                      <h3 className="text-lg sm:text-xl font-black text-slate-900">
                        Perguntas que não cabem no café
                      </h3>
                    </div>
                    <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-200">
                      Segurança Psicológica
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-2xl">
                      <span className="font-black text-rose-900 uppercase tracking-wider block text-[10px]">
                        O que é a dinâmica?
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        Um canal confidencial e anônimo para envio de dúvidas reais sobre saúde da mulher, sintomas, mitos e exames que os colaboradores teriam vergonha de fazer em público.
                      </p>
                    </div>

                    <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-2xl">
                      <span className="font-black text-rose-900 uppercase tracking-wider block text-[10px]">
                        Por que o anonimato é essencial?
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        Muitas pessoas deixam de tirar dúvidas por vergonha de parecerem desinformadas diante de colegas ou chefias. O anonimato destrava perguntas sinceras.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs text-slate-700">
                    <div className="space-y-1">
                      <h4 className="font-black text-slate-900">Como colocar em prática:</h4>
                      <p className="leading-relaxed">
                        Abra o canal de perguntas na primeira quinzena do mês. Em seguida, convide um profissional de saúde (médico do trabalho, enfermeiro ou especialista) para responder a essas dúvidas durante uma conversa descontraída ou em cartazes informativos semanais.
                      </p>
                    </div>
                  </div>
                </article>

                {/* AÇÃO 04: 15 minutos que não são sobre trabalho */}
                <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-2xl bg-rose-100 text-rose-800 font-black text-sm flex items-center justify-center">
                        04
                      </span>
                      <h3 className="text-lg sm:text-xl font-black text-slate-900">
                        15 minutos que não são sobre trabalho
                      </h3>
                    </div>
                    <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-200">
                      Pausa Ativa & Acolhimento
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-2xl">
                      <span className="font-black text-rose-900 uppercase tracking-wider block text-[10px]">
                        O que é a dinâmica?
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        Pequenas pausas estruturadas e autorizadas durante o expediente para desacelerar, respirar e falar de bem-estar, sem a rigidez de uma palestra longa.
                      </p>
                    </div>

                    <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-2xl">
                      <span className="font-black text-rose-900 uppercase tracking-wider block text-[10px]">
                        Qual reflexão provoca?
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        Mostrar que cuidar da saúde precisa ter espaço na agenda de trabalho e que a empresa apoia o equilíbrio da equipe.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs text-slate-700">
                    <div className="space-y-1">
                      <h4 className="font-black text-slate-900">Exemplos práticos de como conduzir:</h4>
                      <p className="leading-relaxed">
                        Combine previamente com os gestores para que toda a equipe pause 15 minutos em determinado dia. Sirva um chá ou café especial acompanhado de uma reflexão guiada de 5 minutos sobre autocuidado e uma conversa aberta sobre como organizar a agenda para fazer exames de rotina.
                      </p>
                    </div>
                  </div>
                </article>

                {/* AÇÃO 05: Desafio "Faça por você" */}
                <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-2xl bg-rose-100 text-rose-800 font-black text-sm flex items-center justify-center">
                        05
                      </span>
                      <h3 className="text-lg sm:text-xl font-black text-slate-900">
                        Desafio “Faça por você” (Jornada de 5 Dias)
                      </h3>
                    </div>
                    <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-200">
                      Engajamento Contínuo
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-2xl">
                      <span className="font-black text-rose-900 uppercase tracking-wider block text-[10px]">
                        O que é a dinâmica?
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        Uma jornada prática de 5 dias com microatitudes de prevenção disparadas pelos canais internos da empresa (WhatsApp, e-mail, intranet ou mural).
                      </p>
                    </div>

                    <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-2xl">
                      <span className="font-black text-rose-900 uppercase tracking-wider block text-[10px]">
                        Qual reflexão provoca?
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        Transformar a ideia genérica de "prevenção" em passos pequenos, tangíveis e fáceis de executar ao longo de uma semana.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs text-slate-700">
                    <h4 className="font-black text-slate-900">Roteiro dos 5 dias sugerido para envio:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 pt-1">
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                        <span className="font-black text-rose-800 text-[10px]">Dia 1</span>
                        <p className="text-[11px] font-bold text-slate-800">Agendar um cuidado pendente</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                        <span className="font-black text-rose-800 text-[10px]">Dia 2</span>
                        <p className="text-[11px] font-bold text-slate-800">Conversar com a família sobre exames</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                        <span className="font-black text-rose-800 text-[10px]">Dia 3</span>
                        <p className="text-[11px] font-bold text-slate-800">Pausa para observar o corpo e mente</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                        <span className="font-black text-rose-800 text-[10px]">Dia 4</span>
                        <p className="text-[11px] font-bold text-slate-800">Compartilhar informação confiável</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                        <span className="font-black text-rose-800 text-[10px]">Dia 5</span>
                        <p className="text-[11px] font-bold text-slate-800">Escolher um hábito pós-outubro</p>
                      </div>
                    </div>
                  </div>
                </article>

                {/* AÇÃO 06: O Outubro Rosa que não fala só com mulheres */}
                <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-2xl bg-rose-100 text-rose-800 font-black text-sm flex items-center justify-center">
                        06
                      </span>
                      <h3 className="text-lg sm:text-xl font-black text-slate-900">
                        O Outubro Rosa que não fala só com mulheres
                      </h3>
                    </div>
                    <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-200">
                      Rede de Apoio
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-2xl">
                      <span className="font-black text-rose-900 uppercase tracking-wider block text-[10px]">
                        O que é a dinâmica?
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        Uma abordagem inclusiva que mobiliza maridos, pais, filhos, irmãos e colegas de trabalho como agentes ativos e multiplicadores da rede de cuidado.
                      </p>
                    </div>

                    <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-2xl">
                      <span className="font-black text-rose-900 uppercase tracking-wider block text-[10px]">
                        Qual reflexão provoca?
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        A prevenção não é uma responsabilidade solitária: quem ama também incentiva, apoia e ajuda a viabilizar o tempo para os exames.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs text-slate-700">
                    <div className="space-y-1">
                      <h4 className="font-black text-slate-900">Como aplicar:</h4>
                      <p className="leading-relaxed">
                        Crie uma comunicação direcionada aos homens da empresa com a pergunta: <strong>“Como você pode ajudar as mulheres importantes da sua vida a não deixarem a saúde para depois?”</strong>. Mostre que incentivar a esposa, mãe ou colega a marcar a mamografia é um ato direto de carinho e responsabilidade.
                      </p>
                    </div>
                  </div>
                </article>

                {/* AÇÃO 07: Troque o brinde pela experiência */}
                <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-2xl bg-rose-100 text-rose-800 font-black text-sm flex items-center justify-center">
                        07
                      </span>
                      <h3 className="text-lg sm:text-xl font-black text-slate-900">
                        Troque o brinde pela experiência
                      </h3>
                    </div>
                    <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-200">
                      Impacto Real
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-2xl">
                      <span className="font-black text-rose-900 uppercase tracking-wider block text-[10px]">
                        A provocação:
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        <strong>“O que vai fazer o colaborador lembrar dessa campanha daqui a três meses?”</strong> Um chaveiro esquecido na gaveta ou uma conversa sincera sobre saúde?
                      </p>
                    </div>

                    <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-2xl">
                      <span className="font-black text-rose-900 uppercase tracking-wider block text-[10px]">
                        O que fazer no lugar:
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        Redirecionar o orçamento de brindes plásticos para momentos que geram valor: uma triagem rápida, uma dinâmica bem conduzida ou facilidades para exames.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs text-slate-700">
                    <div className="space-y-1">
                      <h4 className="font-black text-slate-900">Como estruturar:</h4>
                      <p className="leading-relaxed">
                        Em vez de encomendar lembrancinhas descartáveis, invista em um café especial com roda de conversa, uma sessão de bioimpedância ou na disponibilização de cupons de exames preventivos para o time.
                      </p>
                    </div>
                  </div>
                </article>

                {/* AÇÃO 08: O mural que continua depois de outubro */}
                <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-2xl bg-rose-100 text-rose-800 font-black text-sm flex items-center justify-center">
                        08
                      </span>
                      <h3 className="text-lg sm:text-xl font-black text-slate-900">
                        O mural que continua depois de outubro
                      </h3>
                    </div>
                    <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-200">
                      Continuidade & Calendário
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-2xl">
                      <span className="font-black text-rose-900 uppercase tracking-wider block text-[10px]">
                        O que é a dinâmica?
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        Um painel de compromissos que conecta o encerramento do Outubro Rosa com o <strong>Novembro Azul</strong> e com a rotina de saúde dos meses seguintes.
                      </p>
                    </div>

                    <div className="space-y-1.5 p-3.5 bg-slate-50 rounded-2xl">
                      <span className="font-black text-rose-900 uppercase tracking-wider block text-[10px]">
                        Qual reflexão provoca?
                      </span>
                      <p className="text-slate-600 leading-relaxed">
                        A saúde não se encerra no dia 31 de outubro. Prevenção é uma atitude contínua de 365 dias por ano.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs text-slate-700">
                    <div className="space-y-1">
                      <h4 className="font-black text-slate-900">Como colocar em prática:</h4>
                      <p className="leading-relaxed">
                        Peça para cada colaborador colar no mural um compromisso simples de saúde para o restante do ano (ex: <em>"Fazer meu exame de sangue em novembro"</em>, <em>"Caminhar 3x por semana"</em>). Ao virar o mês para o Novembro Azul, o mural é reaproveitado para integrar toda a equipe.
                      </p>
                    </div>
                  </div>
                </article>

              </div>
            </section>

            {/* NOVA SEÇÃO DE REFLEXÃO: VOCÊ NÃO PRECISA FAZER TUDO */}
            <section id="voce-nao-precisa-fazer-tudo" className="space-y-6">
              <div className="p-8 sm:p-10 rounded-3xl bg-white border-2 border-rose-200/90 shadow-sm space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-black text-rose-800 uppercase tracking-widest block">
                    Equilíbrio & Estratégia
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    Você não precisa fazer tudo
                  </h2>
                </div>

                <div className="space-y-4 text-base text-slate-700 leading-relaxed">
                  <p>
                    Ao ler uma lista com tantas ideias, é natural que um profissional de RH sinta a tentação de querer aplicar todas de uma vez. Mas o segredo de uma campanha marcante não está na quantidade de iniciativas, e sim na <strong>consistência e no propósito</strong> de cada escolha.
                  </p>
                  
                  <p>
                    Para a maioria das empresas, uma campanha excelente pode ser composta por uma combinação equilibrada e simples:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                    <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/60 flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-rose-700 shrink-0 mt-0.5" />
                      <span className="font-bold text-rose-950">Uma boa conversa ou palestra que desperte interesse real</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/60 flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-rose-700 shrink-0 mt-0.5" />
                      <span className="font-bold text-rose-950">Uma dinâmica leve e participativa para quebrar o gelo</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/60 flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-rose-700 shrink-0 mt-0.5" />
                      <span className="font-bold text-rose-950">Uma oportunidade prática de acesso e realização de exames</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/60 flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-rose-700 shrink-0 mt-0.5" />
                      <span className="font-bold text-rose-950">Uma reflexão genuína que continue viva depois de outubro</span>
                    </div>
                  </div>

                  <p className="pt-2 text-sm text-slate-600 italic">
                    O mais importante é que a ação faça sentido para a cultura da sua empresa, e não que pareça apenas uma obrigação de calendário cumprida às pressas.
                  </p>
                </div>
              </div>
            </section>

            {/* SEÇÃO REDUZIDA: QUANDO A INFORMAÇÃO PRECISA VIRAR ACESSO */}
            <section id="informacao-vira-acesso" className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-black text-rose-700 uppercase tracking-widest block">
                  Acesso & Viabilidade
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Quando a informação precisa virar acesso
                </h2>
              </div>

              <div className="space-y-4 text-base text-slate-700 leading-relaxed">
                <p>
                  Falar sobre prevenção e autocuidado é fundamental. No entanto, muitas vezes o colaborador sai de uma palestra consciente e motivado, mas esbarra em barreiras práticas do dia a dia: custos de exames particulares, burocracia ou falta de tempo para agendamentos.
                </p>

                <p>
                  É nesse ponto que a organização pode atuar como facilitadora. Por meio de parcerias especializadas em Saúde e Segurança do Trabalho, a <strong>Reque SST</strong> disponibiliza para as empresas <strong>cupons especiais de desconto para exames e check-ups preventivos, sem nenhum custo para a empresa</strong>. Os colaboradores utilizam os vouchers diretamente nas redes de diagnóstico com condições acessíveis.
                </p>

                <p>
                  Outra alternativa adotada por diversas organizações é oferecer determinados exames diretamente como benefício corporativo, podendo contar com coparticipação ou eventual desconto em folha de pagamento, conforme a política interna de benefícios adotada pela organização e os procedimentos aplicáveis.
                </p>

                <div className="p-6 rounded-2xl bg-[#FFF5F8] border border-rose-200 text-rose-950 space-y-2">
                  <span className="text-xs font-black uppercase tracking-wider text-rose-800 block">
                    Em resumo
                  </span>
                  <p className="text-sm font-semibold leading-relaxed">
                    Mais do que apenas dizer <em>“faça seus exames”</em>, a empresa cria as pontes para que o colaborador consiga efetivamente cuidar de si.
                  </p>
                </div>
              </div>
            </section>

            {/* FRASE DE IMPACTO MINIMALISTA */}
            <section className="py-10 px-6 sm:px-8 rounded-3xl bg-white border-2 border-rose-200/80 text-center space-y-2 shadow-xs">
              <span className="text-xs font-extrabold text-rose-700 uppercase tracking-widest block">
                Princípio Editorial
              </span>
              <p className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 max-w-2xl mx-auto leading-snug">
                “Informação é importante. Acesso transforma informação em atitude.”
              </p>
            </section>

            {/* SEÇÃO FINAL EDITORIAL */}
            <section id="campanha-permanente" className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                O Outubro Rosa pode ser muito mais do que “usar rosa”
              </h2>

              <div className="space-y-4 text-base text-slate-700 leading-relaxed">
                <p>
                  No final, talvez essa seja a principal reflexão para empresas, gestores e profissionais de Recursos Humanos.
                </p>
                <p>
                  Uma campanha não precisa ser lembrada pela quantidade de balões, camisetas ou brindes na recepção.
                </p>
                <p>
                  Ela pode ser lembrada por uma conversa sincera que quebrou um silêncio de anos.
                </p>
                <p>
                  Por uma pergunta que fez alguém finalmente olhar para os próprios hábitos.
                </p>
                <p>
                  Por um exame preventivo que alguém finalmente marcou e realizou.
                </p>
                <p>
                  Por uma informação de saúde que chegou até a mãe, filha ou esposa de um colaborador.
                </p>
                <p>
                  Ou simplesmente pela sensação reconfortante de que, naquele mês, alguém dentro da empresa lembrou:
                </p>
                
                <div className="p-6 rounded-2xl bg-gradient-to-r from-rose-900 to-rose-950 text-white text-center shadow-sm">
                  <span className="text-xs font-bold text-rose-200 uppercase tracking-widest block mb-1">
                    A mensagem que permanece
                  </span>
                  <p className="text-2xl sm:text-3xl font-black tracking-tight">
                    “Minha saúde também importa.”
                  </p>
                </div>
              </div>
            </section>

            {/* CTA COMERCIAL DISCRETO APENAS NO FINAL */}
            <section id="formulario-contato" className="space-y-6 pt-6">
              
              {/* CTA Header Card Discreto */}
              <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white shadow-lg space-y-5 border border-slate-800">
                <div className="space-y-2">
                  <span className="px-3 py-1 rounded-full bg-rose-950 text-rose-300 text-[10px] font-black uppercase tracking-wider border border-rose-800/60">
                    Apoio Especializado
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                    Quer levar uma ação diferente para sua empresa?
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                    Conte com a Reque SST para estruturar campanhas, palestras, dinâmicas e ações de saúde para seus colaboradores.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={onBackToCatalog}
                    className="px-6 py-3.5 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-black uppercase tracking-wider transition-all shadow-sm cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Conheça nossas ações</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={handleWhatsAppSpecialist}
                    className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Falar com um Especialista</span>
                  </button>
                </div>
              </div>

              {/* BOX DE LEAD / CONTATO DISCRETO */}
              <div id="lead-form-box" className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-rose-700 uppercase tracking-widest block">
                    Planejamento Personalizado
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                    Vamos pensar em uma ação para a sua empresa?
                  </h3>
                  <p className="text-xs text-slate-500">
                    Preencha as informações abaixo e receba um direcionamento customizado para a sua equipe:
                  </p>
                </div>

                {isSubmitted ? (
                  <div className="p-8 rounded-2xl bg-rose-50 border border-rose-200 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-rose-700 text-white flex items-center justify-center mx-auto">
                      <Check className="h-6 w-6 stroke-[3]" />
                    </div>
                    <h4 className="text-lg font-black text-slate-900">Solicitação Recebida com Sucesso!</h4>
                    <p className="text-xs text-slate-600 max-w-md mx-auto">
                      Muito obrigado, <strong>{formData.name}</strong>. Nossa equipe técnica da Reque SST entrará em contato com a proposta para a <strong>{formData.company}</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="text-xs font-bold text-rose-700 hover:underline pt-2 cursor-pointer block mx-auto"
                    >
                      Enviar outra mensagem
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitLead} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Seu Nome *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Ex: Mariana Silva"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Empresa *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Nome da sua empresa"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          WhatsApp / Telefone *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.whatsapp}
                          onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                          placeholder="(00) 00000-0000"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          E-mail Corporativo
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="seu.nome@empresa.com.br"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          N° de Colaboradores
                        </label>
                        <input
                          type="text"
                          value={formData.participantsCount}
                          onChange={(e) => setFormData({ ...formData, participantsCount: e.target.value })}
                          placeholder="Ex: 50 a 100 colaboradores"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Cidade / Estado
                        </label>
                        <input
                          type="text"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          placeholder="Ex: Ponta Grossa - PR"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none bg-slate-50 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        O que você procura?
                      </label>
                      <select
                        value={formData.interest}
                        onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none bg-slate-50 focus:bg-white font-medium"
                      >
                        <option value="Palestra">Palestra de Conscientização</option>
                        <option value="Dinâmica">Dinâmica de Saúde / Autocuidado</option>
                        <option value="Campanha de saúde">Campanha Completa de Saúde</option>
                        <option value="Exames/check-up">Exames / Check-up Preventivo</option>
                        <option value="Cupons de desconto">Cupons de Desconto para Exames</option>
                        <option value="Ainda não sei">Ainda não sei (Quero orientação)</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-xl bg-rose-700 hover:bg-rose-800 text-white font-black text-xs uppercase tracking-wider transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Enviando solicitação...</span>
                        </>
                      ) : (
                        <>
                          <span>Quero receber mais informações</span>
                          <Send className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

            </section>

          </main>
      </div>

      {/* FOOTER EDITORIAL */}
      <footer className="bg-slate-900 text-slate-400 py-10 px-4 sm:px-6 md:px-12 border-t border-slate-800 mt-16 text-xs">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <span className="text-white font-black text-sm block">Reque SST • Saúde e Segurança do Trabalho</span>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Transformando conformidade legal em cultura real de prevenção e cuidado.
            </p>
          </div>
          <button
            onClick={onBackToCatalog}
            className="text-xs text-rose-400 hover:text-rose-300 font-bold hover:underline cursor-pointer flex items-center gap-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Voltar ao Catálogo Anual de Saúde</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
