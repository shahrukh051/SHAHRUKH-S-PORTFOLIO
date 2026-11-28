export default function Hero({ hero }) {
  return (
    <section id="home" className="section hero">
      <div className="hero-corner hero-corner--tl">{hero.role}</div>
      <a href="#projects" className="hero-corner hero-corner--tr hero-arrow" aria-label="View My Work">
        <svg viewBox="0 0 64 24" width="52" height="20" fill="none" aria-hidden="true">
          <line x1="2" y1="12" x2="60" y2="12" stroke="currentColor" strokeWidth="1.5" />
          <polyline points="50,4 60,12 50,20" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
      </a>
      <div className="hero-corner hero-corner--bl">{hero.name}</div>
      <a
        href={hero.handleUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="hero-corner hero-corner--br"
      >
        {hero.handleLabel}
      </a>

      <div className="hero-stage">
        <h1 className="hero-title hero-title--solid">{hero.displayTitle}</h1>
        <img
          src={hero.portraitSrc}
          alt={hero.portraitAlt}
          className="hero-portrait"
        />
        <span className="hero-title hero-title--outline" aria-hidden="true">
          {hero.displayTitle}
        </span>
      </div>
    </section>
  );
}

