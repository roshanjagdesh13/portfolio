import type { ProjectItem } from '../data/projects';

interface ProjectVisualProps {
  project: ProjectItem;
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  if (project.visualType === 'svg-file' && project.visualAsset) {
    return (
      <div className="relative h-56 w-full overflow-hidden border-b border-[#3E4A3C] bg-[#091009]">
        <img
          src={project.visualAsset}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative h-56 w-full overflow-hidden border-b border-[#3E4A3C] bg-[#091009]">
      {project.visualType === 'magic-gamma' && <MagicGammaSvg />}
      {project.visualType === 'webxr-cube' && <WebXRCubeSvg />}
      {project.visualType === 'flutter-kit' && <FlutterKitSvg />}
      {project.visualType === 'java-fyp' && <JavaFypSvg />}
      {project.visualType === 'ttech-web' && <TtechWebSvg />}
      {project.visualType === 'ttech-private' && <PrivateRepoSvg label="TtechSolutionz · TypeScript" />}
      {project.visualType === 'solve-it' && <PrivateRepoSvg label="Solve-it · Python (MIT)" />}
      {project.visualType === 'codeforces' && (
        <CodeTerminalSvg
          title="Solved-CodeForce"
          items={['Hit_the_Lottery.cpp', 'Sereja_and_Dima.cpp', 'Domino_piling.cpp', 'mex_rose.cpp']}
        />
      )}
      {project.visualType === 'leetcode' && (
        <CodeTerminalSvg
          title="SolveLeetCode_with_RJ"
          items={['TwoSum.cpp', 'MergeIntervals.cpp', 'LRUCache.cpp', 'LeetHub v2 Sync']}
        />
      )}
      {project.visualType === 'github-auto' && <GitHubAutoSvg project={project} />}
    </div>
  );
}

function MagicGammaSvg() {
  return (
    <svg viewBox="0 0 640 320" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="320" fill="#0F150E" />
      <rect x="28" y="24" width="584" height="272" rx="10" fill="#171D16" stroke="#3E4A3C" />
      <text x="48" y="54" fill="#879484" fontSize="11.5" fontFamily="Geist Mono, monospace">
        ~/projects/AI_LAB_Project · ROC CURVES
      </text>
      <text x="48" y="78" fill="#67DF70" fontSize="14" fontWeight="600">
        Random Forest ROC-AUC: 0.9327 (19,020 Events)
      </text>
      <line x1="56" y1="256" x2="320" y2="256" stroke="#3E4A3C" strokeWidth="1.5" />
      <line x1="56" y1="100" x2="56" y2="256" stroke="#3E4A3C" strokeWidth="1.5" />
      <line x1="56" y1="256" x2="320" y2="100" stroke="#879484" strokeDasharray="5 5" strokeWidth="1" />
      <path d="M56,256 Q70,115 320,100" fill="none" stroke="#67DF70" strokeWidth="2.8" />
      <path d="M56,256 Q85,128 320,103" fill="none" stroke="#7BD0FF" strokeWidth="2" />
      <path d="M56,256 Q125,165 320,115" fill="none" stroke="#CEBDFF" strokeWidth="1.8" />

      <text x="360" y="106" fill="#DDE5D8" fontSize="11" fontFamily="Geist Mono, monospace">RF · 0.9327</text>
      <rect x="360" y="114" width="224" height="10" rx="4" fill="#252C24" />
      <rect x="360" y="114" width="210" height="10" rx="4" fill="#67DF70" />

      <text x="360" y="148" fill="#BDCAB8" fontSize="11" fontFamily="Geist Mono, monospace">Keras MLP · 0.9289</text>
      <rect x="360" y="156" width="224" height="10" rx="4" fill="#252C24" />
      <rect x="360" y="156" width="206" height="10" rx="4" fill="#7BD0FF" />

      <text x="360" y="190" fill="#BDCAB8" fontSize="11" fontFamily="Geist Mono, monospace">SVM RBF · 0.9283</text>
      <rect x="360" y="198" width="224" height="10" rx="4" fill="#252C24" />
      <rect x="360" y="198" width="202" height="10" rx="4" fill="#CEBDFF" />

      <text x="360" y="232" fill="#879484" fontSize="11" fontFamily="Geist Mono, monospace">LogReg · 0.8349</text>
      <rect x="360" y="240" width="224" height="10" rx="4" fill="#252C24" />
      <rect x="360" y="240" width="166" height="10" rx="4" fill="#3E4A3C" />
    </svg>
  );
}

function WebXRCubeSvg() {
  const shades = ['#67DF70', '#7BD0FF', '#CEBDFF', '#30372E', '#BDCAB8'];
  return (
    <svg viewBox="0 0 640 320" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="320" fill="#0F150E" />
      <text x="36" y="46" fill="#67DF70" fontSize="12" fontFamily="Geist Mono, monospace">
        ~/projects/3d-cube-puzzle-webxr · 5×5×5 VOXEL GRID
      </text>
      <text x="36" y="68" fill="#BDCAB8" fontSize="13">150 Interactive Cells · PBR Lighting · PWA</text>
      <g transform="translate(235 88)">
        {Array.from({ length: 5 }).map((_, row) =>
          Array.from({ length: 5 }).map((__, col) => (
            <rect
              key={`${row}-${col}`}
              x={col * 34}
              y={row * 34}
              width="28"
              height="28"
              rx="4"
              fill={shades[(row + col) % shades.length]}
              opacity={0.85}
              stroke="#0F150E"
              strokeWidth="2"
            />
          )),
        )}
      </g>
      <rect x="456" y="110" width="144" height="106" rx="8" fill="#171D16" stroke="#3E4A3C" />
      <text x="474" y="140" fill="#879484" fontSize="11" fontFamily="Geist Mono, monospace">RAYCASTING</text>
      <text x="474" y="164" fill="#DDE5D8" fontSize="14" fontWeight="600">VR / AR Ready</text>
      <text x="474" y="190" fill="#7BD0FF" fontSize="11" fontFamily="Geist Mono, monospace">Web Audio API</text>
    </svg>
  );
}

function FlutterKitSvg() {
  return (
    <svg viewBox="0 0 640 320" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="320" fill="#0F150E" />
      <text x="36" y="46" fill="#67DF70" fontSize="12" fontFamily="Geist Mono, monospace">
        ~/projects/paktransparent-app · FLUTTER / DART
      </text>
      <text x="36" y="68" fill="#BDCAB8" fontSize="13">23 Reference Screens · 8 Services · 8 State Stores</text>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${66 + i * 180} 92)`}>
          <rect width="144" height="202" rx="14" fill="#171D16" stroke="#3E4A3C" strokeWidth="2" />
          <rect x="46" y="12" width="52" height="5" rx="2.5" fill="#3E4A3C" />
          <rect x="16" y="34" width="112" height="44" rx="6" fill="#252C24" />
          <rect x="26" y="46" width="68" height="8" rx="4" fill="#67DF70" />
          <rect x="26" y="60" width="44" height="6" rx="3" fill="#879484" />
          <rect x="16" y="92" width="112" height="24" rx="5" fill="#1B2119" />
          <rect x="16" y="124" width="112" height="24" rx="5" fill="#1B2119" />
          <rect x="16" y="158" width="112" height="26" rx="6" fill={i === 1 ? '#67DF70' : '#7BD0FF'} opacity={0.85} />
        </g>
      ))}
    </svg>
  );
}

function JavaFypSvg() {
  const layers = [
    'FypManagementFrame (Swing UI)',
    'ProjectService + InputValidator',
    'AccessController (RBAC)',
    'ProjectRepository + FileStorage',
  ];
  return (
    <svg viewBox="0 0 640 320" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="320" fill="#0F150E" />
      <text x="36" y="46" fill="#67DF70" fontSize="12" fontFamily="Geist Mono, monospace">
        ~/projects/Fyp-management-system · JAVA ARCHITECTURE
      </text>
      <text x="36" y="68" fill="#BDCAB8" fontSize="13">Layered Architecture &amp; CrudAndValidationSmokeTest</text>
      {layers.map((layer, idx) => (
        <g key={layer} transform={`translate(70 ${92 + idx * 52})`}>
          <rect width="500" height="38" rx="6" fill="#171D16" stroke="#3E4A3C" />
          <circle
            cx="24"
            cy="19"
            r="5"
            fill={idx === 0 ? '#67DF70' : idx === 1 ? '#7BD0FF' : idx === 2 ? '#CEBDFF' : '#BDCAB8'}
          />
          <text x="42" y="24" fill="#DDE5D8" fontSize="13" fontFamily="Geist Mono, monospace">{layer}</text>
        </g>
      ))}
    </svg>
  );
}

function TtechWebSvg() {
  return (
    <svg viewBox="0 0 640 320" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="320" fill="#0F150E" />
      <rect x="44" y="34" width="552" height="252" rx="10" fill="#171D16" stroke="#3E4A3C" />
      <rect x="44" y="34" width="552" height="34" rx="10" fill="#1B2119" />
      <circle cx="68" cy="51" r="4.5" fill="#FFB4AB" />
      <circle cx="86" cy="51" r="4.5" fill="#CEBDFF" />
      <circle cx="104" cy="51" r="4.5" fill="#67DF70" />
      <text x="130" y="55" fill="#BDCAB8" fontSize="11" fontFamily="Geist Mono, monospace">
        Khushal404das/Ttech · React 19 + TypeScript
      </text>
      <text x="76" y="114" fill="#DDE5D8" fontSize="22" fontWeight="700">Think. Transform. Trust.</text>
      <text x="76" y="140" fill="#BDCAB8" fontSize="13">SaaS Platforms · Firebase Firestore · WhatsApp &amp; SEO JSON-LD</text>
      <rect x="76" y="172" width="146" height="76" rx="6" fill="#252C24" stroke="#3E4A3C" />
      <rect x="244" y="172" width="146" height="76" rx="6" fill="#252C24" stroke="#3E4A3C" />
      <rect x="412" y="172" width="146" height="76" rx="6" fill="#252C24" stroke="#3E4A3C" />
      <text x="94" y="206" fill="#67DF70" fontSize="12" fontFamily="Geist Mono, monospace">Services</text>
      <text x="262" y="206" fill="#7BD0FF" fontSize="12" fontFamily="Geist Mono, monospace">Case Studies</text>
      <text x="430" y="206" fill="#CEBDFF" fontSize="12" fontFamily="Geist Mono, monospace">Estimator</text>
    </svg>
  );
}

function PrivateRepoSvg({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 640 320" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="320" fill="#0F150E" />
      <rect x="52" y="42" width="536" height="236" rx="10" fill="#171D16" stroke="#3E4A3C" strokeDasharray="6 6" />
      <text x="320" y="142" textAnchor="middle" fill="#CEBDFF" fontSize="12.5" fontFamily="Geist Mono, monospace">
        PRIVATE REPOSITORY
      </text>
      <text x="320" y="174" textAnchor="middle" fill="#DDE5D8" fontSize="21" fontWeight="700">{label}</text>
      <text x="320" y="206" textAnchor="middle" fill="#879484" fontSize="12" fontFamily="Geist Mono, monospace">
        github.com/roshanjagdesh13
      </text>
    </svg>
  );
}

function CodeTerminalSvg({ title, items }: { title: string; items: string[] }) {
  return (
    <svg viewBox="0 0 640 320" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="320" fill="#0F150E" />
      <rect x="40" y="28" width="560" height="264" rx="8" fill="#091009" stroke="#3E4A3C" />
      <text x="64" y="64" fill="#67DF70" fontSize="13" fontFamily="Geist Mono, monospace">$ ls {title}/</text>
      {items.map((item, idx) => (
        <text key={item} x="64" y={108 + idx * 38} fill={idx === 0 ? '#DDE5D8' : '#BDCAB8'} fontSize="15" fontFamily="Geist Mono, monospace">
          ▸ {item}
        </text>
      ))}
    </svg>
  );
}

function GitHubAutoSvg({ project }: { project: ProjectItem }) {
  return (
    <svg viewBox="0 0 640 320" className="h-full w-full" aria-hidden="true">
      <rect width="640" height="320" fill="#0F150E" />
      <rect x="44" y="38" width="552" height="244" rx="10" fill="#171D16" stroke="#3E4A3C" />
      <text x="72" y="84" fill="#67DF70" fontSize="12" fontFamily="Geist Mono, monospace">
        GITHUB AUTO-SYNC // FEATURED REPO
      </text>
      <text x="72" y="132" fill="#DDE5D8" fontSize="24" fontWeight="700">{project.title}</text>
      <text x="72" y="172" fill="#BDCAB8" fontSize="13" fontFamily="Geist Mono, monospace">{project.repoFullName}</text>
      <text x="72" y="228" fill="#7BD0FF" fontSize="13" fontFamily="Geist Mono, monospace">{project.technologies.join(' · ')}</text>
    </svg>
  );
}
