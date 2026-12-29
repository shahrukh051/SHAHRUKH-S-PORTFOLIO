import { useState } from 'react';

function BarcodeSvg({ id }) {
  const widths = [2, 1, 3, 1, 2, 2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 2, 1, 2, 1, 3, 1, 2, 1, 1, 2, 1, 3, 2, 1];
  let x = 0;
  return (
    <svg className="pass-barcode-svg" viewBox="0 0 112 28" aria-hidden="true">
      {widths.map((w, idx) => {
        const rect = idx % 2 === 0 ? <rect key={`${id}-${idx}`} x={x} y={0} width={w * 2} height={28} fill="#181614" /> : null;
        x += w * 2;
        return rect;
      })}
    </svg>
  );
}

function QrSvg() {
  const cells = [
    [1,1,1,0,1,0,1,1,1],
    [1,0,1,0,0,1,1,0,1],
    [1,1,1,0,1,0,1,1,1],
    [0,0,0,1,0,1,0,0,0],
    [1,0,1,1,1,0,1,0,1],
    [0,1,0,0,1,1,0,1,0],
    [1,1,1,0,1,0,1,0,1],
    [1,0,1,0,0,1,0,1,0],
    [1,1,1,0,1,1,1,0,1]
  ];
  return (
    <svg className="pass-qr-svg" viewBox="0 0 27 27" aria-hidden="true">
      {cells.map((row, r) =>
        row.map((on, c) =>
          on ? <rect key={`${r}-${c}`} x={c * 3} y={r * 3} width={2.7} height={2.7} fill="#181614" /> : null
        )
      )}
    </svg>
  );
}

function StarSeal({ text = 'SR' }) {
  const stars = Array.from({ length: 10 }, (_, i) => {
    const angle = (i * 36 * Math.PI) / 180;
    return {
      cx: 32 + Math.cos(angle) * 24,
      cy: 32 + Math.sin(angle) * 24
    };
  });
  return (
    <svg className="pass-seal-svg" viewBox="0 0 64 64" aria-hidden="true">
      {stars.map((s, idx) => (
        <circle key={idx} cx={s.cx} cy={s.cy} r="2.1" fill="currentColor" />
      ))}
      <text
        x="32"
        y="37"
        textAnchor="middle"
        fontFamily="Anton, Impact, sans-serif"
        fontSize="18"
        letterSpacing="1"
        fill="currentColor"
      >
        {text}
      </text>
    </svg>
  );
}

