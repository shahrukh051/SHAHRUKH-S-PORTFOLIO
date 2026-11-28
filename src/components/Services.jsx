import { useState } from 'react';

/**
 * Interactive floating 3D dark paper sheet inspired by tactile studio notes
 * and curved Three.js paper specular lighting.
 */
function ServicePaper({ item, index }) {
  const [pointer, setPointer] = useState({ rx: 0, ry: 0, gx: 55, gy: 30, active: false });

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;

    setPointer({
      rx: (0.5 - ny) * 18,
      ry: (nx - 0.5) * 22,
      gx: nx * 100,
      gy: ny * 100,
      active: true
    });
  };

  const handlePointerLeave = () => {
    setPointer({ rx: 0, ry: 0, gx: 55, gy: 30, active: false });
  };

  const style = {
    '--base-tilt': `${item.tilt}deg`,
    '--offset-y': `${item.offsetY}px`,
    '--float-delay': `${index * -1.4}s`,
    '--gx': `${pointer.gx}%`,
    '--gy': `${pointer.gy}%`,
    ...(pointer.active
      ? {
          transform: `translateY(calc(var(--offset-y) - 14px)) rotateX(${pointer.rx}deg) rotateY(${pointer.ry}deg) rotateZ(calc(var(--base-tilt) * 0.35)) scale(1.04)`
        }
      : undefined)
  };

  return (
    <article
      className={`service-paper ${pointer.active ? 'is-active' : ''}`}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Tactile studio pushpin */}
      <span className="paper-pin" aria-hidden="true">
        <span className="paper-pin-head" />
        <span className="paper-pin-stem" />
      </span>

      {/* Curved paper specular sheen & grain */}
      <span className="paper-sheen" aria-hidden="true" />
      <span className="paper-curl" aria-hidden="true" />

      <div className="paper-content">
        <p className="paper-description">{item.description}</p>
        <div className="paper-footer">
          <span className="paper-index">{item.index}</span>
          <h3 className="paper-title">{item.title}</h3>
        </div>
      </div>
    </article>
  );
}

export default function Services({ services }) {
  if (!services?.items?.length) return null;

  return (
    <section id="services" className="section services-section">
      <div className="services-stage">
        {/* Corner editorial annotations */}
        <div className="services-note services-note--top">
          <span className="services-note-marks" aria-hidden="true">× × ×</span>
          <p>{services.topNote}</p>
          <span className="services-note-tag">[Services]</span>
        </div>

        {/* Translucent oversized backdrop typography behind floating papers */}
        <h2 className="services-backdrop-title">{services.backdropText}</h2>

        {/* Floating 3D dark paper sheets */}
        <div className="services-papers-row">
          {services.items.map((item, idx) => (
            <ServicePaper key={item.id} item={item} index={idx} />
          ))}
        </div>

        <div className="services-note services-note--bottom">
          <span className="services-note-marks" aria-hidden="true">× × ×</span>
          <p>{services.bottomNote}</p>
          <span className="services-note-tag">[01 — 0{services.items.length}]</span>
        </div>
      </div>
    </section>
  );
}

