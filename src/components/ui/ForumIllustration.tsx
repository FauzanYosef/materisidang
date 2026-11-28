/** Ilustrasi suasana sidang pleno: meja pimpinan, palu, dan barisan peserta */
export function ForumIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 400" className={className} role="img" aria-label="Ilustrasi suasana sidang pleno">
      <rect x="60" y="40" width="400" height="30" fill="#006b3c" />
      <rect x="190" y="50" width="140" height="10" fill="#f3ede3" opacity="0.85" />
      <circle cx="170" cy="118" r="20" fill="#d8d1c4" />
      <rect x="144" y="140" width="52" height="44" rx="12" fill="#8fa398" />
      <circle cx="260" cy="110" r="22" fill="#f3ede3" />
      <rect x="231" y="134" width="58" height="50" rx="13" fill="#d8d1c4" />
      <circle cx="350" cy="118" r="20" fill="#d8d1c4" />
      <rect x="324" y="140" width="52" height="44" rx="12" fill="#8fa398" />
      <rect x="100" y="176" width="320" height="20" fill="#f3ede3" />
      <rect x="120" y="196" width="280" height="54" fill="#d8d1c4" />
      <rect x="232" y="208" width="56" height="28" fill="#006b3c" />
      <g transform="translate(372 154) rotate(-30)">
        <rect x="0" y="0" width="40" height="18" rx="3" fill="#ffd84d" />
        <rect x="16" y="16" width="8" height="40" rx="3" fill="#c9a93a" />
      </g>
      <rect x="366" y="188" width="28" height="8" rx="3" fill="#c9a93a" />
      <g fill="#8fa398">
        <circle cx="110" cy="298" r="14" />
        <circle cx="170" cy="298" r="14" />
        <circle cx="230" cy="298" r="14" />
        <circle cx="350" cy="298" r="14" />
        <circle cx="410" cy="298" r="14" />
      </g>
      <g fill="#4e6b5e">
        <rect x="94" y="314" width="32" height="20" rx="8" />
        <rect x="154" y="314" width="32" height="20" rx="8" />
        <rect x="214" y="314" width="32" height="20" rx="8" />
        <rect x="274" y="314" width="32" height="20" rx="8" />
        <rect x="334" y="314" width="32" height="20" rx="8" />
        <rect x="394" y="314" width="32" height="20" rx="8" />
      </g>
      <circle cx="290" cy="298" r="14" fill="#f3ede3" />
      <rect x="296" y="240" width="7" height="44" rx="3" fill="#f3ede3" />
      <g fill="#33473e">
        <circle cx="140" cy="364" r="13" />
        <circle cx="200" cy="364" r="13" />
        <circle cx="260" cy="364" r="13" />
        <circle cx="320" cy="364" r="13" />
        <circle cx="380" cy="364" r="13" />
      </g>
    </svg>
  );
}
