import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { FestiveBackdrop } from './components/FestiveBackdrop';
import { ChristmasBootButton } from './components/ChristmasBootButton';
import { FortuneCard } from './components/FortuneCard';
import { ShareFortuneModal } from './components/ShareFortuneModal';
import {
  FORTUNES,
  SHAKE_DURATION_MS,
  pickRandomFortune,
  type DrawPhase,
  type FortuneItem,
} from './utils/fortune';
import { playRevealChime, playShakeJingle } from './utils/chime';

export default function App() {
  const [phase, setPhase] = useState<DrawPhase>('idle');
  const [currentFortune, setCurrentFortune] = useState<FortuneItem | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const timerRef = useRef<number | null>(null);

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearPendingTimer();
  }, [clearPendingTimer]);

  const handleDrawFortune = useCallback(() => {
    if (phase === 'shaking') return;

    clearPendingTimer();
    const previousId = currentFortune?.id ?? null;

    setIsShareOpen(false);
    setPhase('shaking');
    setShakeKey((prev) => prev + 1);
    playShakeJingle(soundEnabled);

    timerRef.current = window.setTimeout(() => {
      const nextFortune = pickRandomFortune(FORTUNES, previousId);
      setCurrentFortune(nextFortune);
      setPhase('revealed');
      playRevealChime(soundEnabled);
      timerRef.current = null;
    }, SHAKE_DURATION_MS);
  }, [phase, currentFortune, soundEnabled, clearPendingTimer]);

  const handleReturnHome = useCallback(() => {
    clearPendingTimer();
    setIsShareOpen(false);
    setPhase('idle');
  }, [clearPendingTimer]);

  return (
    <div className="relative min-h-dvh flex flex-col bg-[#FCF8F1] text-[#2B4739]">
      <FestiveBackdrop />

      {/* Minimalist top header */}
      <header className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8 pt-5 sm:pt-7 pb-2 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={handleReturnHome}
          className="font-[family-name:var(--font-serif-thai)] text-base sm:text-lg font-semibold tracking-tight text-[#2B4739] hover:text-[#B84141] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B4B] rounded-lg px-1 py-0.5"
        >
          คำทำนายคริสต์มาส
        </button>

        <button
          type="button"
          onClick={() => setSoundEnabled((prev) => !prev)}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'ปิดเสียงกระดิ่ง' : 'เปิดเสียงกระดิ่ง'}
          className="min-h-[44px] min-w-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-[#4D6A5A] hover:text-[#2B4739] hover:bg-white/75 border border-transparent hover:border-[#E5DDD0] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#567363]"
        >
          {soundEnabled ? (
            <Volume2 className="w-4 h-4 text-[#6B9377]" aria-hidden="true" />
          ) : (
            <VolumeX className="w-4 h-4 text-[#8A998F]" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">{soundEnabled ? 'เสียงกระดิ่ง: เปิด' : 'เสียงกระดิ่ง: ปิด'}</span>
        </button>
      </header>

      {/* Main centered interactive stage */}
      <main
        data-state={phase}
        className="relative z-10 flex-1 w-full max-w-4xl mx-auto px-5 sm:px-8 py-6 sm:py-10 flex flex-col items-center justify-center"
      >
        {phase !== 'revealed' ? (
          <div className="w-full flex flex-col items-center text-center">
            {/* Editorial seasonal intro */}
            <p className="text-xs sm:text-sm font-medium tracking-wider text-[#62836E] mb-2">
              กล่องข้อความอบอุ่นประจำเทศกาล
            </p>
            <h1 className="font-[family-name:var(--font-serif-thai)] text-3xl sm:text-4xl md:text-[2.65rem] font-semibold text-[#2B4739] leading-[1.3] text-balance max-w-xl mb-3">
              รับคำทำนายคริสต์มาสของคุณ
            </h1>
            <p className="text-sm sm:text-base text-[#567363] max-w-md leading-relaxed mb-6 sm:mb-8">
              อธิษฐานในใจเบาๆ แล้วแตะที่รองเท้าคริสต์มาสสีแดงตรงกลางเพื่อเปิดรับข้อความดีๆ สำหรับคุณ
            </p>

            {/* Centered red patterned Christmas boot button */}
            <ChristmasBootButton
              isShaking={phase === 'shaking'}
              shakeKey={shakeKey}
              onPress={handleDrawFortune}
            />
          </div>
        ) : (
          currentFortune && (
            <div className="w-full flex flex-col items-center">
              <h1 className="sr-only">คำทำนายคริสต์มาสของคุณ</h1>
              <FortuneCard
                fortune={currentFortune}
                onDrawAgain={handleDrawFortune}
                onShare={() => setIsShareOpen(true)}
                onReturnHome={handleReturnHome}
              />
            </div>
          )
        )}
      </main>

      {isShareOpen && currentFortune && (
        <ShareFortuneModal
          fortune={currentFortune}
          onClose={() => setIsShareOpen(false)}
        />
      )}

      {/* Whisper-quiet minimalist footer */}
      <footer className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8 py-4 text-center text-xs text-[#7B9082]">
        <span>เทศกาลแห่งความอบอุ่นและความหวัง</span>
      </footer>
    </div>
  );
}
