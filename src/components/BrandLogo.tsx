import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isOnDark = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Original attached NORA logo preserved without altering shape, ratio, or color */}
      <span
        className={`inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 ${
          compact ? 'h-9 px-1.5' : 'h-11 px-2'
        } ${isOnDark ? 'border border-white/15 shadow-xs' : 'border border-[var(--brand-border)]'}`}
        style={{ backgroundColor: BRAND.logoSurface }}
      >
        <img
          src={BRAND.logoUrl}
          alt={`${BRAND.persianName} — ${BRAND.latinName}`}
          className={compact ? 'h-7 w-auto object-contain' : 'h-9 w-auto object-contain'}
          referrerPolicy="no-referrer"
        />
      </span>

      {!compact && (
        <span className="flex flex-col leading-none text-right">
          <span
            className={`text-lg font-extrabold tracking-tight ${
              isOnDark ? 'text-white' : 'text-[var(--brand-text)]'
            }`}
          >
            {BRAND.persianName}
          </span>
          <span
            dir="ltr"
            className={`text-[10px] font-medium tracking-[0.16em] mt-1 ${
              isOnDark ? 'text-stone-300' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        </span>
      )}
    </span>
  );
}
