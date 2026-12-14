import { useEffect, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import type { FortuneItem } from '../utils/fortune';
import {
  buildShareText,
  copyTextToClipboard,
  downloadDataUrl,
  generateShareCardDataUrl,
} from '../utils/shareCard';

interface ShareFortuneModalProps {
  fortune: FortuneItem;
  onClose: () => void;
}

export function ShareFortuneModal({ fortune, onClose }: ShareFortuneModalProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(true);
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    let active = true;
    setIsGenerating(true);

    generateShareCardDataUrl(fortune)
      .then((url) => {
        if (active) {
          setPreviewUrl(url);
          setIsGenerating(false);
        }
      })
      .catch(() => {
        if (active) {
          setIsGenerating(false);
        }
      });

    return () => {
      active = false;
    };
  }, [fortune]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleCopyText = async () => {
    const text = buildShareText(fortune);
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleDownloadImage = async () => {
    let url = previewUrl;
    if (!url) {
      url = await generateShareCardDataUrl(fortune);
      setPreviewUrl(url);
    }
    downloadDataUrl(url, 'christmas-fortune-9x16.png');
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#2B4739]/38"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      data-testid="share-fortune-modal"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="animate-card-unfold relative w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-3xl bg-[#FCF8F1] border border-[#E5DDD0] shadow-[0_24px_60px_rgba(43,71,57,0.18)] p-5 sm:p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h2
              id="share-modal-title"
              className="font-[family-name:var(--font-serif-thai)] text-lg sm:text-xl font-semibold text-[#2B4739]"
            >
              แชร์คำทำนายนี้
            </h2>
            <p className="text-xs sm:text-sm text-[#567363] mt-0.5">
              ภาพการ์ดแนวตั้งเต็มจอ 9:16 สำหรับสตอรี่และโซเชียลมีเดีย
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างแชร์"
            className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 rounded-xl flex items-center justify-center text-[#567363] hover:text-[#2B4739] hover:bg-[#EFE7D9]/70 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#567363]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Live 9:16 vertical card preview */}
        <div className="flex justify-center mb-5">
          <div className="relative w-48 sm:w-52 aspect-[9/16] rounded-2xl overflow-hidden bg-white border border-[#E5DDD0] shadow-[0_10px_28px_rgba(43,71,57,0.09)] flex items-center justify-center">
            {isGenerating || !previewUrl ? (
              <div className="px-4 text-center text-xs text-[#6B8576]">
                กำลังสร้างภาพการ์ด 9:16...
              </div>
            ) : (
              <img
                src={previewUrl}
                alt={`ตัวอย่างการ์ดคำทำนายคริสต์มาส 9:16 ${fortune.theme}`}
                data-testid="share-preview-image"
                className="w-full h-full object-cover"
              />
            )}
          </div>
        </div>

        {/* Action buttons: Download 9:16 Image & Copy Text */}
        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={handleDownloadImage}
            disabled={isGenerating}
            data-testid="download-card-button"
            className="w-full min-h-[48px] px-6 py-3 rounded-2xl bg-[#C84B4B] hover:bg-[#B43F3F] disabled:opacity-60 active:scale-[0.99] text-white font-medium text-sm sm:text-base inline-flex items-center justify-center gap-2.5 shadow-[0_8px_20px_rgba(200,75,75,0.2)] transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B4B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCF8F1]"
          >
            {downloaded ? (
              <>
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>บันทึกภาพ 9:16 เรียบร้อยแล้ว</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>ดาวน์โหลดภาพการ์ด (9:16)</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyText}
            data-testid="copy-fortune-button"
            className="w-full min-h-[48px] px-6 py-3 rounded-2xl bg-white hover:bg-[#F5EDE0] active:scale-[0.99] text-[#2B4739] border border-[#DFD6C7] font-medium text-sm sm:text-base inline-flex items-center justify-center gap-2.5 transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#567363] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCF8F1]"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#4B8561] shrink-0" aria-hidden="true" />
                <span>คัดลอกข้อความแล้ว</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#567363] shrink-0" aria-hidden="true" />
                <span>คัดลอกข้อความคำทำนาย</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
