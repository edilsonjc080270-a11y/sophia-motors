import {useMemo, useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {LEAD_FORM_URL, type PowertrainType} from '../data/vehicles';

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
});

const integerFormatter = new Intl.NumberFormat('pt-BR', {
  maximumFractionDigits: 0,
});

// Valores médios de referência no Brasil para estimativa anual comparativa
const GAS_PRICE_PER_LITER = 6.15;
const GAS_KM_PER_LITER = 10.5;
const ELECTRICITY_PRICE_PER_KWH = 0.85;
const EV_KM_PER_KWH = 6.2;
const HYBRID_KM_PER_LITER = 21.5;

const GAS_MAINTENANCE_PER_KM = 0.34;
const EV_MAINTENANCE_PER_KM = 0.13;
const HYBRID_MAINTENANCE_PER_KM = 0.21;

const GAS_CO2_KG_PER_KM = 0.185;
const EV_CO2_KG_PER_KM = 0;
const HYBRID_CO2_KG_PER_KM = 0.082;

export function SavingsCalculator() {
  const [monthlyKm, setMonthlyKm] = useState(1500);
  const [mode, setMode] = useState<PowertrainType>('eletrico');

  const estimate = useMemo(() => {
    const annualKm = monthlyKm * 12;
    const annualGasFuel = (annualKm / GAS_KM_PER_LITER) * GAS_PRICE_PER_LITER;
    const annualGasMaintenance = annualKm * GAS_MAINTENANCE_PER_KM;

    const annualCleanEnergy =
      mode === 'eletrico'
        ? (annualKm / EV_KM_PER_KWH) * ELECTRICITY_PRICE_PER_KWH
        : (annualKm / HYBRID_KM_PER_LITER) * GAS_PRICE_PER_LITER;

    const annualCleanMaintenance =
      annualKm * (mode === 'eletrico' ? EV_MAINTENANCE_PER_KM : HYBRID_MAINTENANCE_PER_KM);

    const energySavings = Math.max(0, annualGasFuel - annualCleanEnergy);
    const maintenanceSavings = Math.max(0, annualGasMaintenance - annualCleanMaintenance);
    const totalAnnualSavings = energySavings + maintenanceSavings;
    const fiveYearSavings = totalAnnualSavings * 5;

    const co2AvoidedKg =
      annualKm * (GAS_CO2_KG_PER_KM - (mode === 'eletrico' ? EV_CO2_KG_PER_KM : HYBRID_CO2_KG_PER_KM));

    return {
      energySavings,
      maintenanceSavings,
      totalAnnualSavings,
      fiveYearSavings,
      co2AvoidedKg,
    };
  }, [monthlyKm, mode]);

  return (
    <section
      id="economia"
      aria-labelledby="economia-heading"
      className="border-t border-[#D7E0DB] bg-[#F7F9F8] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm text-[#495951]">Simulador de economia</p>
            <h2
              id="economia-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] text-[#111C17] sm:text-4xl"
            >
              Calcule o impacto anual na sua rotina
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#495951]">
              Compare um automóvel a combustão convencional com um modelo eletrificado
              SOPHIA Motors considerando distância percorrida, energia e manutenção periódica.
            </p>

            <div className="mt-8">
              <span className="block text-sm font-semibold text-[#111C17]">
                Tipo de motorização
              </span>
              <div
                role="group"
                aria-label="Selecionar tipo de motorização para simular"
                className="mt-3 inline-flex rounded-lg bg-[#EDF2EF] p-1 border border-[#D7E0DB]"
              >
                <button
                  type="button"
                  aria-pressed={mode === 'eletrico'}
                  onClick={() => setMode('eletrico')}
                  className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    mode === 'eletrico'
                      ? 'bg-white text-[#111C17] shadow-xs'
                      : 'text-[#495951] hover:text-[#111C17]'
                  }`}
                >
                  100% Elétrico
                </button>
                <button
                  type="button"
                  aria-pressed={mode === 'hibrido'}
                  onClick={() => setMode('hibrido')}
                  className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    mode === 'hibrido'
                      ? 'bg-white text-[#111C17] shadow-xs'
                      : 'text-[#495951] hover:text-[#111C17]'
                  }`}
                >
                  Híbrido
                </button>
              </div>
            </div>

            <div className="mt-8">
              <div className="flex items-baseline justify-between gap-4">
                <label
                  htmlFor="monthly-km-slider"
                  className="text-sm font-semibold text-[#111C17]"
                >
                  Distância média mensal
                </label>
                <span className="font-display text-xl font-semibold text-[#165B43] tabular-nums">
                  {integerFormatter.format(monthlyKm)} km
                </span>
              </div>
              <input
                id="monthly-km-slider"
                type="range"
                min={500}
                max={4000}
                step={100}
                value={monthlyKm}
                onChange={(event) => setMonthlyKm(Number(event.target.value))}
                className="sophia-range mt-4"
              />
              <div className="mt-2 flex justify-between text-xs text-[#495951] tabular-nums">
                <span>500 km/mês</span>
                <span>2.000 km/mês</span>
                <span>4.000 km/mês</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#D7E0DB] bg-white p-6 sm:p-10">
              <p className="text-sm text-[#495951]">
                Economia anual estimada · {mode === 'eletrico' ? '100% Elétrico' : 'Híbrido'} vs. combustão
              </p>
              <p className="mt-2 font-display text-4xl font-semibold tracking-[-0.03em] text-[#111C17] sm:text-5xl tabular-nums">
                {currencyFormatter.format(estimate.totalAnnualSavings)}
              </p>
              <p className="mt-2 text-sm text-[#495951] tabular-nums">
                Projeção acumulada em 5 anos:{' '}
                <span className="font-semibold text-[#165B43]">
                  {currencyFormatter.format(estimate.fiveYearSavings)}
                </span>
              </p>

              <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E2E9E5] pt-8 sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-[#495951]">Energia e combustível</dt>
                  <dd className="mt-1.5 font-display text-2xl font-semibold text-[#111C17] tabular-nums">
                    {currencyFormatter.format(estimate.energySavings)}
                  </dd>
                  <p className="mt-0.5 text-xs text-[#495951]">economizados por ano</p>
                </div>

                <div>
                  <dt className="text-xs text-[#495951]">Manutenção periódica</dt>
                  <dd className="mt-1.5 font-display text-2xl font-semibold text-[#111C17] tabular-nums">
                    {currencyFormatter.format(estimate.maintenanceSavings)}
                  </dd>
                  <p className="mt-0.5 text-xs text-[#495951]">menor desgaste mecânico</p>
                </div>

                <div>
                  <dt className="text-xs text-[#495951]">CO₂ evitado no escape</dt>
                  <dd className="mt-1.5 font-display text-2xl font-semibold text-[#111C17] tabular-nums">
                    {integerFormatter.format(estimate.co2AvoidedKg)} kg
                  </dd>
                  <p className="mt-0.5 text-xs text-[#495951]">por ano de condução</p>
                </div>
              </dl>

              <div className="mt-8 flex flex-col gap-4 border-t border-[#E2E9E5] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-sm text-xs leading-relaxed text-[#495951]">
                  Estimativa baseada em médias nacionais de R$ 6,15/L para gasolina e
                  R$ 0,85/kWh para recarga residencial.
                </p>
                <a
                  href={LEAD_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#165B43] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#104633]"
                >
                  <span>Solicite Informações</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
