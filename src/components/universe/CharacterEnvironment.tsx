import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Code2, Lock, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../../data/projects';
import type { CharacterId, UniverseCharacter } from '../../data/universeCharacters';
import { CharacterArt } from './CharacterArt';

interface CharacterEnvironmentProps {
  character: UniverseCharacter;
  projects: ProjectItem[];
  onBack: () => void;
  onOpenProject: (project: ProjectItem) => void;
}

export function CharacterEnvironment({
  character,
  projects,
  onBack,
  onOpenProject,
}: CharacterEnvironmentProps) {
  const relatedProjects = projects.filter((p) => character.projectIds.includes(p.id));

  return (
    <motion.section
      key={character.id}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.28 }}
      className="relative z-10 mx-auto max-w-6xl px-6 py-8 md:py-12"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded border border-[#2E2E36] bg-[#18181C] px-4 py-2 font-mono text-xs font-medium text-[#F2EFE9] transition-colors hover:border-[#D6C4A1] hover:text-[#D6C4A1]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Universe</span>
        </button>

        <span className="rounded-full border border-[#D6C4A1]/40 bg-[#202026] px-3 py-1 font-mono text-xs text-[#D6C4A1]">
          {character.code} // {character.environmentName}
        </span>
      </div>

      {/* Main Character & Interactive Domain Lab */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="overflow-hidden rounded-lg border border-[#2E2E36] bg-[#141417] lg:col-span-5">
          <CharacterArt id={character.id} size="stage" />
          <div className="border-t border-[#2E2E36] p-6">
            <h1 className="font-headline text-2xl font-bold text-[#F2EFE9]">
              {character.roleTitle}
            </h1>
            <p className="mt-1 font-mono text-xs text-[#D6C4A1]">{character.name}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#ACA9A2]">{character.description}</p>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-7">
          {/* Interactive Domain Simulator */}
          <div className="rounded-lg border border-[#2E2E36] bg-[#141417] p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#2E2E36] pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#D6C4A1]" />
                <h2 className="font-headline text-lg font-semibold text-[#F2EFE9]">
                  {character.interactiveLabel}
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[#7A7770]">INTERACTIVE</span>
            </div>
            <DomainInteractiveLab id={character.id} />
          </div>

          {/* Skills & Actual Experience */}
          <div className="rounded-lg border border-[#2E2E36] bg-[#141417] p-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D6C4A1]">
              Verified Skills &amp; Experience
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#F2EFE9]">
              {character.experienceSummary}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {character.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-sm border border-[#2E2E36] bg-[#202026] px-3 py-1 font-mono text-xs text-[#D6C4A1]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related Projects */}
      <div className="mt-8 rounded-lg border border-[#2E2E36] bg-[#141417] p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#2E2E36] pb-3">
          <h2 className="font-headline text-xl font-semibold text-[#F2EFE9]">
            Related Projects ({relatedProjects.length})
          </h2>
          <span className="font-mono text-xs text-[#ACA9A2]">
            Click a project to open its dedicated environment
          </span>
        </div>

        {relatedProjects.length > 0 ? (
          <div className={`grid grid-cols-1 gap-4 ${relatedProjects.length > 1 ? 'md:grid-cols-2' : ''}`}>
            {relatedProjects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col justify-between gap-4 rounded-md border border-[#2E2E36] bg-[#18181C] p-5 transition-colors hover:border-[#D6C4A1]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-headline text-lg font-semibold text-[#F2EFE9]">
                      {project.title}
                    </h3>
                    <span className="rounded-sm border border-[#2E2E36] bg-[#141417] px-2 py-0.5 font-mono text-[10.5px] text-[#ACA9A2]">
                      {project.visibility}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#ACA9A2]">{project.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="rounded-sm bg-[#202026] px-2 py-0.5 font-mono text-[11px] text-[#D6C4A1]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-[#2E2E36] pt-3">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="inline-flex items-center gap-1.5 rounded bg-[#D6C4A1] px-3.5 py-2 text-xs font-medium text-[#12100C] transition-colors hover:bg-[#E5D6B8]"
                  >
                    <span>Open Environment</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded border border-[#2E2E36] bg-[#202026] px-3.5 py-2 text-xs font-medium text-[#F2EFE9] transition-colors hover:border-[#D6C4A1]"
                  >
                    {project.visibility === 'Private' ? (
                      <Lock className="h-3.5 w-3.5" />
                    ) : (
                      <Code2 className="h-3.5 w-3.5" />
                    )}
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-md border border-dashed border-[#2E2E36] bg-[#18181C] p-5">
            <p className="font-mono text-xs text-[#D6C4A1]">EXPLORATORY RESEARCH TRACK</p>
            <p className="mt-1.5 text-sm text-[#ACA9A2]">
              This is an active exploratory research interest rather than a published repository. Use the interactive circuit lab above to experiment with quantum states.
            </p>
          </div>
        )}
      </div>
    </motion.section>
  );
}

function DomainInteractiveLab({ id }: { id: CharacterId }) {
  const [cyberMode, setCyberMode] = useState<'normal' | 'anomaly'>('anomaly');
  const [threshold, setThreshold] = useState(0.5);
  const [archLayer, setArchLayer] = useState(0);
  const [apiRoute, setApiRoute] = useState('/api/v1/transactions/score');
  const [spaceSignal, setSpaceSignal] = useState<'gamma' | 'hadron'>('gamma');
  const [qubitSuperposition, setQubitSuperposition] = useState(true);
  const [measuredState, setMeasuredState] = useState<'0' | '1' | null>(null);

  if (id === 'cybersecurity') {
    const score = cyberMode === 'anomaly' ? 84 : 12;
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCyberMode('normal')}
            className={`rounded px-3 py-1.5 font-mono text-xs ${
              cyberMode === 'normal'
                ? 'bg-[#D6C4A1] font-semibold text-[#12100C]'
                : 'border border-[#2E2E36] bg-[#18181C] text-[#ACA9A2]'
            }`}
          >
            Verified Transaction
          </button>
          <button
            type="button"
            onClick={() => setCyberMode('anomaly')}
            className={`rounded px-3 py-1.5 font-mono text-xs ${
              cyberMode === 'anomaly'
                ? 'bg-[#D6C4A1] font-semibold text-[#12100C]'
                : 'border border-[#2E2E36] bg-[#18181C] text-[#ACA9A2]'
            }`}
          >
            Simulate Velocity Spike
          </button>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded border border-[#2E2E36] bg-[#0E0E10] p-3">
            <span className="font-mono text-[11px] text-[#7A7770]">RISK SCORE</span>
            <div className="mt-1 font-headline text-2xl font-bold text-[#D6C4A1]">{score}/100</div>
          </div>
          <div className="rounded border border-[#2E2E36] bg-[#0E0E10] p-3">
            <span className="font-mono text-[11px] text-[#7A7770]">AUTH &amp; HASH</span>
            <div className="mt-1 font-mono text-xs text-[#F2EFE9]">Argon2id + JWT (30m)</div>
          </div>
          <div className="rounded border border-[#2E2E36] bg-[#0E0E10] p-3">
            <span className="font-mono text-[11px] text-[#7A7770]">STATUS</span>
            <div className="mt-1 font-mono text-xs text-[#D6C4A1]">
              {cyberMode === 'anomaly' ? 'FLAGGED → AUDIT LOGGED' : 'CLEARED → VERIFIED'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'ai-ml') {
    const models = [
      { name: 'Random Forest', auc: 0.9327 },
      { name: 'Keras MLP', auc: 0.9289 },
      { name: 'SVM (RBF)', auc: 0.9283 },
      { name: 'Logistic Regression', auc: 0.8349 },
    ];
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <label htmlFor="ai-threshold" className="font-mono text-xs text-[#ACA9A2]">
            Decision Threshold P(signal) ≥ <span className="text-[#D6C4A1]">{threshold.toFixed(2)}</span>
          </label>
          <input
            id="ai-threshold"
            type="range"
            min="0.30"
            max="0.80"
            step="0.05"
            value={threshold}
            onChange={(e) => setThreshold(parseFloat(e.target.value))}
            className="accent-[#D6C4A1]"
          />
        </div>
        <div className="space-y-2">
          {models.map((m) => (
            <div key={m.name} className="space-y-1">
              <div className="flex justify-between font-mono text-xs">
                <span className="text-[#F2EFE9]">{m.name}</span>
                <span className="text-[#D6C4A1]">ROC-AUC {m.auc.toFixed(4)}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded bg-[#202026]">
                <div className="h-full bg-[#D6C4A1]" style={{ width: `${m.auc * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === 'software-engineering') {
    const layers = [
      { name: 'Presentation Layer', detail: 'React / Java Swing / Flutter UI components with strict state isolation.' },
      { name: 'Service & Validation Layer', detail: 'Business workflows, InputValidator, and versioned domain state.' },
      { name: 'Access & Security Layer', detail: 'Role-based AccessController, salted hashing, and session checks.' },
      { name: 'Repository & Storage Layer', detail: 'PostgreSQL, MySQL, LocalFileStorage, and smoke-tested CRUD.' },
    ];
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          {layers.map((l, idx) => (
            <button
              key={l.name}
              type="button"
              onClick={() => setArchLayer(idx)}
              className={`rounded border px-3 py-2 text-left font-mono text-xs transition-colors ${
                archLayer === idx
                  ? 'border-[#D6C4A1] bg-[#D6C4A1] font-semibold text-[#12100C]'
                  : 'border-[#2E2E36] bg-[#18181C] text-[#F2EFE9] hover:border-[#D6C4A1]'
              }`}
            >
              0{idx + 1}. {l.name}
            </button>
          ))}
        </div>
        <p className="rounded border border-[#2E2E36] bg-[#0E0E10] p-3 font-mono text-xs text-[#ACA9A2]">
          {layers[archLayer].detail}
        </p>
      </div>
    );
  }

  if (id === 'backend') {
    const routes = [
      { path: '/api/v1/transactions/score', db: 'PostgreSQL + Redis', status: '200 OK · 18ms' },
      { path: '/api/v1/feedback/analytics', db: 'MySQL + PHP PDO', status: '200 OK · 24ms' },
      { path: '/api/v1/inquiries/submit', db: 'Firestore + Express', status: '201 Created · 31ms' },
    ];
    const current = routes.find((r) => r.path === apiRoute) ?? routes[0];
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {routes.map((r) => (
            <button
              key={r.path}
              type="button"
              onClick={() => setApiRoute(r.path)}
              className={`rounded border px-3 py-1.5 font-mono text-xs ${
                apiRoute === r.path
                  ? 'border-[#D6C4A1] bg-[#D6C4A1] font-semibold text-[#12100C]'
                  : 'border-[#2E2E36] bg-[#18181C] text-[#ACA9A2]'
              }`}
            >
              {r.path}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-[#2E2E36] bg-[#0E0E10] p-3 font-mono text-xs">
          <span className="text-[#F2EFE9]">STORE: {current.db}</span>
          <span className="text-[#D6C4A1]">{current.status}</span>
        </div>
      </div>
    );
  }

  if (id === 'space-tech') {
    return (
      <div className="space-y-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSpaceSignal('gamma')}
            className={`rounded px-3 py-1.5 font-mono text-xs ${
              spaceSignal === 'gamma'
                ? 'bg-[#D6C4A1] font-semibold text-[#12100C]'
                : 'border border-[#2E2E36] bg-[#18181C] text-[#ACA9A2]'
            }`}
          >
            Gamma Signal (g)
          </button>
          <button
            type="button"
            onClick={() => setSpaceSignal('hadron')}
            className={`rounded px-3 py-1.5 font-mono text-xs ${
              spaceSignal === 'hadron'
                ? 'bg-[#D6C4A1] font-semibold text-[#12100C]'
                : 'border border-[#2E2E36] bg-[#18181C] text-[#ACA9A2]'
            }`}
          >
            Hadron Shower (h)
          </button>
        </div>
        <div className="rounded border border-[#2E2E36] bg-[#0E0E10] p-3 font-mono text-xs text-[#ACA9A2]">
          {spaceSignal === 'gamma'
            ? 'Compact elliptical Hillas shower (low fAlpha angle) → Classified as Gamma Ray Signal (astronomy source).'
            : 'Scattered wide Cherenkov footprint (high fAsym / fAlpha) → Classified as Cosmic-Ray Hadron Background.'}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setQubitSuperposition((v) => !v);
            setMeasuredState(null);
          }}
          className="rounded bg-[#D6C4A1] px-3 py-1.5 font-mono text-xs font-semibold text-[#12100C]"
        >
          Apply Hadamard Gate (H)
        </button>
        <button
          type="button"
          onClick={() =>
            setMeasuredState(qubitSuperposition ? (Math.random() > 0.5 ? '1' : '0') : '0')
          }
          className="rounded border border-[#2E2E36] bg-[#18181C] px-3 py-1.5 font-mono text-xs text-[#F2EFE9] hover:border-[#D6C4A1]"
        >
          Measure Qubit
        </button>
      </div>
      <div className="flex items-center gap-3 rounded border border-[#2E2E36] bg-[#0E0E10] p-3 font-mono text-xs text-[#F2EFE9]">
        <CheckCircle2 className="h-4 w-4 text-[#D6C4A1]" />
        <span>
          {measuredState !== null
            ? `Collapsed state: |${measuredState}⟩`
            : qubitSuperposition
              ? 'Superposition: (|0⟩ + |1⟩) / √2 (50% |0⟩, 50% |1⟩)'
              : 'Basis state: |0⟩ (100% |0⟩)'}
        </span>
      </div>
    </div>
  );
}
