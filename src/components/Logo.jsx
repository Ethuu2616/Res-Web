// Flavoria badge logo — inlined SVG, no external file needed

export default function Logo({ size = 44 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      width={size}
      height={size}
      aria-label="Inquib Restaurant logo"
      role="img"
    >
      {/* Outer orange ring */}
      <circle cx="100" cy="100" r="98" fill="#E8600A"/>
      {/* Cream inner fill */}
      <circle cx="100" cy="100" r="88" fill="#FFF3E8"/>
      {/* Dashed inner border */}
      <circle cx="100" cy="100" r="82" fill="none" stroke="#E8600A" strokeWidth="2.5" strokeDasharray="6 5"/>

      {/* Hat band */}
      <rect x="62" y="72" width="76" height="16" rx="8" fill="#2F4A12"/>
      {/* Hat puffs */}
      <circle cx="74"  cy="62" r="20" fill="#E8600A"/>
      <circle cx="126" cy="62" r="20" fill="#E8600A"/>
      <circle cx="100" cy="52" r="24" fill="#E8600A"/>
      {/* Hat crease lines */}
      <line x1="94"  y1="58" x2="94"  y2="72" stroke="#FFDDC0" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="100" y1="55" x2="100" y2="72" stroke="#FFDDC0" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="106" y1="58" x2="106" y2="72" stroke="#FFDDC0" strokeWidth="2.5" strokeLinecap="round"/>

      {/* Face */}
      <circle cx="100" cy="112" r="28" fill="#FDDBB4"/>
      {/* Cheek blush */}
      <ellipse cx="82"  cy="118" rx="6" ry="4" fill="#F4A56A" opacity="0.55"/>
      <ellipse cx="118" cy="118" rx="6" ry="4" fill="#F4A56A" opacity="0.55"/>
      {/* Eyes */}
      <path d="M89 108 Q93 104 97 108"   fill="none" stroke="#2D1A0E" strokeWidth="3" strokeLinecap="round"/>
      <path d="M103 108 Q107 104 111 108" fill="none" stroke="#2D1A0E" strokeWidth="3" strokeLinecap="round"/>
      {/* Moustache */}
      <path d="M83 122 Q91 115 100 120 Q109 115 117 122" fill="#4A2010" stroke="#4A2010" strokeWidth="1"/>
      {/* Smile */}
      <path d="M92 130 Q100 136 108 130" fill="none" stroke="#C06030" strokeWidth="2.5" strokeLinecap="round"/>

      {/* Bow tie */}
      <path d="M82 148 L95 142 L95 154 Z" fill="#E8600A"/>
      <path d="M118 148 L105 142 L105 154 Z" fill="#E8600A"/>
      <circle cx="100" cy="148" r="5" fill="#E8600A"/>
      <circle cx="100" cy="148" r="3" fill="#CF5008"/>

      {/* Fork (left) */}
      <g transform="translate(52 148) rotate(-18)">
        <rect x="-5" y="-50" width="10" height="38" rx="5" fill="#2F4A12"/>
        <rect x="-4" y="-66" width="8"  height="18" rx="3" fill="#2F4A12"/>
        <rect x="-9"  y="-98" width="5" height="34" rx="2.5" fill="#2F4A12"/>
        <rect x="-2"  y="-98" width="5" height="34" rx="2.5" fill="#2F4A12"/>
        <rect x="5"   y="-98" width="5" height="34" rx="2.5" fill="#2F4A12"/>
      </g>

      {/* Spoon (right) */}
      <g transform="translate(148 148) rotate(18)">
        <rect x="-5" y="-50" width="10" height="38" rx="5" fill="#2F4A12"/>
        <rect x="-4" y="-68" width="8"  height="20" rx="3" fill="#2F4A12"/>
        <ellipse cx="0"  cy="-83" rx="13" ry="17" fill="#2F4A12"/>
        <ellipse cx="-3" cy="-88" rx="4"  ry="6"  fill="#4a7a30" opacity="0.5"/>
      </g>
    </svg>
  )
}
