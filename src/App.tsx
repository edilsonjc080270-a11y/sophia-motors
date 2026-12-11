import {useMemo, useState} from 'react';
import {MotionConfig, motion} from 'motion/react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {Header} from './components/Header';
import {ResilientImage} from './components/ResilientImage';
import {SavingsCalculator} from './components/SavingsCalculator';
import {VehicleDrawer} from './components/VehicleDrawer';
import {
  BENEFITS,
  HERO_IMAGE,
  HERO_METRICS,
  INTERIOR_IMAGE,
  LEAD_FORM_URL,
  VEHICLES,
  WARRANTY_ITEMS,
  type PowertrainType,
  type Vehicle,
} from './data/vehicles';

type FilterOption = 'todos' | PowertrainType;

const FILTER_OPTIONS: {value: FilterOption; label: string}[] = [
  {value: 'todos', label: 'Todos os modelos'},
  {value: 'eletrico', label: '100% Elétricos'},
  {value: 'hibrido', label: 'Híbridos'},
];

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('todos');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const visibleVehicles = useMemo(() => {
    if (activeFilter === 'todos') return VEHICLES;
    return VEHICLES.filter((vehicle) => vehicle.powertrain === activeFilter);
  }, [activeFilter]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F9F8] text-[#111C17]">
        <Header />

        <main>
          {/* 1. Apresentação / Hero */}
          <section id="inicio" className="pt-12 pb-16 lg:pt-20 lg:pb-24">
            <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
                <div className="lg:col-span-7">
                  <p className="text-sm text-[#495951]">
                    Mobilidade elétrica e híbrida · Nova coleção 2026
                  </p>
                  <h1 className="mt-4 font-display text-[clamp(2.35rem,4.4vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#111C17]">
                    Tecnologia limpa em harmonia com a natureza
                  </h1>
                </div>

                <div className="lg:col-span-5 lg:pb-1">
                  <p className="max-w-md text-[15px] leading-relaxed text-[#495951] sm:text-base">
                    A SOPHIA Motors reúne veículos elétricos e híbridos de alta eficiência,
                    manutenção reduzida e garantia total de 10 anos nas baterias e 8 anos
                    nos demais componentes do carro.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href={LEAD_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#165B43] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#104633]"
                    >
                      <span>Tenho Interesse</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#veiculos"
                      className="inline-flex min-h-[44px] items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[#111C17] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#165B43]"
                    >
                      <span>Saiba Mais</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-10 aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#D7E0DB] bg-[#EDF2EF] lg:mt-14">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt="Veículo SUV cupê 100% elétrico branco perolado da SOPHIA Motors estacionado ao lado de um pavilhão de vidro e pedra clara cercado por eucaliptos ao amanhecer"
                  title="SOPHIA Motors"
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-[#D7E0DB] py-7 lg:grid-cols-4">
                {HERO_METRICS.map((metric) => (
                  <div key={metric.label}>
                    <dt className="text-xs text-[#495951] sm:text-[13px]">{metric.label}</dt>
                    <dd className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.02em] text-[#111C17] sm:text-3xl tabular-nums">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* 2. Coleção de Veículos */}
          <section
            id="veiculos"
            aria-labelledby="veiculos-heading"
            className="border-t border-[#D7E0DB] bg-white py-20 lg:py-28"
          >
            <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div className="max-w-xl">
                  <p className="text-sm text-[#495951]">Coleção SOPHIA Motors</p>
                  <h2
                    id="veiculos-heading"
                    className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] text-[#111C17] sm:text-4xl"
                  >
                    Elétricos e híbridos para cada percurso
                  </h2>
                </div>

                <div
                  role="group"
                  aria-label="Filtrar veículos por motorização"
                  className="inline-flex self-start rounded-lg border border-[#D7E0DB] bg-[#EDF2EF] p-1 md:self-auto"
                >
                  {FILTER_OPTIONS.map((option) => {
                    const isActive = activeFilter === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActiveFilter(option.value)}
                        className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 sm:px-4 sm:text-sm ${
                          isActive
                            ? 'bg-white text-[#111C17] shadow-xs'
                            : 'text-[#495951] hover:text-[#111C17]'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
                {visibleVehicles.map((vehicle) => (
                  <article
                    key={vehicle.id}
                    className="group flex flex-col border-b border-[#E2E9E5] pb-8"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedVehicle(vehicle)}
                      aria-label={`Ver detalhes técnicos de ${vehicle.name}`}
                      className="block aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EDF2EF] text-left"
                    >
                      <ResilientImage
                        src={vehicle.image}
                        alt={vehicle.imageAlt}
                        title={vehicle.name}
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.025]"
                      />
                    </button>

                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#495951]">
                          <span>{vehicle.powertrainLabel}</span>
                          <span className="mx-2" aria-hidden="true">
                            ·
                          </span>
                          <span>{vehicle.bodyStyle}</span>
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.02em] text-[#111C17]">
                          {vehicle.name}
                        </h3>
                      </div>

                      <div className="text-right shrink-0">
                        <p className="font-display text-xl font-semibold text-[#165B43] tabular-nums">
                          {vehicle.headlineMetric}
                        </p>
                        <p className="text-xs text-[#495951]">{vehicle.headlineMetricLabel}</p>
                      </div>
                    </div>

                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[#495951]">
                      {vehicle.shortDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedVehicle(vehicle)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#111C17] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#165B43]"
                      >
                        <span>Saiba Mais</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <a
                        href={LEAD_FORM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#C9D5CE] px-4 py-2 text-sm font-semibold text-[#111C17] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#165B43] hover:text-[#165B43]"
                      >
                        <span>Solicite Informações</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 3. Benefícios & Engenharia Sustentável */}
          <section
            id="beneficios"
            aria-labelledby="beneficios-heading"
            className="border-t border-[#D7E0DB] bg-[#F7F9F8] py-20 lg:py-28"
          >
            <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
              <div className="max-w-2xl">
                <p className="text-sm text-[#495951]">Por que escolher um eletrificado</p>
                <h2
                  id="beneficios-heading"
                  className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] text-[#111C17] sm:text-4xl"
                >
                  Eficiência ecológica e precisão tecnológica no mesmo projeto
                </h2>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
                <motion.div
                  initial={{opacity: 0, y: 14}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.25}}
                  transition={{duration: 0.45, ease: EASE_OUT}}
                  className="flex flex-col lg:col-span-6"
                >
                  <div className="aspect-[16/10] w-full flex-1 overflow-hidden rounded-xl border border-[#D7E0DB] bg-[#EDF2EF] lg:aspect-auto">
                    <ResilientImage
                      src={INTERIOR_IMAGE}
                      alt="Interior luminoso de veículo elétrico SOPHIA Motors com teto panorâmico de vidro revelando copas de árvores verdes, bancos claros sustentáveis e acabamento em madeira natural"
                      title="Interior sustentável SOPHIA Motors"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#495951]">
                    Cabines desenhadas com materiais claros, acabamento em madeira certificada
                    e ampla incidência de luz natural para uma condução mais tranquila.
                  </p>
                </motion.div>

                <div className="flex flex-col justify-between divide-y divide-[#D7E0DB] border-y border-[#D7E0DB] lg:col-span-6">
                  {BENEFITS.map((benefit) => (
                    <div key={benefit.number} className="py-6 first:pt-5 last:pb-5">
                      <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-[#111C17]">
                        <span className="mr-2.5 text-[#165B43] tabular-nums">
                          {benefit.number}
                        </span>
                        {benefit.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-[#495951]">
                        {benefit.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 4. Garantia Total 10 + 8 Anos */}
          <section
            id="garantia"
            aria-labelledby="garantia-heading"
            className="border-t border-[#D7E0DB] bg-[#EDF2EF] py-20 lg:py-28"
          >
            <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-sm text-[#495951]">Tranquilidade de longo prazo</p>
                  <h2
                    id="garantia-heading"
                    className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] text-[#111C17] sm:text-4xl"
                  >
                    Garantia total pensada para acompanhar uma década de uso
                  </h2>
                </div>

                <a
                  href={LEAD_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] self-start items-center gap-2 rounded-lg bg-[#165B43] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#104633] lg:self-auto"
                >
                  <span>Tenho Interesse</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
                {WARRANTY_ITEMS.map((item) => (
                  <div
                    key={item.subject}
                    className="flex flex-col justify-between rounded-xl border border-[#D7E0DB] bg-[#F7F9F8] p-7 sm:p-10"
                  >
                    <div>
                      <p className="font-display text-5xl font-semibold tracking-[-0.03em] text-[#165B43] sm:text-6xl tabular-nums">
                        {item.duration}
                      </p>
                      <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-[#111C17]">
                        {item.subject}
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-[#495951]">
                        {item.summary}
                      </p>
                    </div>

                    <ul className="mt-8 divide-y divide-[#DCE4DF] border-t border-[#DCE4DF] text-sm text-[#2C3A33]">
                      {item.points.map((point) => (
                        <li key={point} className="py-3 leading-relaxed last:pb-0">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Simulador de Economia */}
          <SavingsCalculator />

          {/* 6. Chamada Final para Captação de Leads */}
          <section
            id="contato"
            aria-labelledby="contato-heading"
            className="bg-[#111C17] py-20 text-white lg:py-28"
          >
            <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="text-sm tracking-[0.01em] text-[#B8C9C0]">
                    Atendimento consultivo SOPHIA Motors
                  </p>
                  <h2
                    id="contato-heading"
                    className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
                  >
                    Dê o próximo passo para dirigir um elétrico ou híbrido
                  </h2>
                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed tracking-[0.01em] text-[#C8D6CE] sm:text-base">
                    Preencha nosso formulário oficial em menos de um minuto para receber
                    tabela de condições, agendar um test-drive ou tirar dúvidas sobre
                    recarga e garantia com um especialista.
                  </p>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row lg:col-span-5 lg:justify-end">
                  <a
                    href={LEAD_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-white px-7 py-3 text-sm font-semibold text-[#111C17] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E7EFEA]"
                  >
                    <span>Tenho Interesse</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={LEAD_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold tracking-[0.01em] text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/55 hover:bg-white/5"
                  >
                    Solicite Informações
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-[#D7E0DB] bg-[#F7F9F8] py-12">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <div>
              <a
                href="#inicio"
                className="font-display text-base font-semibold tracking-[-0.02em] text-[#111C17]"
              >
                SOPHIA Motors
              </a>
              <p className="mt-1 text-xs text-[#495951]">
                Veículos elétricos e híbridos · Garantia de 10 anos nas baterias e 8 anos no veículo
              </p>
            </div>

            <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-6 text-sm text-[#495951]">
              <a href="#veiculos" className="transition-colors duration-150 hover:text-[#111C17]">
                Veículos
              </a>
              <a href="#beneficios" className="transition-colors duration-150 hover:text-[#111C17]">
                Benefícios
              </a>
              <a href="#garantia" className="transition-colors duration-150 hover:text-[#111C17]">
                Garantia
              </a>
              <a href="#economia" className="transition-colors duration-150 hover:text-[#111C17]">
                Economia
              </a>
              <a
                href={LEAD_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#165B43] transition-colors duration-150 hover:text-[#104633]"
              >
                Formulário de Contato
              </a>
            </nav>

            <p className="text-xs text-[#495951]">
              © 2026 SOPHIA Motors. Todos os direitos reservados.
            </p>
          </div>
        </footer>

        <VehicleDrawer
          vehicle={selectedVehicle}
          onClose={() => setSelectedVehicle(null)}
        />
      </div>
    </MotionConfig>
  );
}
