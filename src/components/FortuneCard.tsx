import { RotateCw, Share2 } from 'lucide-react';
import { formatFortuneLines, type FortuneItem } from '../utils/fortune';

interface FortuneCardProps {
  fortune: FortuneItem;
  onDrawAgain: () => void;
  onShare: () => void;
  onReturnHome: () => void;
}

function FortuneMotifIcon({ motif }: { motif: FortuneItem['motif'] }) {
  switch (motif) {
    case 'star':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
          <path
            d="M18 4 L21.4 14.6 L32 18 L21.4 21.4 L18 32 L14.6 21.4 L4 18 L14.6 14.6 Z"
            fill="#F3D078"
            stroke="#CFA445"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="18" r="2.2" fill="#FFFDF9" />
        </svg>
      );
    case 'pine':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
          <path
            d="M18 5 L27 17 H22 L29 26 H7 L14 17 H9 L18 5 Z"
            fill="#96B99E"
            stroke="#5D8468"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <rect x="16" y="26" width="4" height="5" rx="1" fill="#C49A6C" />
          <circle cx="18" cy="5" r="2.2" fill="#EAC56A" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
          <path
            d="M18 29.5 C18 29.5 6.5 22 6.5 13.8 C6.5 9.8 9.6 7 13.2 7 C15.4 7 17.1 8.1 18 9.8 C18.9 8.1 20.6 7 22.8 7 C26.4 7 29.5 9.8 29.5 13.8 C29.5 22 18 29.5 18 29.5 Z"
            fill="#E78B8B"
            stroke="#C84B4B"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="13" cy="12.5" r="1.6" fill="#FFF8F5" opacity="0.85" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
          <path
            d="M23.5 24.5 C17.2 24.5 12.2 19.5 12.2 13.2 C12.2 10.6 13.1 8.2 14.6 6.3 C9.6 7.4 6 11.9 6 17.2 C6 23.4 11 28.4 17.2 28.4 C21.8 28.4 25.8 25.6 27.5 21.6 C26.3 23.4 25 24.5 23.5 24.5 Z"
            fill="#F3D078"
            stroke="#CFA445"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M25 9 L26.3 12.2 L29.5 13.5 L26.3 14.8 L25 18 L23.7 14.8 L20.5 13.5 L23.7 12.2 Z"
            fill="#DF6E6E"
          />
        </svg>
      );
  }
}

export function FortuneCard({
  fortune,
  onDrawAgain,
  onShare,
  onReturnHome,
}: FortuneCardProps) {
  const paragraphs = formatFortuneLines(fortune.text);

  return (
    <section
      aria-live="polite"
      aria-label="ผลการสุ่มคำทำนาย"
      data-testid="fortune-result-card"
      className="animate-card-unfold w-full max-w-xl mx-auto flex flex-col items-center"
    >
      {/* Crisp white-cream festive stationery card (single elevation, hairline border) */}
      <article className="relative w-full rounded-3xl bg-white border border-[#E5DDD0] shadow-[0_14px_38px_rgba(43,71,57,0.07)] px-6 py-8 sm:px-10 sm:py-11 text-center">
        {/* Minimalist corner festive dots */}
        <span
          className="pointer-events-none absolute top-4 left-4 w-2 h-2 rounded-full bg-[#DFECE1]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-4 right-4 w-2 h-2 rounded-full bg-[#F7DFDC]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-4 left-4 w-2 h-2 rounded-full bg-[#F9ECC8]"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-4 right-4 w-2 h-2 rounded-full bg-[#DFECE1]"
          aria-hidden="true"
        />

        {/* Motif emblem */}
        <div className="flex justify-center mb-4">
          <FortuneMotifIcon motif={fortune.motif} />
        </div>

        {/* Clean unboxed theme heading without fortune numbering */}
        <p className="text-xs sm:text-sm font-medium text-[#567363] tracking-wide mb-5">
          {fortune.theme}
        </p>

        {/* Subtle hairline festive divider */}
        <div
          className="mx-auto mb-6 flex items-center justify-center gap-3 w-36"
          aria-hidden="true"
        >
          <span className="h-px flex-1 bg-[#E7DFD1]" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#EAC56A]" />
          <span className="h-px flex-1 bg-[#E7DFD1]" />
        </div>

        {/* Exact Thai fortune message with generous Thai line-height */}
        <div className="space-y-4 max-w-lg mx-auto font-[family-name:var(--font-serif-thai)] text-lg sm:text-[1.35rem] leading-[1.95] font-medium text-[#2B4739] break-normal">
          {paragraphs.map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>

        {/* Quiet closing festive signature */}
        <div className="mt-7 pt-5 border-t border-[#F0E9DC] flex items-center justify-center gap-2 text-xs text-[#6B8576]">
          <span>สุขสันต์เทศกาลคริสต์มาส</span>
          <span aria-hidden="true">·</span>
          <span>ขอให้เป็นวันที่อบอุ่น</span>
        </div>
      </article>

      {/* Primary actions directly below the fortune card */}
      <div className="mt-7 w-full flex flex-col items-center gap-3">
        <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onShare}
            data-testid="share-fortune-button"
            className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-2xl bg-white hover:bg-[#F5EDE0] active:scale-[0.98] text-[#2B4739] border border-[#DFD6C7] font-medium text-base inline-flex items-center justify-center gap-2.5 shadow-[0_6px_16px_rgba(43,71,57,0.06)] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#567363] focus-visible:ring-offset-3 focus-visible:ring-offset-[#FCF8F1]"
          >
            <Share2 className="w-4 h-4 text-[#5D8468] shrink-0" aria-hidden="true" />
            <span>แชร์คำทำนายนี้</span>
          </button>

          <button
            type="button"
            onClick={onDrawAgain}
            data-testid="draw-again-button"
            className="w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-2xl bg-[#C84B4B] hover:bg-[#B43F3F] active:scale-[0.98] text-white font-medium text-base inline-flex items-center justify-center gap-2.5 shadow-[0_8px_20px_rgba(200,75,75,0.22)] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B4B] focus-visible:ring-offset-3 focus-visible:ring-offset-[#FCF8F1]"
          >
            <RotateCw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>สุ่มอีกครั้ง</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onReturnHome}
          className="min-h-[44px] px-5 py-2 rounded-xl text-sm font-medium text-[#4D6A5A] hover:text-[#2B4739] hover:bg-[#EFE7D9]/70 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#567363] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCF8F1]"
        >
          กลับหน้าแรก
        </button>
      </div>
    </section>
  );
}
