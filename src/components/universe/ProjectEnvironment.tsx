import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  Lock,
  Orbit,
  Shield,
} from 'lucide-react';
import type { ProjectItem } from '../../data/projects';

interface ProjectEnvironmentProps {
  project: ProjectItem;
  onBack: () => void;
}

export function ProjectEnvironment({ project, onBack }: ProjectEnvironmentProps) {
  return (
    <motion.section
      key={project.id}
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

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[#D6C4A1]/40 bg-[#202026] px-3 py-1 font-mono text-xs text-[#D6C4A1]">
            {project.visibility}
          </span>
          {project.metricsBadge && (
            <span className="rounded-full border border-[#2E2E36] bg-[#141417] px-3 py-1 font-mono text-xs text-[#ACA9A2]">
              {project.metricsBadge}
            </span>
          )}
        </div>
      </div>

      {/* Distinct Project-Specific Interactive Environment */}
      <div className="rounded-lg border border-[#2E2E36] bg-[#141417] p-6 md:p-8">
        <div className="border-b border-[#2E2E36] pb-6">
          <span className="font-mono text-xs text-[#D6C4A1]">
            {project.repoFullName ? `~/projects/${project.repoFullName}` : `~/projects/${project.id}`}
          </span>
          <h1 className="mt-2 font-headline text-3xl font-bold text-[#F2EFE9] md:text-4xl">
            {project.title}
          </h1>
          <p className="mt-1.5 text-base text-[#D6C4A1]">{project.subtitle}</p>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[#ACA9A2]">
            {project.description}
          </p>
        </div>

        <div className="my-6">
          <ProjectSpecificScene project={project} />
        </div>

        <div className="grid grid-cols-1 gap-6 border-t border-[#2E2E36] pt-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D6C4A1]">
              Verified Implementation Highlights
            </h2>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#F2EFE9]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D6C4A1]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-md border border-[#2E2E36] bg-[#18181C] p-5 lg:col-span-5">
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D6C4A1]">
                Technology Stack
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-sm border border-[#2E2E36] bg-[#202026] px-2.5 py-1 font-mono text-xs text-[#F2EFE9]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-[#2E2E36] pt-4">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded bg-[#D6C4A1] px-4 py-2 text-xs font-medium text-[#12100C] transition-colors hover:bg-[#E5D6B8]"
              >
                {project.visibility === 'Private' ? (
                  <Lock className="h-3.5 w-3.5" />
                ) : (
                  <Code2 className="h-3.5 w-3.5" />
                )}
                <span>
                  {project.visibility === 'Private' ? 'View Private Repo' : 'Open GitHub Repository'}
                </span>
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded border border-[#2E2E36] bg-[#202026] px-4 py-2 text-xs font-medium text-[#F2EFE9] transition-colors hover:border-[#D6C4A1]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function ProjectSpecificScene({ project }: { project: ProjectItem }) {
  const [alertFilter, setAlertFilter] = useState<'all' | 'high'>('all');
  const [cubeCells, setCubeCells] = useState<boolean[]>(() => Array.from({ length: 25 }, (_, i) => i % 3 === 0));

  if (project.id === 'finomaly') {
    const alerts = [
      { id: 'TX-9041', reason: 'Unusual transaction amount', level: 'high', score: 88 },
      { id: 'TX-9042', reason: 'New device fingerprint', level: 'high', score: 74 },
      { id: 'TX-9043', reason: 'Verified routine transfer', level: 'low', score: 14 },
    ].filter((a) => alertFilter === 'all' || a.level === 'high');

    return (
      <div className="rounded-md border border-[#2E2E36] bg-[#0E0E10] p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-[#D6C4A1]" />
            <span className="font-mono text-xs font-semibold text-[#F2EFE9]">
              BANKING CYBERSECURITY MONITORING ENVIRONMENT
            </span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setAlertFilter('all')}
              className={`rounded px-2.5 py-1 font-mono text-[11px] ${
                alertFilter === 'all' ? 'bg-[#D6C4A1] text-[#12100C]' : 'bg-[#18181C] text-[#ACA9A2]'
              }`}
            >
              All Alerts
            </button>
            <button
              type="button"
              onClick={() => setAlertFilter('high')}
              className={`rounded px-2.5 py-1 font-mono text-[11px] ${
                alertFilter === 'high' ? 'bg-[#D6C4A1] text-[#12100C]' : 'bg-[#18181C] text-[#ACA9A2]'
              }`}
            >
              High Risk Only
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <img
            src="/assets/finomaly.svg"
            alt="Finomaly risk monitoring dashboard"
            className="w-full rounded border border-[#2E2E36]"
          />
          <div className="space-y-2.5">
            {alerts.map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between rounded border border-[#2E2E36] bg-[#141417] px-3.5 py-2.5 font-mono text-xs"
              >
                <div>
                  <span className="text-[#D6C4A1]">{a.id}</span>
                  <span className="ml-2 text-[#F2EFE9]">{a.reason}</span>
                </div>
                <span className="text-[#ACA9A2]">Risk {a.score}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'ai-lab-magic') {
    const models = [
      { label: 'Random Forest', auc: '0.9327', pct: 93 },
      { label: 'Keras MLP', auc: '0.9289', pct: 92 },
      { label: 'SVM (RBF)', auc: '0.9283', pct: 92 },
      { label: 'Logistic Regression', auc: '0.8349', pct: 83 },
    ];
    return (
      <div className="rounded-md border border-[#2E2E36] bg-[#0E0E10] p-5">
        <div className="mb-4 flex items-center gap-2">
          <Orbit className="h-4 w-4 text-[#D6C4A1]" />
          <span className="font-mono text-xs font-semibold text-[#F2EFE9]">
            SCIENTIFIC PARTICLE &amp; GAMMA TELESCOPE RESEARCH ENVIRONMENT
          </span>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-3 rounded border border-[#2E2E36] bg-[#141417] p-4">
            <p className="font-mono text-xs text-[#D6C4A1]">UCI MAGIC Dataset · 19,020 Events · 10 Hillas Features</p>
            {models.map((m) => (
              <div key={m.label} className="space-y-1">
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-[#F2EFE9]">{m.label}</span>
                  <span className="text-[#D6C4A1]">ROC-AUC {m.auc}</span>
                </div>
                <div className="h-2 rounded bg-[#202026]">
                  <div className="h-2 rounded bg-[#D6C4A1]" style={{ width: `${m.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-between rounded border border-[#2E2E36] bg-[#141417] p-4 font-mono text-xs text-[#ACA9A2]">
            <p className="text-[#F2EFE9]">Pipeline Stages:</p>
            <p>1. Duplicate removal (19,020 → 18,905 rows)</p>
            <p>2. Stratified 60 / 20 / 20 split + StandardScaler</p>
            <p>3. In-fold RandomOverSampler + 5-fold GridSearchCV</p>
            <p>4. 6-page Streamlit app + Docker container</p>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'pakistan-transparent-web' || project.id === 'paktransparent-app') {
    const metrics = [
      { label: 'Road & Infrastructure', pct: 72 },
      { label: 'Education Facilities', pct: 45 },
      { label: 'Clean Water Supply', pct: 88 },
      { label: 'Healthcare Units', pct: 30 },
    ];
    return (
      <div className="rounded-md border border-[#2E2E36] bg-[#0E0E10] p-5">
        <div className="mb-4 flex items-center gap-2">
          <Database className="h-4 w-4 text-[#D6C4A1]" />
          <span className="font-mono text-xs font-semibold text-[#F2EFE9]">
            DIGITAL GOVERNANCE &amp; FINANCIAL TRANSPARENCY ENVIRONMENT
          </span>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <img
            src="/assets/pakistan-transparent.svg"
            alt="Pakistan Transparent financial tracker"
            className="w-full rounded border border-[#2E2E36]"
          />
          <div className="space-y-3 rounded border border-[#2E2E36] bg-[#141417] p-4">
            {metrics.map((m) => (
              <div key={m.label} className="space-y-1">
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-[#F2EFE9]">{m.label}</span>
                  <span className="text-[#D6C4A1]">{m.pct}%</span>
                </div>
                <div className="h-2 rounded bg-[#202026]">
                  <div className="h-2 rounded bg-[#D6C4A1]" style={{ width: `${m.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.id === '3d-cube-puzzle-webxr') {
    return (
      <div className="rounded-md border border-[#2E2E36] bg-[#0E0E10] p-5">
        <p className="mb-3 font-mono text-xs text-[#D6C4A1]">
          INTERACTIVE 5×5 FACE PREVIEW · CLICK CELLS TO TOGGLE VOXEL STATE
        </p>
        <div className="grid w-fit grid-cols-5 gap-2">
          {cubeCells.map((active, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Toggle cube cell ${idx + 1}`}
              onClick={() =>
                setCubeCells((prev) => prev.map((v, i) => (i === idx ? !v : v)))
              }
              className={`h-10 w-10 rounded border transition-colors ${
                active
                  ? 'border-[#D6C4A1] bg-[#D6C4A1]'
                  : 'border-[#2E2E36] bg-[#18181C] hover:border-[#D6C4A1]/60'
              }`}
            />
          ))}
        </div>
      </div>
    );
  }

  if (project.visualAsset) {
    return (
      <img
        src={project.visualAsset}
        alt={`${project.title} environment`}
        className="max-h-72 w-full rounded-md border border-[#2E2E36] object-cover"
      />
    );
  }

  return (
    <div className="rounded-md border border-[#2E2E36] bg-[#0E0E10] p-5 font-mono text-xs text-[#ACA9A2]">
      <span className="text-[#D6C4A1]">$ inspect {project.repoFullName ?? project.id}</span>
      <p className="mt-2 text-[#F2EFE9]">
        Categories: {project.categories.join(' · ')}
      </p>
    </div>
  );
}
