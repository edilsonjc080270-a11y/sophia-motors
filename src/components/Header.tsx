import {useEffect, useState} from 'react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {LEAD_FORM_URL} from '../data/vehicles';

const NAV_LINKS = [
  {href: '#veiculos', label: 'Veículos'},
  {href: '#beneficios', label: 'Benefícios'},
  {href: '#garantia', label: 'Garantia'},
  {href: '#economia', label: 'Economia'},
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D7E0DB] bg-[#F7F9F8]/92 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
        <a
          href="#inicio"
          className="font-display text-lg font-semibold tracking-[-0.02em] text-[#111C17] whitespace-nowrap shrink-0"
        >
          SOPHIA Motors
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8 text-sm text-[#495951]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#111C17] hover:underline underline-offset-8 decoration-[#165B43]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={LEAD_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#165B43] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#104633]"
          >
            <span>Tenho Interesse</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D7E0DB] text-[#111C17] transition-colors duration-150 hover:bg-[#EDF2EF] md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navegação móvel"
          className="border-t border-[#D7E0DB] bg-[#F7F9F8] px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center text-base text-[#111C17] border-b border-[#E4EAE6] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href={LEAD_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#165B43] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#104633]"
          >
            <span>Tenho Interesse</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
