/** Palu sidang besar bergaya "potongan stiker" (garis tepi krem), pengganti kepalan tangan di situs referensi */
export function GavelArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 460" className={className} role="img" aria-label="Ilustrasi palu sidang">
      {/* Alas palu */}
      <g stroke="#f3ede3" strokeWidth="10" strokeLinejoin="round">
        <rect x="70" y="372" width="280" height="56" rx="10" fill="#1d1c19" />
        <rect x="110" y="340" width="200" height="44" rx="8" fill="#3a3833" />
      </g>
      <rect x="110" y="340" width="200" height="10" fill="#57544c" />
      <rect x="70" y="372" width="280" height="12" fill="#2a2824" />

      {/* Palu */}
      <g transform="rotate(-32 210 210)">
        <g stroke="#f3ede3" strokeWidth="10" strokeLinejoin="round">
          <rect x="196" y="150" width="28" height="250" rx="12" fill="#3a3833" />
          <rect x="110" y="70" width="200" height="104" rx="18" fill="#2a2824" />
        </g>
        <rect x="110" y="96" width="200" height="16" fill="#ffd84d" />
        <rect x="110" y="134" width="200" height="16" fill="#ffd84d" />
        <rect x="196" y="300" width="28" height="12" fill="#57544c" />
        <rect x="128" y="78" width="70" height="10" rx="5" fill="#4a4740" />
      </g>

      {/* Garis gerak */}
      <g stroke="#ffd84d" strokeWidth="9" strokeLinecap="round">
        <path d="M58 250 L24 236" />
        <path d="M62 290 L22 292" />
        <path d="M80 326 L48 348" />
      </g>
    </svg>
  );
}

/** Kilat kecil kuning (aksen ala poster) */
export function Spark({ className = "", color = "#ffd84d" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 60 30" className={className} aria-hidden="true">
      <path d="M2 18 L26 4 L24 13 L58 6 L32 26 L35 17 Z" fill={color} />
    </svg>
  );
}
