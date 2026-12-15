import { motion } from 'framer-motion';
import type { CharacterId } from '../../data/universeCharacters';

interface CharacterArtProps {
  id: CharacterId;
  size?: 'card' | 'stage';
}

export function CharacterArt({ id, size = 'card' }: CharacterArtProps) {
  const cls = size === 'stage' ? 'h-64 w-full sm:h-72' : 'h-44 w-full';

  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${cls}`}>
      {id === 'cybersecurity' && <CyberCharacterSvg />}
      {id === 'ai-ml' && <AIRobotSvg />}
      {id === 'software-engineering' && <EngineerCharacterSvg />}
      {id === 'backend' && <BackendOperatorSvg />}
      {id === 'space-tech' && <SpaceExplorerSvg />}
      {id === 'quantum-computing' && <QuantumScientistSvg />}
    </div>
  );
}

function CyberCharacterSvg() {
  return (
    <svg viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
      <rect width="280" height="200" fill="#0B0B0D" />
      {/* Rotating security ring */}
      <motion.circle
        cx="140"
        cy="102"
        r="74"
        fill="none"
        stroke="#D6C4A1"
        strokeOpacity="0.32"
        strokeWidth="1.5"
        strokeDasharray="10 6"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '140px 102px' }}
      />
      {/* Encrypted file badges */}
      <motion.g animate={{ y: [-4, 4, -4] }} transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}>
        <rect x="26" y="34" width="52" height="32" rx="5" fill="#18181C" stroke="#D6C4A1" strokeOpacity="0.6" />
        <text x="52" y="54" textAnchor="middle" fill="#D6C4A1" fontSize="9.5" fontFamily="monospace">AES-256</text>
      </motion.g>
      <motion.g animate={{ y: [4, -4, 4] }} transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}>
        <rect x="202" y="132" width="52" height="32" rx="5" fill="#18181C" stroke="#ACA9A2" strokeOpacity="0.6" />
        <text x="228" y="152" textAnchor="middle" fill="#F2EFE9" fontSize="9.5" fontFamily="monospace">JWT LOCK</text>
      </motion.g>
      {/* Cyber Character */}
      <path d="M106,162 C106,132 174,132 174,162 Z" fill="#202026" stroke="#D6C4A1" strokeWidth="1.8" />
      <circle cx="140" cy="96" r="24" fill="#18181C" stroke="#D6C4A1" strokeWidth="2" />
      {/* Cyber Visor */}
      <rect x="124" y="88" width="32" height="11" rx="5" fill="#D6C4A1" />
      <rect x="128" y="91" width="24" height="5" rx="2.5" fill="#12100C" />
      {/* Shield + Lock Emblem */}
      <path d="M214,42 L236,50 L236,68 C236,80 225,88 214,92 C203,88 192,80 192,68 L192,50 Z" fill="#18181C" stroke="#D6C4A1" strokeWidth="1.6" />
      <rect x="207" y="63" width="14" height="11" rx="2" fill="#D6C4A1" />
      <path d="M210,63 V58 A4,4 0 0 1 218,58 V63" fill="none" stroke="#D6C4A1" strokeWidth="1.6" />
    </svg>
  );
}

function AIRobotSvg() {
  return (
    <svg viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
      <rect width="280" height="200" fill="#0B0B0D" />
      {/* Neural network links */}
      <g stroke="#D6C4A1" strokeOpacity="0.35" strokeWidth="1.2">
        <line x1="42" y1="60" x2="96" y2="96" />
        <line x1="42" y1="104" x2="96" y2="96" />
        <line x1="42" y1="146" x2="96" y2="112" />
        <line x1="184" y1="96" x2="238" y2="66" />
        <line x1="184" y1="112" x2="238" y2="138" />
      </g>
      {[
        [42, 60],
        [42, 104],
        [42, 146],
        [238, 66],
        [238, 138],
      ].map(([cx, cy], idx) => (
        <motion.circle
          key={idx}
          cx={cx}
          cy={cy}
          r="5.5"
          fill="#18181C"
          stroke="#D6C4A1"
          strokeWidth="1.8"
          animate={{ scale: [1, 1.28, 1] }}
          transition={{ duration: 2.2, delay: idx * 0.3, repeat: Infinity }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />
      ))}
      {/* AI Robot */}
      <motion.g animate={{ y: [-3, 3, -3] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
        <line x1="140" y1="44" x2="140" y2="62" stroke="#D6C4A1" strokeWidth="2" />
        <circle cx="140" cy="40" r="4" fill="#D6C4A1" />
        <rect x="108" y="62" width="64" height="46" rx="12" fill="#18181C" stroke="#D6C4A1" strokeWidth="2" />
        <rect x="118" y="76" width="44" height="16" rx="6" fill="#0E0E10" stroke="#2E2E36" />
        <circle cx="130" cy="84" r="3.5" fill="#D6C4A1" />
        <circle cx="150" cy="84" r="3.5" fill="#D6C4A1" />
        <rect x="114" y="114" width="52" height="46" rx="10" fill="#202026" stroke="#D6C4A1" strokeWidth="1.6" />
        <rect x="126" y="126" width="28" height="16" rx="4" fill="#0E0E10" />
        <rect x="130" y="131" width="20" height="3" rx="1.5" fill="#D6C4A1" />
        <rect x="130" y="137" width="13" height="2.5" rx="1" fill="#ACA9A2" />
      </motion.g>
    </svg>
  );
}

function EngineerCharacterSvg() {
  return (
    <svg viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
      <rect width="280" height="200" fill="#0B0B0D" />
      {/* Floating code windows */}
      <motion.g animate={{ y: [-3, 3, -3] }} transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}>
        <rect x="24" y="34" width="72" height="48" rx="6" fill="#141417" stroke="#D6C4A1" strokeOpacity="0.65" />
        <text x="34" y="54" fill="#D6C4A1" fontSize="10" fontFamily="monospace">{'{ arch }'}</text>
        <rect x="34" y="62" width="42" height="4" rx="2" fill="#ACA9A2" />
        <rect x="34" y="70" width="28" height="4" rx="2" fill="#7A7770" />
      </motion.g>
      <motion.g animate={{ y: [3, -3, 3] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
        <rect x="184" y="38" width="72" height="48" rx="6" fill="#141417" stroke="#ACA9A2" strokeOpacity="0.6" />
        <text x="194" y="58" fill="#F2EFE9" fontSize="10" fontFamily="monospace">&lt;System/&gt;</text>
        <rect x="194" y="66" width="44" height="4" rx="2" fill="#D6C4A1" />
        <rect x="194" y="74" width="32" height="4" rx="2" fill="#7A7770" />
      </motion.g>
      {/* Engineer Figure + Terminal Desk */}
      <circle cx="140" cy="86" r="20" fill="#18181C" stroke="#D6C4A1" strokeWidth="2" />
      <path d="M126,82 H154" stroke="#D6C4A1" strokeWidth="2" />
      <path d="M110,146 C110,118 170,118 170,146 Z" fill="#202026" stroke="#D6C4A1" strokeWidth="1.6" />
      <rect x="76" y="144" width="128" height="26" rx="5" fill="#141417" stroke="#2E2E36" />
      <rect x="116" y="128" width="48" height="24" rx="4" fill="#0E0E10" stroke="#D6C4A1" />
      <line x1="124" y1="138" x2="156" y2="138" stroke="#D6C4A1" strokeWidth="2" />
    </svg>
  );
}

function BackendOperatorSvg() {
  return (
    <svg viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
      <rect width="280" height="200" fill="#0B0B0D" />
      {/* Server Rack Left & Database Cylinder Right */}
      <rect x="26" y="46" width="48" height="106" rx="6" fill="#141417" stroke="#2E2E36" />
      {[60, 82, 104, 126].map((y, i) => (
        <g key={y}>
          <rect x="34" y={y} width="32" height="12" rx="2" fill="#202026" />
          <circle cx="40" cy={y + 6} r="2.2" fill={i % 2 === 0 ? '#D6C4A1' : '#ACA9A2'} />
        </g>
      ))}
      {/* Database Cylinder */}
      <ellipse cx="228" cy="64" rx="24" ry="8" fill="#202026" stroke="#D6C4A1" strokeWidth="1.5" />
      <path d="M204,64 V136 A24,8 0 0 0 252,136 V64" fill="#141417" stroke="#D6C4A1" strokeWidth="1.5" />
      <ellipse cx="228" cy="100" rx="24" ry="7" fill="none" stroke="#2E2E36" strokeWidth="1.2" />
      {/* Animated Packet Pulses */}
      <motion.circle
        cx="84"
        cy="98"
        r="4"
        fill="#D6C4A1"
        animate={{ cx: [76, 198, 76] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <line x1="76" y1="98" x2="202" y2="98" stroke="#D6C4A1" strokeOpacity="0.3" strokeDasharray="4 4" />
      {/* Operator */}
      <circle cx="140" cy="84" r="20" fill="#18181C" stroke="#D6C4A1" strokeWidth="2" />
      <path d="M108,154 C108,124 172,124 172,154 Z" fill="#202026" stroke="#D6C4A1" strokeWidth="1.6" />
      <rect x="122" y="132" width="36" height="14" rx="3" fill="#0E0E10" stroke="#D6C4A1" />
      <text x="140" y="142" textAnchor="middle" fill="#D6C4A1" fontSize="8.5" fontFamily="monospace">API 200</text>
    </svg>
  );
}

function SpaceExplorerSvg() {
  return (
    <svg viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
      <rect width="280" height="200" fill="#0B0B0D" />
      {/* Spacecraft Cockpit Arc */}
      <ellipse cx="140" cy="100" rx="112" ry="76" fill="#141417" stroke="#2E2E36" strokeWidth="2" />
      {/* Orbiting Satellite */}
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '140px 100px' }}
      >
        <rect x="206" y="42" width="16" height="10" rx="2" fill="#D6C4A1" />
        <rect x="196" y="44" width="8" height="6" fill="#ACA9A2" />
        <rect x="224" y="44" width="8" height="6" fill="#ACA9A2" />
      </motion.g>
      {/* Astronaut Helmet & Suit */}
      <motion.g animate={{ y: [-3, 3, -3] }} transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}>
        <circle cx="140" cy="90" r="26" fill="#202026" stroke="#F2EFE9" strokeWidth="2" />
        <rect x="122" y="78" width="36" height="22" rx="10" fill="#D6C4A1" />
        <rect x="126" y="82" width="28" height="14" rx="7" fill="#12100C" />
        <path d="M108,158 C108,126 172,126 172,158 Z" fill="#18181C" stroke="#D6C4A1" strokeWidth="1.8" />
        <rect x="128" y="134" width="24" height="14" rx="3" fill="#0E0E10" stroke="#D6C4A1" />
      </motion.g>
    </svg>
  );
}

function QuantumScientistSvg() {
  return (
    <svg viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
      <rect width="280" height="200" fill="#0B0B0D" />
      {/* Quantum Orbital Ellipses */}
      <motion.ellipse
        cx="210"
        cy="78"
        rx="36"
        ry="14"
        fill="none"
        stroke="#D6C4A1"
        strokeWidth="1.4"
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '210px 78px' }}
      />
      <motion.ellipse
        cx="210"
        cy="78"
        rx="14"
        ry="36"
        fill="none"
        stroke="#ACA9A2"
        strokeWidth="1.4"
        animate={{ rotate: -360 }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '210px 78px' }}
      />
      <circle cx="210" cy="78" r="5" fill="#D6C4A1" />
      {/* Quantum Circuit Box */}
      <rect x="24" y="42" width="66" height="44" rx="6" fill="#141417" stroke="#2E2E36" />
      <line x1="32" y1="58" x2="82" y2="58" stroke="#ACA9A2" strokeWidth="1.2" />
      <line x1="32" y1="72" x2="82" y2="72" stroke="#ACA9A2" strokeWidth="1.2" />
      <rect x="44" y="51" width="14" height="14" rx="2" fill="#D6C4A1" />
      <text x="51" y="61" textAnchor="middle" fill="#12100C" fontSize="9" fontWeight="700">H</text>
      <circle cx="70" cy="72" r="4" fill="none" stroke="#D6C4A1" strokeWidth="1.4" />
      {/* Scientist Figure */}
      <circle cx="132" cy="86" r="20" fill="#18181C" stroke="#D6C4A1" strokeWidth="2" />
      <path d="M100,156 C100,124 164,124 164,156 Z" fill="#202026" stroke="#D6C4A1" strokeWidth="1.6" />
    </svg>
  );
}
