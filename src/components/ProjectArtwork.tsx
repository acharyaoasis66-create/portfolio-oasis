import React from 'react';

interface ProjectArtworkProps {
  artworkKey:
    | 'syntax'
    | 'skillghar'
    | 'shikshya'
    | 'surgical'
    | 'switchboard'
    | 'quant';
  className?: string;
}

/**
 * Bespoke inline architectural SVG previews for secondary, concept, and academic
 * projects so every card has crisp, domain-authentic artwork without generic stock imagery.
 */
export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({
  artworkKey,
  className = '',
}) => {
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#111816] flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      {artworkKey === 'syntax' && (
        <svg viewBox="0 0 640 360" className="w-full h-full object-cover" fill="none">
          <rect width="640" height="360" fill="#111816" />
          <g stroke="rgba(237,240,236,0.06)" strokeWidth="1">
            {[60, 120, 180, 240, 300].map((y) => (
              <line key={y} x1="0" y1={y} x2="640" y2={y} />
            ))}
            {[80, 160, 240, 320, 400, 480, 560].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="360" />
            ))}
          </g>
          {/* Minimalist playing chip geometry */}
          <circle cx="320" cy="180" r="96" stroke="rgba(237,240,236,0.18)" strokeWidth="1.5" />
          <circle cx="320" cy="180" r="78" stroke="rgba(84,199,164,0.55)" strokeWidth="1.5" strokeDasharray="8 6" />
          <circle cx="320" cy="180" r="50" fill="rgba(237,240,236,0.04)" stroke="rgba(237,240,236,0.22)" strokeWidth="1" />
          {/* Architectural angled cards */}
          <rect x="190" y="108" width="96" height="140" rx="8" transform="rotate(-12 190 108)" fill="#151d1a" stroke="rgba(237,240,236,0.16)" strokeWidth="1.2" />
          <rect x="358" y="92" width="96" height="140" rx="8" transform="rotate(10 358 92)" fill="#17221e" stroke="rgba(84,199,164,0.45)" strokeWidth="1.2" />
          <path d="M320 158L336 180L320 202L304 180Z" fill="#54c7a4" fillOpacity="0.85" />
          <circle cx="164" cy="252" r="24" stroke="rgba(237,240,236,0.18)" strokeWidth="1.2" />
          <circle cx="484" cy="122" r="18" stroke="rgba(84,199,164,0.42)" strokeWidth="1.2" />
        </svg>
      )}

      {artworkKey === 'skillghar' && (
        <svg viewBox="0 0 640 360" className="w-full h-full object-cover" fill="none">
          <rect width="640" height="360" fill="#0d1412" />
          {/* Precision grid representing PCM structure */}
          <g stroke="rgba(237,240,236,0.05)" strokeWidth="1">
            {[72, 144, 216, 288].map((y) => (
              <line key={y} x1="48" y1={y} x2="592" y2={y} />
            ))}
          </g>
          {/* Physics orbit */}
          <ellipse cx="195" cy="180" rx="74" ry="26" transform="rotate(-28 195 180)" stroke="rgba(237,240,236,0.22)" strokeWidth="1.3" />
          <ellipse cx="195" cy="180" rx="74" ry="26" transform="rotate(28 195 180)" stroke="rgba(84,199,164,0.48)" strokeWidth="1.3" />
          <circle cx="195" cy="180" r="6" fill="#edf0ec" />
          {/* Chemistry lattice */}
          <polygon points="320,126 364,152 364,204 320,230 276,204 276,152" stroke="rgba(237,240,236,0.28)" strokeWidth="1.3" fill="rgba(237,240,236,0.02)" />
          <polygon points="320,148 346,163 346,193 320,208 294,193 294,163" stroke="rgba(84,199,164,0.38)" strokeWidth="1" />
          {/* Mathematics curve */}
          <path d="M402 228 C428 228, 434 134, 466 134 C498 134, 504 228, 534 166" stroke="rgba(237,240,236,0.6)" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="400" y1="228" x2="540" y2="228" stroke="rgba(237,240,236,0.18)" strokeWidth="1" />
          <line x1="400" y1="120" x2="400" y2="228" stroke="rgba(237,240,236,0.18)" strokeWidth="1" />
          <circle cx="466" cy="134" r="4" fill="#54c7a4" />
        </svg>
      )}

      {artworkKey === 'shikshya' && (
        <svg viewBox="0 0 640 360" className="w-full h-full object-cover" fill="none">
          <rect width="640" height="360" fill="#0f1614" />
          {/* Structured curriculum modules */}
          <g transform="translate(116, 76)">
            <rect x="0" y="0" width="120" height="208" rx="6" fill="#141d1a" stroke="rgba(237,240,236,0.12)" strokeWidth="1.2" />
            <rect x="16" y="20" width="68" height="6" rx="3" fill="rgba(237,240,236,0.65)" />
            <rect x="16" y="44" width="88" height="4" rx="2" fill="rgba(237,240,236,0.18)" />
            <rect x="16" y="58" width="76" height="4" rx="2" fill="rgba(237,240,236,0.14)" />
            <rect x="16" y="88" width="88" height="4" rx="2" fill="rgba(84,199,164,0.62)" />
            <rect x="16" y="102" width="64" height="4" rx="2" fill="rgba(237,240,236,0.14)" />
            <rect x="16" y="132" width="88" height="4" rx="2" fill="rgba(237,240,236,0.18)" />
            <rect x="16" y="146" width="52" height="4" rx="2" fill="rgba(237,240,236,0.12)" />

            <rect x="144" y="0" width="120" height="208" rx="6" fill="#16211d" stroke="rgba(84,199,164,0.4)" strokeWidth="1.2" />
            <rect x="160" y="20" width="78" height="6" rx="3" fill="rgba(237,240,236,0.8)" />
            <rect x="160" y="48" width="88" height="36" rx="4" fill="rgba(84,199,164,0.14)" stroke="rgba(84,199,164,0.36)" strokeWidth="1" />
            <rect x="160" y="100" width="88" height="28" rx="4" fill="rgba(237,240,236,0.04)" />
            <rect x="160" y="140" width="88" height="28" rx="4" fill="rgba(237,240,236,0.04)" />

            <rect x="288" y="0" width="120" height="208" rx="6" fill="#141d1a" stroke="rgba(237,240,236,0.12)" strokeWidth="1.2" />
            <rect x="304" y="20" width="62" height="6" rx="3" fill="rgba(237,240,236,0.6)" />
            <path d="M304 164 L328 126 L354 142 L392 86" stroke="rgba(84,199,164,0.74)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="392" cy="86" r="4" fill="#edf0ec" />
          </g>
        </svg>
      )}

      {artworkKey === 'surgical' && (
        <svg viewBox="0 0 640 360" className="w-full h-full object-cover" fill="none">
          <rect width="640" height="360" fill="#0d1311" />
          <g stroke="rgba(237,240,236,0.07)" strokeWidth="1">
            <line x1="320" y1="40" x2="320" y2="320" />
            <line x1="120" y1="180" x2="520" y2="180" />
          </g>
          <circle cx="320" cy="180" r="102" stroke="rgba(237,240,236,0.16)" strokeWidth="1" />
          <circle cx="320" cy="180" r="68" stroke="rgba(84,199,164,0.48)" strokeWidth="1.2" strokeDasharray="4 4" />
          <rect x="272" y="132" width="96" height="96" rx="2" stroke="rgba(237,240,236,0.35)" strokeWidth="1.2" />
          <circle cx="320" cy="180" r="10" stroke="#54c7a4" strokeWidth="1.6" />
          <circle cx="320" cy="180" r="2.5" fill="#edf0ec" />
        </svg>
      )}

      {artworkKey === 'switchboard' && (
        <svg viewBox="0 0 640 360" className="w-full h-full object-cover" fill="none">
          <rect width="640" height="360" fill="#0d1311" />
          <path d="M90 120 H210 L250 180 H390 L430 120 H550" stroke="rgba(237,240,236,0.22)" strokeWidth="1.5" />
          <path d="M90 240 H210 L250 180 H390 L430 240 H550" stroke="rgba(84,199,164,0.48)" strokeWidth="1.5" />
          <rect x="268" y="148" width="104" height="64" rx="6" fill="#151e1b" stroke="rgba(237,240,236,0.3)" strokeWidth="1.4" />
          <circle cx="298" cy="180" r="8" fill="#54c7a4" />
          <circle cx="342" cy="180" r="8" stroke="rgba(237,240,236,0.5)" strokeWidth="1.4" />
          <circle cx="210" cy="120" r="4" fill="#edf0ec" />
          <circle cx="430" cy="240" r="4" fill="#54c7a4" />
        </svg>
      )}

      {artworkKey === 'quant' && (
        <svg viewBox="0 0 640 360" className="w-full h-full object-cover" fill="none">
          <rect width="640" height="360" fill="#0d1311" />
          <g stroke="rgba(237,240,236,0.06)" strokeWidth="1">
            {[90, 150, 210, 270].map((y) => (
              <line key={y} x1="90" y1={y} x2="550" y2={y} />
            ))}
          </g>
          <path
            d="M90 246 L150 220 L205 234 L268 172 L322 190 L388 128 L442 150 L506 96 L550 112"
            stroke="#54c7a4"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M90 264 L165 250 L235 212 L305 204 L385 170 L465 162 L550 132"
            stroke="rgba(237,240,236,0.4)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <circle cx="506" cy="96" r="4.5" fill="#edf0ec" />
        </svg>
      )}
    </div>
  );
};
