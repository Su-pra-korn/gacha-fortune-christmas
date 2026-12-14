interface ChristmasBootButtonProps {
  isShaking: boolean;
  shakeKey: number;
  onPress: () => void;
}

/**
 * Handcrafted red patterned Christmas boot button with stitched Nordic motifs
 * and integrated high-contrast label "กดเพื่อรับคำทาย".
 */
export function ChristmasBootButton({
  isShaking,
  shakeKey,
  onPress,
}: ChristmasBootButtonProps) {
  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Subtle pastel yellow sparkles bursting around the boot while shaking */}
      {isShaking && (
        <div
          key={`sparkles-${shakeKey}`}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 320 320"
            className="w-72 h-72 sm:w-80 sm:h-80 overflow-visible"
            fill="none"
          >
            <path
              className="animate-sparkle-pop"
              style={{ transformOrigin: '52px 72px' }}
              d="M52 58 L55.5 68.5 L66 72 L55.5 75.5 L52 86 L48.5 75.5 L38 72 L48.5 68.5 Z"
              fill="#EAC56A"
            />
            <path
              className="animate-sparkle-pop"
              style={{ transformOrigin: '266px 88px', animationDelay: '90ms' }}
              d="M266 76 L269 85 L278 88 L269 91 L266 100 L263 91 L254 88 L263 85 Z"
              fill="#DF6E6E"
            />
            <path
              className="animate-sparkle-pop"
              style={{ transformOrigin: '258px 218px', animationDelay: '160ms' }}
              d="M258 206 L261 215 L270 218 L261 221 L258 230 L255 221 L246 218 L255 215 Z"
              fill="#EAC56A"
            />
            <circle
              className="animate-sparkle-pop"
              style={{ transformOrigin: '46px 198px', animationDelay: '120ms' }}
              cx="46"
              cy="198"
              r="5"
              fill="#96B99E"
            />
            <circle
              className="animate-sparkle-pop"
              style={{ transformOrigin: '160px 26px', animationDelay: '60ms' }}
              cx="160"
              cy="26"
              r="4.5"
              fill="#EAC56A"
            />
          </svg>
        </div>
      )}

      <button
        type="button"
        onClick={onPress}
        disabled={isShaking}
        aria-label="กดเพื่อรับคำทาย"
        data-testid="christmas-boot-button"
        className={`group relative flex flex-col items-center justify-center rounded-3xl p-3 sm:p-4 transition-transform duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84B4B] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FCF8F1] ${
          isShaking
            ? 'cursor-wait'
            : 'cursor-pointer hover:-translate-y-1.5 hover:scale-[1.02] active:scale-[0.97]'
        }`}
      >
        <div
          key={isShaking ? `shake-${shakeKey}` : 'idle-boot'}
          className={isShaking ? 'animate-boot-shake' : 'animate-gentle-float'}
        >
          <svg
            viewBox="0 0 280 300"
            className="w-64 h-[274px] sm:w-80 sm:h-[342px] drop-shadow-[0_14px_24px_rgba(158,64,58,0.16)]"
            fill="none"
            role="img"
            aria-hidden="true"
          >
            <defs>
              {/* Soft festive red gradient for boot body */}
              <linearGradient id="bootRedGrad" x1="85" y1="68" x2="210" y2="268" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E16B6B" />
                <stop offset="55%" stopColor="#CE5252" />
                <stop offset="100%" stopColor="#B84141" />
              </linearGradient>

              {/* Soft warm cream fleece cuff */}
              <linearGradient id="cuffCreamGrad" x1="78" y1="36" x2="206" y2="90" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F6EFE2" />
              </linearGradient>

              {/* Clip path matching exact Christmas boot silhouette so knit patterns stay cleanly inside */}
              <clipPath id="bootSilhouetteClip">
                <path d="M90 76 L194 76 L194 186 C194 214, 180 232, 162 246 L112 272 C76 289, 34 274, 30 238 C26 204, 52 184, 82 178 L90 174 Z" />
              </clipPath>
            </defs>

            {/* Little sage-green hanging ribbon loop on top-right */}
            <path
              d="M188 46 C210 24, 224 44, 200 66"
              stroke="#7EA688"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M188 46 C206 30, 217 44, 198 62"
              stroke="#B2CEB8"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="3 4"
              fill="none"
            />

            {/* Main Red Christmas Boot Body */}
            <path
              d="M90 76 L194 76 L194 186 C194 214, 180 232, 162 246 L112 272 C76 289, 34 274, 30 238 C26 204, 52 184, 82 178 L90 174 Z"
              fill="url(#bootRedGrad)"
              stroke="#A93838"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />

            {/* Clipped Nordic Christmas Knit Patterns inside the Red Boot */}
            <g clipPath="url(#bootSilhouetteClip)">
              {/* Upper sage-green & cream Fair-Isle horizontal knit stripe */}
              <rect x="82" y="95" width="120" height="24" fill="#B53E3E" opacity="0.55" />
              <path
                d="M84 99 L94 109 L104 99 L114 109 L124 99 L134 109 L144 99 L154 109 L164 99 L174 109 L184 99 L194 109"
                stroke="#FAF4E8"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Tiny pastel-yellow stitches along the zigzag */}
              <g fill="#F5D786">
                <circle cx="94" cy="115" r="2.2" />
                <circle cx="114" cy="115" r="2.2" />
                <circle cx="134" cy="115" r="2.2" />
                <circle cx="154" cy="115" r="2.2" />
                <circle cx="174" cy="115" r="2.2" />
                <circle cx="194" cy="115" r="2.2" />
              </g>

              {/* Soft sage-green horizontal accent stripe */}
              <rect x="82" y="124" width="120" height="6" fill="#8FB798" opacity="0.9" />

              {/* Center Scandinavian Snowflake Motifs */}
              <g stroke="#FFF9EE" strokeWidth="2" strokeLinecap="round" opacity="0.92">
                {/* Left snowflake */}
                <g transform="translate(114 150)">
                  <line x1="0" y1="-10" x2="0" y2="10" />
                  <line x1="-9" y1="-5" x2="9" y2="5" />
                  <line x1="-9" y1="5" x2="9" y2="-5" />
                  <circle cx="0" cy="0" r="2.2" fill="#F5D786" stroke="none" />
                </g>
                {/* Right snowflake */}
                <g transform="translate(164 150)">
                  <line x1="0" y1="-10" x2="0" y2="10" />
                  <line x1="-9" y1="-5" x2="9" y2="5" />
                  <line x1="-9" y1="5" x2="9" y2="-5" />
                  <circle cx="0" cy="0" r="2.2" fill="#F5D786" stroke="none" />
                </g>
                {/* Tiny diamond between snowflakes */}
                <path d="M139 144 L144 150 L139 156 L134 150 Z" fill="#F7DFDC" stroke="none" />
              </g>

              {/* Soft pastel-cream stitched heel patch */}
              <circle cx="182" cy="212" r="32" fill="#F7EFE1" opacity="0.92" />
              <circle
                cx="182"
                cy="212"
                r="26"
                fill="none"
                stroke="#DF6E6E"
                strokeWidth="1.6"
                strokeDasharray="4 4"
              />

              {/* Soft pastel-cream stitched toe cap */}
              <ellipse cx="44" cy="236" rx="34" ry="42" transform="rotate(-14 44 236)" fill="#F7EFE1" opacity="0.94" />
              <ellipse
                cx="44"
                cy="236"
                rx="28"
                ry="35"
                transform="rotate(-14 44 236)"
                fill="none"
                stroke="#8FB798"
                strokeWidth="1.6"
                strokeDasharray="4 4"
              />

              {/* Subtle decorative dots across lower instep */}
              <g fill="#FFF9EE" opacity="0.82">
                <circle cx="96" cy="242" r="2.6" />
                <circle cx="114" cy="249" r="2.6" />
                <circle cx="132" cy="242" r="2.6" />
                <circle cx="106" cy="230" r="2.2" fill="#F5D786" />
                <circle cx="126" cy="227" r="2.2" fill="#F5D786" />
              </g>

              {/* Soft inner fabric highlight on left edge */}
              <path
                d="M95 82 L95 174"
                stroke="#FFFFFF"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.24"
              />
            </g>

            {/* Re-stroke clean outer boot silhouette over clipped patterns */}
            <path
              d="M90 76 L194 76 L194 186 C194 214, 180 232, 162 246 L112 272 C76 289, 34 274, 30 238 C26 204, 52 184, 82 178 L90 174 Z"
              fill="none"
              stroke="#A93838"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />

            {/* Fluffy Cream-White Fleece Top Cuff */}
            <path
              d="M78 52 C78 40, 88 36, 102 38 C112 32, 126 32, 138 38 C152 32, 168 32, 180 38 C196 36, 206 42, 206 54 L206 72 C206 83, 196 89, 182 87 C170 92, 154 92, 142 86 C130 92, 114 92, 102 86 C88 89, 78 83, 78 72 Z"
              fill="url(#cuffCreamGrad)"
              stroke="#DED3C1"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Delicate stitched cuff seam */}
            <path
              d="M92 62 Q142 68 192 62"
              stroke="#E6DBC8"
              strokeWidth="1.6"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />

            {/* Pastel Holly Sprig + Tiny Golden Christmas Bell pinned at cuff */}
            <g transform="translate(86 70)">
              {/* Sage holly leaves */}
              <path
                d="M0 0 C-14 -12, -22 -4, -18 8 C-10 10, -4 6, 0 0 Z"
                fill="#7EA688"
                stroke="#5F866A"
                strokeWidth="1.4"
              />
              <path
                d="M2 2 C-4 14, 6 24, 16 18 C16 10, 10 4, 2 2 Z"
                fill="#96B99E"
                stroke="#5F866A"
                strokeWidth="1.4"
              />
              {/* Tiny pastel yellow bell */}
              <circle cx="11" cy="3" r="7.5" fill="#F2CF72" stroke="#CFA544" strokeWidth="1.5" />
              <path d="M6 5 Q11 8 16 5" stroke="#CFA544" strokeWidth="1.3" strokeLinecap="round" />
              <circle cx="11" cy="7.5" r="1.4" fill="#CFA544" />
              {/* Berry accent */}
              <circle cx="0" cy="-1" r="4.2" fill="#DF6E6E" stroke="#B84141" strokeWidth="1.2" />
            </g>

            {/* Stitched Cream Gift Label Ribbon across the Boot with crisp Thai CTA */}
            <g transform="translate(0 2)">
              {/* Ribbon tails */}
              <path
                d="M42 184 L26 196 L42 208 Z"
                fill="#EFE5D4"
                stroke="#D8CBB5"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M238 184 L254 196 L238 208 Z"
                fill="#EFE5D4"
                stroke="#D8CBB5"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* Main cream label ribbon */}
              <rect
                x="40"
                y="174"
                width="200"
                height="44"
                rx="14"
                fill="#FFFDF9"
                stroke="#D8CBB5"
                strokeWidth="1.8"
              />
              {/* Inner festive dashed stitch */}
              <rect
                x="45"
                y="179"
                width="190"
                height="34"
                rx="10"
                fill="none"
                stroke="#DF6E6E"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                opacity="0.7"
              />
              {/* Crisp, high-contrast Thai button label inside the ribbon */}
              <text
                x="140"
                y="202"
                textAnchor="middle"
                fill="#A13131"
                fontSize="17"
                fontWeight="600"
                fontFamily='"IBM Plex Sans Thai", system-ui, sans-serif'
              >
                {isShaking ? 'กำลังเปิดคำทาย...' : 'กดเพื่อรับคำทาย'}
              </text>
            </g>
          </svg>
        </div>

        {/* Ground soft contact shadow snugly beneath the boot sole */}
        <div
          className={`pointer-events-none -mt-3 mb-4 h-4 w-36 sm:w-44 rounded-full bg-[#D8CCBA]/60 blur-md transition-transform duration-300 ${
            isShaking ? 'scale-x-90 opacity-60' : 'scale-x-100 opacity-85'
          }`}
          aria-hidden="true"
        />

        {/* Subtle tactile helper hint below boot */}
        <span className="text-sm font-medium text-[#567363] transition-colors group-hover:text-[#2B4739]">
          {isShaking
            ? 'กำลังเขย่ารองเท้าแห่งความโชคดี...'
            : 'แตะที่รองเท้าคริสต์มาสเพื่อสุ่มคำทำนายของคุณ'}
        </span>
      </button>
    </div>
  );
}
