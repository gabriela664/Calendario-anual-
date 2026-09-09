import * as React from "react";
import {
  ArrowLeft,
  Share2,
  Clock,
  BookOpen,
  Sparkles,
  HelpCircle,
  MessageSquare,
  FileCheck2,
  Gift,
  HeartHandshake,
  CalendarDays,
  Search,
  Infinity,
  CheckCircle2,
  CalendarCheck2,
  ArrowRight,
  ShieldAlert,
  Flame,
  Building2
} from "lucide-react";

interface NovembroAzulBlogProps {
  onBackToCatalog: () => void;
}

export default function NovembroAzulBlog({
  onBackToCatalog,
}: NovembroAzulBlogProps) {
  const [copySuccess, setCopySuccess] = React.useState(false);

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: "Novembro Azul nas empresas: 8 ações para mostrar que o cuidado não termina em novembro | Reque SST",
          text: "Confira 8 ações práticas para transformar o Novembro Azul em um cuidado contínuo com a saúde masculina no trabalho.",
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
    headline: "Novembro Azul nas empresas: 8 ações para mostrar que o cuidado não termina em novembro",
    description:
      "Descubra 8 ações práticas para empresas promoverem a saúde masculina e a conscientização preventiva de forma contínua durante todo o ano.",
    keywords: [
      "Novembro Azul nas empresas",
      "saúde do homem no trabalho",
      "ações Novembro Azul",
      "prevenção câncer de próstata",
      "saúde masculina corporativa",
      "campanhas preventivas RH",
      "Reque SST"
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
    image: "https://reque.bitrix24.com.br/docs/pub/58ce318134834840af644fc908e03eeb/showFile?token=8ybgyaj8zd6u",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        typeof window !== "undefined"
          ? window.location.href
          : "https://requesst.com.br/blog/novembro-azul-nas-empresas",
    },
  };

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans selection:bg-blue-500 selection:text-white"
      id="novembro-azul-blog-page"
    >
      {/* Inject Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* TOP STICKY BAR */}
      <header className="h-16 bg-white/95 backdrop-blur-md border-b border-blue-100 sticky top-0 z-50 px-4 md:px-8 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToCatalog}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/70 text-slate-700 hover:text-blue-950 text-xs font-bold transition-all cursor-pointer"
            id="novembro-back-to-catalog-top"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Voltar ao Catálogo de Saúde</span>
            <span className="sm:hidden">Voltar</span>
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-blue-50 text-slate-600 hover:text-blue-950 text-xs font-bold transition-all cursor-pointer relative"
            title="Compartilhar Artigo"
            id="share-novembro-article-btn"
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

      {/* HERO SECTION / CABEÇALHO COM IMAGEM DE CAPA DE FUNDO E ESCRITAS SOBREPOSTAS */}
      <section className="bg-gradient-to-b from-white via-blue-50/40 to-[#F8FAFC] border-b border-blue-100 pt-5 pb-8 px-4 sm:px-6 md:px-12">
        <div className="max-w-4xl mx-auto space-y-4">
          
          {/* Categorias & Badges */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-900 font-extrabold text-[11px] uppercase tracking-wider border border-blue-200">
              <Sparkles className="h-3 w-3 text-blue-700" />
              Gestão de Saúde Masculina & RH
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500 font-medium flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              5 min de leitura
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500 font-medium flex items-center gap-1">
              <BookOpen className="h-3.5 w-3.5 text-slate-400" />
              Guia Prático para Empresas
            </span>
          </div>

          {/* CAPA DE FUNDO COM AS ESCRITAS SOBREPOSTAS */}
          <div className="pt-1">
            <div className="relative rounded-3xl overflow-hidden shadow-md border border-blue-200/80 bg-slate-950 min-h-[340px] sm:min-h-[400px] md:min-h-[440px] flex items-center justify-start">
              {/* Imagem de Fundo */}
              <img
                src="https://reque.bitrix24.com.br/docs/pub/58ce318134834840af644fc908e03eeb/showFile?token=8ybgyaj8zd6u"
                alt="Novembro Azul nas empresas - Reque SST"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              
              {/* Gradiente de proteção para legibilidade do texto */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-slate-950/30 sm:to-transparent" />

              {/* Escritas Sobrepostas */}
              <div className="relative z-10 p-6 sm:p-10 md:p-12 max-w-2xl space-y-3.5 text-white">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/25 border border-blue-400/40 text-blue-200 text-[10px] sm:text-xs font-black uppercase tracking-wider backdrop-blur-xs">
                  Novembro Azul 2026 • Reque SST
                </div>

                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] font-black text-white tracking-tight leading-[1.18] drop-shadow-sm">
                  Novembro Azul nas empresas: 8 ações para mostrar que o cuidado não termina em novembro
                </h1>

                <p className="text-xs sm:text-sm md:text-base text-blue-100 font-medium leading-relaxed max-w-xl">
                  Mais do que usar azul, uma campanha corporativa pode criar conversas reais, estimular o autocuidado masculino e facilitar o acesso dos colaboradores à prevenção contínua.
                </p>

                <p className="text-xs text-slate-300 font-semibold pt-1">
                  Por Reque SST
                </p>
              </div>
            </div>
          </div>

          {/* BLOCO DE PROVOCAÇÃO E ABERTURA */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-blue-200/80 shadow-xs space-y-4">
            <div className="space-y-3">
              <p className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                Todo novembro, o azul aparece nas empresas.
                <br />
                <span className="text-blue-700">Mas, quando dezembro chega, o que fica?</span>
              </p>

              <div className="flex flex-wrap gap-2 text-xs sm:text-sm font-semibold text-slate-600">
                <span className="px-3 py-1 bg-slate-100 rounded-lg">Uma foto da equipe?</span>
                <span className="px-3 py-1 bg-slate-100 rounded-lg">Uma palestra?</span>
                <span className="px-3 py-1 bg-slate-100 rounded-lg">Um mural?</span>
              </div>

              <p className="text-sm sm:text-base font-bold text-slate-800">
                Ou o colaborador realmente percebeu que a empresa se importa com a saúde dele?
              </p>
            </div>

            <div className="h-px bg-slate-100 my-3" />

            <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              <p>
                O Novembro Azul pode ser o ponto de partida para falar sobre saúde masculina, prevenção e autocuidado, mas a campanha ganha outro significado quando a empresa consegue transformar conscientização em atitudes que continuam ao longo do ano.
              </p>
              <p>
                E não é preciso criar uma grande programação.
              </p>
              <p className="text-slate-800 font-medium bg-blue-50/70 p-3 rounded-2xl border border-blue-100">
                Às vezes, uma pergunta feita no momento certo, uma informação confiável ou uma facilidade para realizar um exame pode ter muito mais impacto do que uma ação cheia de decoração.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTEÚDO PRINCIPAL - AS 8 AÇÕES */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-12 space-y-12">

        <div className="space-y-2">
          <span className="text-xs font-black text-blue-700 uppercase tracking-widest block">
            Ações Práticas & Estratégicas
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            8 formas de promover saúde masculina de verdade na sua empresa
          </h2>
        </div>

        {/* LISTA DAS 8 AÇÕES */}
        <div className="space-y-8">
          
          {/* AÇÃO 1 */}
          <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-all space-y-4">
            <div className="flex items-start gap-4">
              <span className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-900 font-black text-sm flex items-center justify-center shrink-0 border border-blue-200">
                1
              </span>
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                  Comece perguntando: “O que você está deixando para depois?”
                </h3>
              </div>
            </div>

            <div className="space-y-3.5 text-sm sm:text-base text-slate-600 leading-relaxed pl-0 sm:pl-14">
              <p>
                Em vez de começar a campanha falando sobre doenças, comece falando sobre adiamentos.
              </p>
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 text-slate-800">
                <p className="text-xs font-bold text-blue-900 uppercase tracking-wider mb-1">Sugestão prática:</p>
                <p className="italic font-medium">
                  Crie uma ação anônima com cartões ou um formulário perguntando:
                  <br />
                  <strong className="text-slate-950 font-bold">“Qual cuidado com a sua saúde você sabe que precisa ter, mas continua deixando para depois?”</strong>
                </p>
              </div>
              <p>
                As respostas podem ser reunidas pelo RH e apresentadas de forma anônima.
              </p>
              <p>
                O interessante é que provavelmente vão aparecer respostas muito diferentes: consulta, exame, alimentação, sono, atividade física, saúde mental...
              </p>
              <p>
                A empresa pode usar essas respostas para construir as próximas ações.
              </p>

              <div className="pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-blue-950 uppercase tracking-wide">Por que essa ideia é interessante?</p>
                <p className="text-sm text-slate-700 font-medium mt-1">
                  Porque o colaborador não recebe uma ordem. Ele é convidado a pensar sobre algo que já sabe que precisa fazer.
                </p>
              </div>
            </div>
          </article>

          {/* AÇÃO 2 */}
          <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-all space-y-4">
            <div className="flex items-start gap-4">
              <span className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-900 font-black text-sm flex items-center justify-center shrink-0 border border-blue-200">
                2
              </span>
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                  Faça uma conversa que comece pelas dúvidas dos colaboradores
                </h3>
              </div>
            </div>

            <div className="space-y-3.5 text-sm sm:text-base text-slate-600 leading-relaxed pl-0 sm:pl-14">
              <p>
                Em vez de contratar uma palestra pronta sobre Novembro Azul, faça o contrário.
              </p>
              <p className="font-semibold text-slate-800">
                Primeiro pergunte. Depois converse.
              </p>
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 text-slate-800">
                <p className="text-xs font-bold text-blue-900 uppercase tracking-wider mb-1">Dinâmica de escuta:</p>
                <p className="italic font-medium">
                  Durante alguns dias, deixe disponível uma caixa ou formulário anônimo:
                  <br />
                  <strong className="text-slate-950 font-bold">“O que você gostaria de perguntar sobre saúde masculina, mas nunca perguntou?”</strong>
                </p>
              </div>
              <p>
                Depois, leve as perguntas para um profissional da saúde.
              </p>
              <p>
                Isso muda completamente a dinâmica. A conversa deixa de ser uma palestra genérica e passa a responder às dúvidas que realmente existem dentro daquela empresa.
              </p>
              <p className="text-xs sm:text-sm font-medium text-slate-700">
                E o anonimato é importante: ninguém precisa se expor diante dos colegas para participar.
              </p>
            </div>
          </article>

          {/* AÇÃO 3 */}
          <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-all space-y-4">
            <div className="flex items-start gap-4">
              <span className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-900 font-black text-sm flex items-center justify-center shrink-0 border border-blue-200">
                3
              </span>
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                  Crie um “compromisso comigo”
                </h3>
              </div>
            </div>

            <div className="space-y-3.5 text-sm sm:text-base text-slate-600 leading-relaxed pl-0 sm:pl-14">
              <p>
                Essa ação pode ser simples, mas muito significativa.
              </p>
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 text-slate-800">
                <p className="text-xs font-bold text-blue-900 uppercase tracking-wider mb-1">Cartão de compromisso pessoal:</p>
                <p className="italic font-medium">
                  No final de uma palestra ou atividade, entregue um cartão:
                  <br />
                  <strong className="text-slate-950 font-bold">“Neste Novembro Azul, uma coisa que eu vou fazer pela minha saúde é...”</strong>
                </p>
              </div>
              <p>
                Cada colaborador completa a frase. Não precisa entregar para o RH. Pode levar para casa.
              </p>
              <p>
                A intenção não é controlar se a pessoa cumpriu. É transformar uma mensagem abstrata — <span className="italic font-medium">“cuide da sua saúde”</span> — em uma decisão pessoal.
              </p>
            </div>
          </article>

          {/* AÇÃO 4 */}
          <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-all space-y-4">
            <div className="flex items-start gap-4">
              <span className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-900 font-black text-sm flex items-center justify-center shrink-0 border border-blue-200">
                4
              </span>
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                  Troque o brinde por uma oportunidade de cuidado
                </h3>
              </div>
            </div>

            <div className="space-y-3.5 text-sm sm:text-base text-slate-600 leading-relaxed pl-0 sm:pl-14">
              <p>
                Nem toda campanha precisa terminar com uma camiseta azul ou uma caneca. Que tal oferecer algo que tenha utilidade depois da campanha?
              </p>
              <p>
                A empresa pode criar, por exemplo, uma ação para facilitar o acesso a exames e check-ups, disponibilizando condições especiais aos colaboradores.
              </p>
              <p>
                Uma possibilidade são cupons de desconto para exames, que podem ser oferecidos pela empresa como uma ação de incentivo à prevenção.
              </p>
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-950">
                <p className="font-semibold">
                  No caso da Reque, esses cupons podem ser disponibilizados sem custo para a empresa.
                </p>
              </div>
              <p>
                Assim, o Novembro Azul deixa de ser apenas uma conversa sobre prevenção e passa a criar uma possibilidade concreta de cuidado.
              </p>
            </div>
          </article>

          {/* AÇÃO 5 */}
          <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-all space-y-4">
            <div className="flex items-start gap-4">
              <span className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-900 font-black text-sm flex items-center justify-center shrink-0 border border-blue-200">
                5
              </span>
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                  Crie uma ação que envolva a família
                </h3>
              </div>
            </div>

            <div className="space-y-3.5 text-sm sm:text-base text-slate-600 leading-relaxed pl-0 sm:pl-14">
              <p>
                Saúde não fica dentro da empresa quando o expediente termina.
              </p>
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 text-slate-800">
                <p className="text-xs font-bold text-blue-900 uppercase tracking-wider mb-1">Mensagem para levar para casa:</p>
                <p className="italic font-medium">
                  “Quem é o homem da sua família que vive cuidando de todo mundo e esquece de cuidar de si?”
                </p>
              </div>
              <p>
                A campanha pode incentivar que ele compartilhe a mensagem com pai, irmão, marido, filho ou amigo.
              </p>
              <p className="text-sm font-medium text-slate-700">
                É uma maneira simples de fazer a conscientização ultrapassar os limites da empresa.
              </p>
            </div>
          </article>

          {/* AÇÃO 6 */}
          <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-all space-y-4">
            <div className="flex items-start gap-4">
              <span className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-900 font-black text-sm flex items-center justify-center shrink-0 border border-blue-200">
                6
              </span>
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                  Faça um “desafio do cuidado” — mas sem competição
                </h3>
              </div>
            </div>

            <div className="space-y-3.5 text-sm sm:text-base text-slate-600 leading-relaxed pl-0 sm:pl-14">
              <p>
                Em vez de criar uma competição de passos, exercícios ou hábitos, proponha pequenas atitudes durante uma semana:
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 pt-1">
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/90 text-center sm:text-left">
                  <span className="text-[10px] font-black text-blue-700 uppercase block mb-1">Dia 1</span>
                  <p className="text-xs font-medium text-slate-700">Pense em um cuidado que você está adiando.</p>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/90 text-center sm:text-left">
                  <span className="text-[10px] font-black text-blue-700 uppercase block mb-1">Dia 2</span>
                  <p className="text-xs font-medium text-slate-700">Escolha uma informação de saúde que você gostaria de entender melhor.</p>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/90 text-center sm:text-left">
                  <span className="text-[10px] font-black text-blue-700 uppercase block mb-1">Dia 3</span>
                  <p className="text-xs font-medium text-slate-700">Converse com alguém da sua família sobre prevenção.</p>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/90 text-center sm:text-left">
                  <span className="text-[10px] font-black text-blue-700 uppercase block mb-1">Dia 4</span>
                  <p className="text-xs font-medium text-slate-700">Reserve um tempo para um cuidado que você vem adiando.</p>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/90 text-center sm:text-left">
                  <span className="text-[10px] font-black text-blue-700 uppercase block mb-1">Dia 5</span>
                  <p className="text-xs font-medium text-slate-700">Escolha uma atitude que você quer manter depois de novembro.</p>
                </div>
              </div>

              <div className="pt-2">
                <p className="text-xs sm:text-sm font-medium text-slate-700">
                  O objetivo não é premiar quem fez mais. É mostrar que cuidar da saúde também pode começar com pequenas decisões.
                </p>
              </div>
            </div>
          </article>

          {/* AÇÃO 7 */}
          <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-all space-y-4">
            <div className="flex items-start gap-4">
              <span className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-900 font-black text-sm flex items-center justify-center shrink-0 border border-blue-200">
                7
              </span>
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                  Use novembro para descobrir o que os colaboradores realmente precisam
                </h3>
              </div>
            </div>

            <div className="space-y-3.5 text-sm sm:text-base text-slate-600 leading-relaxed pl-0 sm:pl-14">
              <p>
                Essa talvez seja uma das ações mais interessantes para o RH. Durante a campanha, faça uma pesquisa anônima com perguntas como:
              </p>

              <ul className="space-y-2 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                  <span>Quais temas de saúde você gostaria de conhecer melhor?</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                  <span>Que tipo de ação você gostaria que a empresa oferecesse?</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                  <span>Você sente que tem facilidade para cuidar da sua saúde?</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                  <span>O que mais dificulta esse cuidado?</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                  <span>Que tipo de benefício relacionado à saúde seria útil para você?</span>
                </li>
              </ul>

              <p>
                Depois, o RH pode usar essas respostas para planejar as próximas ações do ano.
              </p>
              <p className="font-semibold text-slate-900">
                Assim, o Novembro Azul não serve apenas para conscientizar. Ele também serve para escutar.
              </p>
            </div>
          </article>

          {/* AÇÃO 8 */}
          <article className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-all space-y-4">
            <div className="flex items-start gap-4">
              <span className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-900 font-black text-sm flex items-center justify-center shrink-0 border border-blue-200">
                8
              </span>
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                  Não deixe o Novembro Azul acabar em novembro
                </h3>
              </div>
            </div>

            <div className="space-y-3.5 text-sm sm:text-base text-slate-600 leading-relaxed pl-0 sm:pl-14">
              <p className="font-bold text-slate-900">
                Essa pode ser a ação mais importante de todas.
              </p>
              <p>
                Se a empresa passou o mês inteiro falando: <span className="font-bold italic text-blue-900">“Sua saúde importa.”</span>, seria estranho deixar o assunto desaparecer no dia 1º de dezembro.
              </p>
              <p>
                O Novembro Azul pode ser usado como ponto de partida para criar um calendário de ações durante o ano. Uma conversa sobre saúde masculina pode abrir espaço para outras iniciativas:
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs font-semibold text-slate-700">
                <span className="p-2.5 rounded-xl bg-blue-50/60 border border-blue-100 text-center">Prevenção</span>
                <span className="p-2.5 rounded-xl bg-blue-50/60 border border-blue-100 text-center">Alimentação</span>
                <span className="p-2.5 rounded-xl bg-blue-50/60 border border-blue-100 text-center">Atividade física</span>
                <span className="p-2.5 rounded-xl bg-blue-50/60 border border-blue-100 text-center">Saúde mental</span>
                <span className="p-2.5 rounded-xl bg-blue-50/60 border border-blue-100 text-center">Qualidade do sono</span>
                <span className="p-2.5 rounded-xl bg-blue-50/60 border border-blue-100 text-center">Vacinação</span>
                <span className="p-2.5 rounded-xl bg-blue-50/60 border border-blue-100 text-center">Exames preventivos</span>
                <span className="p-2.5 rounded-xl bg-blue-50/60 border border-blue-100 text-center">Hábitos de vida</span>
              </div>

              <p>
                Não precisa ser uma grande campanha todos os meses. Pode ser uma pequena ação, uma informação ou uma oportunidade de cuidado.
              </p>
              <p className="font-bold text-blue-950">
                Porque é a constância que transforma uma campanha em cultura.
              </p>
            </div>
          </article>
        </div>

        {/* SEÇÃO FINAL / REFLEXÃO E FECHAMENTO */}
        <section className="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white space-y-6 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute left-0 bottom-0 w-64 h-64 bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 space-y-5 max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-950 text-blue-300 border border-blue-800 text-[10px] font-black uppercase tracking-widest">
              Visão Estratégica para o RH
            </span>

            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              E se a melhor campanha for aquela que continua depois?
            </h2>

            <div className="space-y-3.5 text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              <p>
                Talvez essa seja a principal pergunta que o RH deveria fazer.
              </p>
              
              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-1">
                <p className="text-slate-400 line-through">Não: “O que vamos fazer no Novembro Azul?”</p>
                <p className="text-blue-200 font-bold text-base">Mas: “O que podemos começar em novembro e continuar fazendo durante o ano?”</p>
              </div>

              <p>
                Porque colocar uma equipe inteira de azul para uma foto pode gerar uma boa lembrança.
              </p>
              <p>
                Mas facilitar o acesso a um exame, abrir espaço para uma conversa que normalmente não aconteceria ou incentivar alguém a finalmente procurar atendimento pode gerar algo muito mais importante:
              </p>
              <p className="text-lg font-black text-white bg-blue-500/20 px-3 py-1.5 rounded-xl border border-blue-400/30 inline-block">
                Cuidado de verdade.
              </p>
              <p className="text-slate-300 pt-2">
                O Novembro Azul pode durar 30 dias no calendário.
                <br />
                <strong className="text-white font-bold">Mas a mensagem de que a empresa se importa com seus colaboradores pode durar o ano inteiro.</strong>
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-3">
              <button
                onClick={onBackToCatalog}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors cursor-pointer"
              >
                Voltar ao Catálogo de Saúde
              </button>
            </div>
          </div>
        </section>

      </main>

      {/* RODAPÉ INSTITUCIONAL */}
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
