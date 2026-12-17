import React, { useEffect, useRef, useState } from 'react';
import {
  CONNECT_LINKS,
  EQUITY_EVALS,
  FOURSEAT,
  FOURSEAT_URL,
  MORE_PROJECTS,
  PINNED_OPENSOURCE,
} from '../data/workProjects';

function MpwTitlebar({ title }) {
  return (
    <div className="work-mpw-titlebar">
      <span className="work-mpw-close" aria-hidden="true" />
      <span className="work-mpw-title">{title}</span>
      <span className="work-mpw-zoom" aria-hidden="true" />
    </div>
  );
}

function WorkFinderChrome() {
  return (
    <div className="work-finder-chrome">
      <div className="work-finder-menubar" aria-hidden="true">
        <span>File</span>
        <span>View</span>
        <span className="work-finder-menubar-fill" />
        <span className="work-finder-menubar-pill">Work</span>
      </div>
      <div className="work-finder-path" aria-label="Current folder">
        <img src="/finder-logo-classic.png" alt="" className="work-finder-path-icon" />
        <span>Macintosh HD</span>
        <span className="work-finder-chev">▸</span>
        <span>tyler</span>
        <span className="work-finder-chev">▸</span>
        <strong>Work</strong>
      </div>
    </div>
  );
}

function TechTags({ items }) {
  return (
    <div className="work-tech-tags" aria-label="Tech stack">
      <span className="work-tech-label">Built with</span>
      {items.map((t) => (
        <span key={t} className="work-tech-tag">{t}</span>
      ))}
    </div>
  );
}

function MacButton({ href, children, external = true }) {
  const props = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};
  return (
    <a className="work-card-link work-card-link--mac" href={href} {...props}>
      {children}
    </a>
  );
}

const FOURSEAT_PREVIEW_W = 800;
const FOURSEAT_PREVIEW_H = 500;

