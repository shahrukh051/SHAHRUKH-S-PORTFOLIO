export default function About({ about }) {
  return (
    <section id="about" className="section about-section">
      <div className="about-grid">
        {/* Column 1: About Me + Approach */}
        <div className="about-col">
          <div className="about-block">
            <h2 className="about-heading">{about.heading}</h2>
            <p className="about-body">{about.bio}</p>
          </div>

          <div className="about-block">
            <h3 className="about-heading">{about.backgroundHeading}</h3>
            <p className="about-body">{about.backgroundText}</p>
          </div>
        </div>

        {/* Column 2: Selected Highlights + Specialties */}
        <div className="about-col">
          <div className="about-block">
            <h3 className="about-heading">{about.highlightsHeading}</h3>
            <ul className="about-list">
              {about.highlights?.map((item) => (
                <li key={item.title}>
                  {item.title} — <em>{item.meta}</em>
                </li>
              ))}
            </ul>
          </div>

          <div className="about-block">
            <h3 className="about-heading">{about.focusHeading}</h3>
            <p className="about-inline-list">
              {about.focusItems?.join(' · ')}
            </p>
          </div>
        </div>

        {/* Column 3: Core Skills + Tools & Stack */}
        <div className="about-col">
          <div className="about-block">
            <h3 className="about-heading">{about.skillsHeading}</h3>
            <ul className="about-list">
              {about.skills?.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>

          <div className="about-block">
            <h3 className="about-heading">{about.toolsHeading}</h3>
            <div className="about-tools">
              {about.tools?.map((tool) => (
                <span key={tool} className="about-tool-pill">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
