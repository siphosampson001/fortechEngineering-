import type { ServiceItem } from '../data/siteData';

interface ServiceSchematicProps {
  type: NonNullable<ServiceItem['schematicType']>;
  number: string;
  title: string;
}

export function ServiceSchematic({ type, number, title }: ServiceSchematicProps) {
  return (
    <div
      className="schematic-grid-dark relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden border border-[#2B3543] p-6"
      role="img"
      aria-label={`Technical schematic illustration for ${title}`}
    >
      <div className="flex items-center justify-between text-xs font-mono text-[#B4BCC6]">
        <span>FIG {number}</span>
        <span>TECHNICAL SCHEMATIC</span>
      </div>

      <div className="my-auto flex items-center justify-center py-4">
        {type === 'project-management' && (
          <svg viewBox="0 0 360 180" className="h-full w-full max-w-[340px]" fill="none">
            <line x1="20" y1="145" x2="340" y2="145" stroke="#424F61" strokeWidth="1" />
            <line x1="20" y1="30" x2="20" y2="145" stroke="#424F61" strokeWidth="1" />
            <rect x="40" y="48" width="84" height="16" fill="#2B3543" stroke="#B4BCC6" strokeWidth="1" />
            <rect x="96" y="76" width="118" height="16" fill="#1D3B5C" stroke="#B4BCC6" strokeWidth="1" />
            <rect x="176" y="104" width="136" height="16" fill="#D95D1E" fillOpacity="0.88" stroke="#EA7336" strokeWidth="1" />
            <line x1="124" y1="56" x2="124" y2="76" stroke="#D95D1E" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="214" y1="84" x2="214" y2="104" stroke="#D95D1E" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="40" cy="145" r="3" fill="#B4BCC6" />
            <circle cx="124" cy="145" r="3" fill="#B4BCC6" />
            <circle cx="214" cy="145" r="3" fill="#B4BCC6" />
            <circle cx="312" cy="145" r="3" fill="#D95D1E" />
            <text x="40" y="40" fill="#B4BCC6" fontSize="9" fontFamily="IBM Plex Mono">SCOPING &amp; DESIGN</text>
            <text x="96" y="68" fill="#B4BCC6" fontSize="9" fontFamily="IBM Plex Mono">EXECUTION &amp; QA</text>
            <text x="176" y="136" fill="#EA7336" fontSize="9" fontFamily="IBM Plex Mono">COMMISSIONING</text>
          </svg>
        )}

        {type === 'component-repairs' && (
          <svg viewBox="0 0 360 180" className="h-full w-full max-w-[340px]" fill="none">
            <circle cx="130" cy="90" r="54" stroke="#B4BCC6" strokeWidth="1.2" />
            <circle cx="130" cy="90" r="36" stroke="#424F61" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="130" cy="90" r="18" stroke="#D95D1E" strokeWidth="1.5" />
            <line x1="58" y1="90" x2="202" y2="90" stroke="#424F61" strokeWidth="1" />
            <line x1="130" y1="18" x2="130" y2="162" stroke="#424F61" strokeWidth="1" />
            <rect x="220" y="52" width="110" height="76" stroke="#B4BCC6" strokeWidth="1.2" />
            <line x1="220" y1="74" x2="330" y2="74" stroke="#424F61" strokeWidth="1" />
            <line x1="220" y1="106" x2="330" y2="106" stroke="#424F61" strokeWidth="1" />
            <line x1="184" y1="72" x2="220" y2="72" stroke="#D95D1E" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="184" y1="108" x2="220" y2="108" stroke="#D95D1E" strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="234" y="93" fill="#B4BCC6" fontSize="9" fontFamily="IBM Plex Mono">SECTION A-A</text>
          </svg>
        )}

        {type === 'corrosion-protection' && (
          <svg viewBox="0 0 360 180" className="h-full w-full max-w-[340px]" fill="none">
            <rect x="40" y="102" width="280" height="40" fill="#2B3543" stroke="#B4BCC6" strokeWidth="1.2" />
            <rect x="40" y="80" width="280" height="22" fill="#1D3B5C" stroke="#B4BCC6" strokeWidth="1" />
            <rect x="40" y="62" width="280" height="18" fill="#424F61" stroke="#B4BCC6" strokeWidth="1" />
            <rect x="40" y="48" width="280" height="14" fill="#D95D1E" fillOpacity="0.82" stroke="#EA7336" strokeWidth="1" />
            <line x1="280" y1="36" x2="280" y2="152" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="2 3" />
            <text x="48" y="38" fill="#EA7336" fontSize="9" fontFamily="IBM Plex Mono">PROTECTIVE TOPCOAT</text>
            <text x="48" y="74" fill="#ECEEF2" fontSize="8.5" fontFamily="IBM Plex Mono">INTERMEDIATE BARRIER</text>
            <text x="48" y="94" fill="#ECEEF2" fontSize="8.5" fontFamily="IBM Plex Mono">PRIMER COAT</text>
            <text x="48" y="126" fill="#B4BCC6" fontSize="9" fontFamily="IBM Plex Mono">PREPARED STEEL SUBSTRATE</text>
          </svg>
        )}

        {type === 'dewatering' && (
          <svg viewBox="0 0 360 180" className="h-full w-full max-w-[340px]" fill="none">
            <path d="M24 66 H108 L162 128 H198 L252 66 H336" stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M24 88 H98 L154 148 H206 L262 88 H336" stroke="#424F61" strokeWidth="1.2" />
            <path d="M126 98 H234" stroke="#3B82F6" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="5 4" />
            <path d="M138 112 H222" stroke="#3B82F6" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="180" y1="28" x2="180" y2="154" stroke="#D95D1E" strokeOpacity="0.65" strokeWidth="1" strokeDasharray="4 4" />
            <text x="26" y="54" fill="#B4BCC6" fontSize="9" fontFamily="IBM Plex Mono">REINFORCED SLAB</text>
            <text x="256" y="54" fill="#B4BCC6" fontSize="9" fontFamily="IBM Plex Mono">CONCRETE APRON</text>
            <text x="134" y="166" fill="#EA7336" fontSize="9" fontFamily="IBM Plex Mono">V-DRAIN INVERT PROFILE</text>
          </svg>
        )}

        {type === 'safety-products' && (
          <svg viewBox="0 0 360 180" className="h-full w-full max-w-[340px]" fill="none">
            <polygon points="180,26 276,80 244,148 116,148 84,80" stroke="#B4BCC6" strokeWidth="1.2" fill="#1A222C" />
            <polygon points="180,46 254,88 228,136 132,136 106,88" stroke="#D95D1E" strokeWidth="1.4" />
            <line x1="84" y1="80" x2="276" y2="80" stroke="#424F61" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="180" y1="26" x2="180" y2="148" stroke="#424F61" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="180" cy="80" r="14" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx="180" cy="80" r="4" fill="#D95D1E" />
            <text x="122" y="166" fill="#B4BCC6" fontSize="9" fontFamily="IBM Plex Mono">IMPACT GUARD ENVELOPE</text>
          </svg>
        )}

        {type === 'saint-gobain' && (
          <svg viewBox="0 0 360 180" className="h-full w-full max-w-[340px]" fill="none">
            <rect x="64" y="32" width="16" height="118" fill="#B4BCC6" fillOpacity="0.85" />
            <rect x="86" y="32" width="44" height="118" fill="none" stroke="#424F61" strokeWidth="1.2" />
            <path d="M90 42 C102 36, 114 48, 126 42 M90 58 C102 52, 114 64, 126 58 M90 74 C102 68, 114 80, 126 74 M90 90 C102 84, 114 96, 126 90 M90 106 C102 100, 114 112, 126 106 M90 122 C102 116, 114 128, 126 122 M90 138 C102 132, 114 144, 126 138" stroke="#D95D1E" strokeWidth="1.2" />
            <rect x="136" y="32" width="16" height="118" fill="#B4BCC6" fillOpacity="0.85" />
            <line x1="176" y1="54" x2="210" y2="54" stroke="#B4BCC6" strokeWidth="1" />
            <line x1="176" y1="90" x2="210" y2="90" stroke="#D95D1E" strokeWidth="1" />
            <line x1="176" y1="126" x2="210" y2="126" stroke="#B4BCC6" strokeWidth="1" />
            <text x="218" y="57" fill="#ECEEF2" fontSize="9" fontFamily="IBM Plex Mono">DRY-LINING BOARD</text>
            <text x="218" y="93" fill="#EA7336" fontSize="9" fontFamily="IBM Plex Mono">THERMAL / ACOUSTIC</text>
            <text x="218" y="129" fill="#B4BCC6" fontSize="9" fontFamily="IBM Plex Mono">FIRE-RATED ASSEMBLY</text>
          </svg>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[#2B3543] pt-3 text-xs text-[#B4BCC6]">
        <span className="truncate font-medium text-white">{title}</span>
        <span className="shrink-0 font-mono text-[11px] uppercase text-[#7B8797]">Fortech</span>
      </div>
    </div>
  );
}