function FourSeatMiniPreview() {
  const viewportRef = useRef(null);
  const [previewScale, setPreviewScale] = useState(0.35);

  useEffect(() => {
    const node = viewportRef.current;
    if (!node) return undefined;

    const updateScale = () => {
      const width = node.clientWidth;
      const height = node.clientHeight;
      if (!width || !height) return;
      setPreviewScale(Math.max(width / FOURSEAT_PREVIEW_W, height / FOURSEAT_PREVIEW_H));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={FOURSEAT_URL}
      className="work-fourseat-mini-block"
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="work-fourseat-mini-browser">
        <div className="work-fourseat-mini-chrome" aria-hidden="true">
          <span className="work-fourseat-mini-close" />
          <span className="work-fourseat-mini-url">fourseat.dev</span>
          <span className="work-fourseat-mini-zoom" />
        </div>
        <div className="work-fourseat-mini-viewport" ref={viewportRef}>
          <div
            className="work-fourseat-faux-scale"
            style={{ transform: `scale(${previewScale})` }}
            aria-hidden="true"
          >
            <div className="work-fourseat-faux">
              <div
                className="work-fourseat-faux-bg"
                style={{ backgroundImage: 'url(/work/fourseat/hero-poster.jpg)' }}
              />
              <div className="work-fourseat-faux-scrim" />
              <nav className="work-fourseat-faux-nav">
                <div className="work-fourseat-faux-brand">
                  <img src="/work/fourseat/logo-circle.png" alt="" />
                  <span>fourseat</span>
                </div>
                <div className="work-fourseat-faux-nav-right">
                  <span>Oracle</span>
                  <span className="work-fourseat-faux-nav-hide-sm">How it works</span>
                  <span className="work-fourseat-faux-cta">Get access</span>
                </div>
              </nav>
              <div className="work-fourseat-faux-hero">
                <p className="work-fourseat-faux-eyebrow">The Context Layer</p>
                <p className="work-fourseat-faux-word">fourseat</p>
                <p className="work-fourseat-faux-tag">Built for the modern company</p>
              </div>
            </div>
          </div>
          <div className="work-fourseat-mini-shine" aria-hidden="true" />
        </div>
      </div>
      <span className="work-fourseat-mini-caption">
        Live preview · <strong>fourseat.dev</strong>
      </span>
    </a>
  );
}

function EquityEvalsReport() {
  const [revealed, setRevealed] = useState(0);

  useEffect(() => {
    if (revealed >= EQUITY_EVALS.tasks.length) return undefined;
    const id = window.setTimeout(() => setRevealed((n) => n + 1), 70);
    return () => window.clearTimeout(id);
  }, [revealed]);

  return (
    <div className="work-evals-report" aria-label="Latest eval results">
      <div className="work-evals-scoreboard">
        <div className="work-evals-score-main">
          <span className="work-evals-score-label">Overall</span>
          <span className="work-evals-score-value">{EQUITY_EVALS.score}</span>
        </div>
        <div className="work-evals-score-side">
          <span className="work-evals-pass">{EQUITY_EVALS.cases} pass</span>
          <span className="work-evals-meta">≥ 0.80 threshold · deterministic graders</span>
        </div>
      </div>
      <div className="work-evals-table">
        <div className="work-evals-row work-evals-row--head">
          <span>Task</span>
          <span>Score</span>
        </div>
        {EQUITY_EVALS.tasks.map((task, i) => (
          <div
            key={task.name}
            className={`work-evals-row${i < revealed ? ' work-evals-row--live' : ''}`}
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <span>{task.name}</span>
            <span className="work-evals-row-score">{task.score}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TremorMeshDemo() {
  return (
    <div className="work-oss-demo work-oss-demo--seismic" aria-hidden="true">
      <div className="work-oss-demo-chrome">
        <span className="work-oss-demo-status">
          <span className="work-oss-demo-pulse" />
          sensor mesh · 5 nodes
        </span>
        <span className="work-oss-demo-metric">P-wave 0.31s</span>
      </div>
      <div className="work-seismic-chart">
        <div className="work-seismic-line work-seismic-line--1" />
        <div className="work-seismic-line work-seismic-line--2" />
        <div className="work-seismic-line work-seismic-line--3" />
      </div>
      <div className="work-seismic-nodes">
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className="work-seismic-node"
            style={{ animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </div>
    </div>
  );
}

function TapelineDemo() {
  const ticks = ['142.31', '142.28', '142.35', '142.29', '142.33', '142.30', '142.32', '142.27'];
  return (
    <div className="work-oss-demo work-oss-demo--tape" aria-hidden="true">
      <div className="work-oss-demo-chrome">
        <span className="work-oss-demo-status">
          <span className="work-oss-demo-pulse work-oss-demo-pulse--tape" />
          FPGA · live avg
        </span>
        <span className="work-oss-demo-metric">42 ns/tick</span>
      </div>
      <div className="work-tape-scroll-wrap">
        <div className="work-tape-scroll">
          {[...ticks, ...ticks].map((t, i) => (
            <span key={i} className="work-tape-tick">{t}</span>
          ))}
        </div>
      </div>
      <div className="work-tape-vwap">
        <span className="work-tape-vwap-label">VWAP</span>
        <div className="work-tape-vwap-track">
          <div className="work-tape-vwap-fill" />
        </div>
        <span className="work-tape-vwap-num">142.302</span>
      </div>
    </div>
  );
}

function LlmfitDemo() {
  const rows = [
    { model: 'Qwen3-8B Q4', fit: 'yes', tok: '48 t/s' },
    { model: 'Llama-3.1-70B Q3', fit: 'tight', tok: '9 t/s' },
    { model: 'DeepSeek-R1-32B', fit: 'no', tok: '—' },
  ];
  return (
    <div className="work-oss-demo work-oss-demo--llmfit" aria-hidden="true">
      <div className="work-oss-demo-chrome">
        <span className="work-oss-demo-status">
          <span className="work-oss-demo-pulse" />
          local probe · 24 GB
        </span>
        <span className="work-oss-demo-metric">Ollama</span>
      </div>
      <div className="work-llmfit-table">
        {rows.map((r) => (
          <div key={r.model} className="work-llmfit-row">
            <span className="work-llmfit-model">{r.model}</span>
            <span className={`work-llmfit-fit work-llmfit-fit--${r.fit}`}>{r.fit}</span>
            <span className="work-llmfit-tok">{r.tok}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HearthDemo() {
  return (
    <div className="work-oss-demo work-oss-demo--hearth" aria-hidden="true">
      <div className="work-oss-demo-chrome">
        <span className="work-oss-demo-status">
          <span className="work-oss-demo-pulse" />
          offline · redacting
        </span>
        <span className="work-oss-demo-metric">0 leaks</span>
      </div>
      <pre className="work-hearth-term">
        <span className="work-hearth-cmd">$ hearth redact notes.md</span>
        {'\n'}
        <span>ssn → [REDACTED]</span>
        {'\n'}
        <span>api_key → [REDACTED]</span>
        {'\n'}
        <span className="work-hearth-ok">2 secrets scrubbed · local only</span>
      </pre>
    </div>
  );
}

const OSS_DEMOS = {
  'tremor-mesh': TremorMeshDemo,
  llmfit: LlmfitDemo,
  tapeline: TapelineDemo,
  hearth: HearthDemo,
};

function OssProjectPanel({ project, panelIndex }) {
  const Demo = OSS_DEMOS[project.id];
  return (
    <article
      className={`work-panel work-panel--oss work-panel--${project.id}`}
      style={{ animationDelay: `${0.1 + panelIndex * 0.05}s` }}
    >
      <div className="work-mpw-shell">
        <MpwTitlebar title={`Macintosh HD:Projects:${project.name}`} />
        <div className="work-mpw-body work-mpw-body--oss">
          <div className="work-panel-head work-panel-head--oss">
            <span className="work-oss-panel-icon" aria-hidden="true">{project.glyph}</span>
            <div>
              <p className="work-card-kicker">Open source</p>
              <h3>{project.title}</h3>
            </div>
          </div>
          <p className="work-card-desc work-card-desc--compact">{project.description}</p>
          {Demo ? <Demo /> : null}
          <div className="work-card-footer">
            <TechTags items={project.tech} />
            <MacButton href={project.url}>View on GitHub →</MacButton>
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectRow({ project, rowIndex }) {
  const href = project.live || project.url;
  const isLink = Boolean(href);
  const Tag = isLink ? 'a' : 'div';
  const linkProps = isLink
    ? { href, target: '_blank', rel: 'noopener noreferrer' }
    : {};
  const liveDomain = project.live
    ? project.live.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : null;
  return (
    <Tag
      className={`work-oss-row${isLink ? '' : ' work-oss-row--private'}`}
      style={{ animationDelay: `${0.08 + rowIndex * 0.05}s` }}
      {...linkProps}
    >
      <span className="work-oss-row-icon" aria-hidden="true">{project.glyph}</span>
      <span className="work-oss-row-main">
        <span className="work-oss-row-name">{project.title}</span>
        <span className="work-oss-row-desc">{project.description}</span>
      </span>
      <span className="work-oss-row-meta">
        <span className="work-oss-row-kind">{project.kind}</span>
        {liveDomain ? (
          <span className="work-live-chip">{liveDomain} ↗</span>
        ) : project.isPrivate ? (
          <span className="work-priv-chip">Private</span>
        ) : (
          <span className="work-oss-row-lang">
            {project.language}
            {project.stars > 0 ? ` · ★ ${project.stars}` : ''}
          </span>
        )}
      </span>
      <span className="work-oss-row-go" aria-hidden="true">{isLink ? '▸' : ''}</span>
    </Tag>
  );
}

function ProjectsFolder() {
  return (
    <article className="work-panel work-panel--folder">
      <div className="work-mpw-shell">
        <MpwTitlebar title="Macintosh HD:tyler:Projects" />
        <div className="work-folder-infobar" aria-hidden="true">
          <span>{MORE_PROJECTS.length} items</span>
          <span>github.com/tylrcc</span>
          <span>lab folder</span>
        </div>
        <div className="work-oss-list work-oss-list--folder">
          {MORE_PROJECTS.map((p, i) => (
            <ProjectRow key={p.id} project={p} rowIndex={i} />
          ))}
        </div>
      </div>
    </article>
  );
}

function ConnectBar() {
  return (
    <section className="work-connect" aria-label="Find me online">
      <span className="work-connect-label">Connect</span>
      <div className="work-connect-links">
        {CONNECT_LINKS.map((l) => (
          <a
            key={l.label}
            className="work-connect-link"
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="work-connect-link-name">{l.label}</span>
            <span className="work-connect-link-handle">{l.handle}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

const WorkApp = () => (
  <div className="mac-content-inner work-app">
    <WorkFinderChrome />

    <header className="work-intro-panel">
      <div className="work-intro-icon" aria-hidden="true">
        <img src="/desktop-icons/work.png" alt="" />
      </div>
      <div>
        <h2>Work</h2>
        <p>
          Products, research, and open source from{' '}
          <a href="https://github.com/tylrcc" target="_blank" rel="noopener noreferrer">@tylrcc</a>.
          {' '}Links open in a new tab.
        </p>
      </div>
    </header>

    <div className="work-stack">
      <div className="work-featured">
        <article className="work-panel work-panel--fourseat">
          <div className="work-mpw-shell">
            <MpwTitlebar title={`Macintosh HD:Projects:${FOURSEAT.name}`} />
            <div className="work-mpw-body">
              <div className="work-panel-head">
                <img src={FOURSEAT.logo} alt="" className="work-panel-logo" />
                <div>
                  <p className="work-card-kicker">{FOURSEAT.kicker}</p>
                  <h3>{FOURSEAT.title}</h3>
                </div>
              </div>
              <p className="work-card-desc work-card-desc--featured">{FOURSEAT.description}</p>
              <div className="work-fourseat-roles" aria-label="Board members">
                {FOURSEAT.roles.map((role) => (
                  <span key={role} className="work-role-chip">
                    {role}
                  </span>
                ))}
              </div>
              <FourSeatMiniPreview />
              <div className="work-card-footer">
                <TechTags items={FOURSEAT.tech} />
                <MacButton href={FOURSEAT.url}>Open fourseat.dev →</MacButton>
              </div>
            </div>
          </div>
        </article>

        <article className="work-panel work-panel--evals">
          <div className="work-mpw-shell">
            <MpwTitlebar title={`Macintosh HD:Projects:${EQUITY_EVALS.name}`} />
            <div className="work-mpw-body work-mpw-body--evals work-mpw-body--featured">
              <div className="work-panel-head">
                <span className="work-panel-logo work-panel-logo--evals" aria-hidden="true">
                  EV
                </span>
                <div>
                  <p className="work-card-kicker">{EQUITY_EVALS.kicker}</p>
                  <h3>{EQUITY_EVALS.title}</h3>
                </div>
              </div>
              <p className="work-card-desc work-card-desc--featured">{EQUITY_EVALS.description}</p>
              <div className="work-evals-wrap">
                <EquityEvalsReport />
              </div>
              <div className="work-card-footer">
                <TechTags items={EQUITY_EVALS.tech} />
                <MacButton href={EQUITY_EVALS.url}>View on GitHub →</MacButton>
              </div>
            </div>
          </div>
        </article>
      </div>

      <div className="work-oss-grid work-oss-grid--four">
        {PINNED_OPENSOURCE.map((project, i) => (
          <OssProjectPanel key={project.id} project={project} panelIndex={i} />
        ))}
      </div>

      <ProjectsFolder />
    </div>

    <ConnectBar />
  </div>
);

export default WorkApp;
