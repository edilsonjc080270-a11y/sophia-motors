import {useEffect} from 'react';
import {ArrowUpRight, X} from 'lucide-react';
import {LEAD_FORM_URL, type Vehicle} from '../data/vehicles';
import {ResilientImage} from './ResilientImage';

interface VehicleDrawerProps {
  vehicle: Vehicle | null;
  onClose: () => void;
}

export function VehicleDrawer({vehicle, onClose}: VehicleDrawerProps) {
  useEffect(() => {
    if (!vehicle) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [vehicle, onClose]);

  if (!vehicle) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#111C17]/45 backdrop-blur-[2px] transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-xl flex-col bg-[#F7F9F8] border-l border-[#D7E0DB] shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-[#D7E0DB] px-6 py-4">
          <p className="text-xs text-[#495951]">
            <span>{vehicle.powertrainLabel}</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>{vehicle.bodyStyle}</span>
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do veículo"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D7E0DB] text-[#111C17] transition-colors duration-150 hover:bg-[#EDF2EF]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EDF2EF]">
            <ResilientImage
              src={vehicle.image}
              alt={vehicle.imageAlt}
              title={vehicle.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-6">
            <h2
              id="vehicle-drawer-title"
              className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#111C17]"
            >
              {vehicle.name}
            </h2>
            <p className="mt-1.5 text-sm text-[#495951]">{vehicle.startingInfo}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#2C3A33]">
              {vehicle.overview}
            </p>
          </div>

          <div className="mt-8 border-t border-[#D7E0DB] pt-6">
            <h3 className="font-display text-base font-semibold text-[#111C17]">
              Ficha técnica principal
            </h3>
            <dl className="mt-4 divide-y divide-[#E2E9E5] border-y border-[#E2E9E5]">
              {vehicle.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-4 py-3 text-sm"
                >
                  <dt className="text-[#495951]">{spec.label}</dt>
                  <dd className="text-right font-semibold text-[#111C17] tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-8">
            <h3 className="font-display text-base font-semibold text-[#111C17]">
              Destaques de série
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#2C3A33]">
              {vehicle.highlights.map((item) => (
                <li key={item} className="border-b border-[#E6ECE8] pb-2.5 last:border-b-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#D7E0DB] bg-white px-6 py-4 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={LEAD_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#165B43] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#104633]"
            >
              <span>Tenho Interesse</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={LEAD_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#C9D5CE] px-5 py-2.5 text-sm font-semibold text-[#111C17] whitespace-nowrap transition-colors duration-150 hover:bg-[#EDF2EF]"
            >
              Solicite Informações
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
