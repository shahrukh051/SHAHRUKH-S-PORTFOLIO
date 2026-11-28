import { useState } from 'react';

/**
 * Frosted translucent poly project dossier with peeking inner sheets,
 * ribbed spine, metallic paperclip, and binder clip.
 */
export default function ProjectDossier({ project, index = 0, interactive = false, onSelect }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: interactive ? -8 : 0, gx: 30, gy: 25 });

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * (interactive ? 14 : 9),
      ry: (nx - 0.5) * (interactive ? 20 : 12),
      gx: nx * 100,
      gy: ny * 100
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: interactive ? -8 : 0, gx: 30, gy: 25 });
  };

  const style = {
    '--dossier-tint': project.accentColor,
    '--dossier-deep': project.spineColor,
    '--gx': `${tilt.gx}%`,
    '--gy': `${tilt.gy}%`,
    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
  };

  const Tag = onSelect ? 'button' : 'div';
  const dropCode = `PROJECT ${String(index + 1).padStart(2, '0')}`;

  return (
    <Tag
      type={onSelect ? 'button' : undefined}
      className={`dossier ${interactive ? 'dossier--inspect' : 'dossier--grid'} dossier--${project.theme}`}
      style={style}
      onClick={onSelect ? () => onSelect(project) : undefined}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      aria-label={onSelect ? `Inspect ${project.title}` : project.title}
    >
      {/* Loose inner sheets peeking behind the frosted poly sleeve */}
      <span className="dossier-sheet dossier-sheet--back" aria-hidden="true" />
      <span className="dossier-sheet dossier-sheet--tab" aria-hidden="true" />
      <span className="dossier-inner-doc" aria-hidden="true" />

      {/* Main translucent frosted cover */}
      <span className="dossier-cover">
        <span className="dossier-spine-ribs" aria-hidden="true" />
        <span className="dossier-sheen" aria-hidden="true" />

        <span className="dossier-cover-content">
          <span className="dossier-meta">
            <span className="dossier-code">{dropCode}</span>
            <span className="dossier-category">{project.category}</span>
            <span className="dossier-year">SHAHRUKH · {project.year}</span>
          </span>

          <span className="dossier-bottom">
            <span className="dossier-tag">
              {interactive ? project.tech?.join(' · ') : 'CLICK TO INSPECT'}
            </span>
            <span className="dossier-title">{project.title}</span>
          </span>
        </span>
      </span>

      {/* Top-left silver paperclip */}
      <svg className="dossier-paperclip" viewBox="0 0 36 86" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`clip-${project.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#a7b1b8" />
            <stop offset="100%" stopColor="#5e676e" />
          </linearGradient>
        </defs>
        <path
          d="M12 64 V20 C12 10 26 10 26 20 V68 C26 78 8 78 8 66 V24 C8 17 19 17 19 24 V56"
          stroke={`url(#clip-${project.id})`}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Right-edge binder clip */}
      <span className="dossier-binder-clip" aria-hidden="true">
        <svg className="binder-handles" viewBox="0 0 46 36" fill="none">
          <path
            d="M42 12 L15 5 C7 4 4 12 11 16 L42 18"
            stroke="#c8d0d6"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M42 24 L15 31 C7 32 4 24 11 20 L42 18"
            stroke="#9ca5ac"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
        <span className="binder-jaw" />
      </span>
    </Tag>
  );
}