export default function Hero({ hero }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 35, active: false });

  const handlePointerMove = (event) => {
    if (
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 12,
      ry: (nx - 0.5) * 16,
      gx: nx * 100,
      gy: ny * 100,
      active: true
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 35, active: false });
  };

  return (
    <section id="home" className="section hero hero-pass-section">
      {/* Perimeter Editorial Metadata */}
      <div className="pass-perim pass-perim--vertical" aria-hidden="true">
        <span>SHAHRUKH</span>
        <span>AI / ML</span>
        <span>26</span>
        <span>JAIPUR</span>
        <span>PORTFOLIO</span>
      </div>

      <div className="pass-perim pass-perim--tl" aria-hidden="true">
        <span className="pass-icon-circle">AI</span>
        <span className="pass-icon-circle">3D</span>
        <span className="pass-icon-circle">JS</span>
        <span className="pass-icon-circle">PY</span>
      </div>

      <div className="pass-perim pass-perim--tr">
        <span className="pass-tr-title">{hero.monogram} · {hero.name.toUpperCase()}</span>
        <span className="pass-tr-sub">{hero.locationTag}</span>
      </div>

      <div className="pass-perim pass-perim--bl">
        <span className="pass-brand-mark">{hero.monogram}</span>
        <span className="pass-brand-sub">{hero.name.toUpperCase()}</span>
      </div>

      <a href="#projects" className="pass-perim pass-perim--br" aria-label="Jump to Projects">
        <span className="pass-br-badge">!</span>
        <span className="pass-br-index">{hero.styleCode}</span>
      </a>

      {/* Callout Diagram Stage */}
      <div className="pass-diagram">
        {/* Top Callouts */}
        <div className="callout callout--a" aria-hidden="true">
          <div className="callout-thumb">
            <img src={hero.portraitSrc} alt="" />
          </div>
          <span className="callout-label">a. Portrait</span>
          <span className="callout-line callout-line--down" />
        </div>

        <div className="callout callout--b" aria-hidden="true">
          <span className="callout-box">b. Description</span>
          <span className="callout-line callout-line--down" />
        </div>

        <div className="callout callout--c" aria-hidden="true">
          <div className="callout-seal-outer">
            <StarSeal text={hero.monogram} />
          </div>
          <span className="callout-line callout-line--diag-bl" />
        </div>

        {/* Left & Right Callouts */}
        <div className="callout callout--i" aria-hidden="true">
          <span className="callout-box">i. {hero.role}</span>
          <span className="callout-line callout-line--right" />
        </div>

        <div className="callout callout--d" aria-hidden="true">
          <span className="callout-line callout-line--left" />
          <span className="callout-box">
            d. Material:
            <br />
            Three.js + React
          </span>
        </div>

        <div className="callout callout--e" aria-hidden="true">
          <span className="callout-line callout-line--left" />
          <span className="callout-box">e. Node.js API</span>
        </div>

        {/* Bottom Callouts */}
        <a href="#projects" className="callout callout--h" aria-label="Explore Projects">
          <span className="callout-line callout-line--diag-tr" aria-hidden="true" />
          <span className="callout-barcode-box">
            <BarcodeSvg id="outer" />
            <QrSvg />
          </span>
          <span className="callout-micro">h. projects →</span>
        </a>

        <div className="callout callout--g" aria-hidden="true">
          <span className="callout-line callout-line--up" />
          <span className="callout-symbols-box">
            <span>{hero.monogram}</span>
            <span>AI</span>
            <span>3D</span>
            <span>ML</span>
            <span>UI</span>
          </span>
          <span className="callout-micro">g. credentials</span>
        </div>

        <a
          href={hero.handleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="callout callout--f"
        >
          <span className="callout-line callout-line--diag-tl" aria-hidden="true" />
          <span className="callout-box">f. {hero.handleLabel} ↗</span>
        </a>

        {/* Central Interactive 3D Pass Card */}
        <div
          className="pass-card-perspective"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
        >
          <article
            className={`pass-card ${tilt.active ? 'is-tilting' : ''}`}
            style={{
              '--gx': `${tilt.gx}%`,
              '--gy': `${tilt.gy}%`,
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
            }}
          >
            <span className="pass-card-sheen" aria-hidden="true" />

            {/* Left Column: Portrait + Orange Look Banner + Barcode/QR */}
            <div className="pass-card-left">
              <div className="pass-portrait-frame">
                <span className="pass-portrait-side">Portrait</span>
                <img
                  src={hero.portraitSrc}
                  alt={hero.portraitAlt}
                  className="pass-portrait-img"
                />
              </div>

              <div className="pass-orange-strip">
                <span className="pass-strip-star">*</span>
                <span className="pass-strip-text">{hero.bannerLabel}</span>
                <span className="pass-strip-badge">{hero.bannerNumber}</span>
                <span className="pass-strip-star">*</span>
              </div>

              <div className="pass-codes-row">
                <BarcodeSvg id="inner" />
                <QrSvg />
              </div>
            </div>

            {/* Perforated Center Divider */}
            <div className="pass-card-divider" aria-hidden="true" />

            {/* Right Column: Pass Card Spec + Seal + Signature */}
            <div className="pass-card-right">
              <div className="pass-card-header">
                <div>
                  <h1 className="pass-card-title">{hero.cardTitle}</h1>
                  <p className="pass-card-code">{hero.cardCode}</p>
                </div>
                <div className="pass-card-seal">
                  <StarSeal text={hero.monogram} />
                </div>
              </div>

              <div className="pass-card-body">
                <dl className="pass-spec-table">
                  <div className="pass-spec-row">
                    <dt>Name:</dt>
                    <dd>{hero.name}</dd>
                  </div>
                  <div className="pass-spec-row">
                    <dt>Role:</dt>
                    <dd>{hero.role}</dd>
                  </div>
                  <div className="pass-spec-row">
                    <dt>Study:</dt>
                    <dd>{hero.season}</dd>
                  </div>
                  <div className="pass-spec-row">
                    <dt>Pass:</dt>
                    <dd>{hero.styleCode}</dd>
                  </div>
                  <div className="pass-spec-row">
                    <dt>Type:</dt>
                    <dd>{hero.typeLabel}</dd>
                  </div>
                </dl>

                <div className="pass-mini-figure" aria-hidden="true">
                  <span>Full Build</span>
                </div>
              </div>

              <div className="pass-card-footer">
                <div className="pass-signature-row">
                  <span className="pass-signature">{hero.name}.dev</span>
                  <span className="pass-sign-code">a.b</span>
                </div>
                <div className="pass-footer-marks">
                  <span className="pass-orange-square" aria-hidden="true" />
                  <span className="pass-mark-bold">{hero.monogram}</span>
                  <span className="pass-mark-pill">AI</span>
                  <span className="pass-mark-pill">3D</span>
                  <span className="pass-mark-pill">ML</span>
                  <span className="pass-mark-pill">JS</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
