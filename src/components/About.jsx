export default function About({ about }) {
  return (
    <section id="about" className="section about-section">
      <div className="about-grid">
        {/* Row 1 */}
        <div className="about-block about-block--bio">
          <h2 className="about-heading">{about.heading}</h2>
          <p className="about-body">{about.bio}</p>
        </div>

        <div className="about-block about-block--exp">
          <h3 className="about-heading">{about.highlightsHeading}</h3>
          <ul className="about-list">
            {about.highlights?.map((item) => (
              <li key={item.title}>
                <span>{item.title}</span> — <em>{item.meta}</em>
              </li>
            ))}
          </ul>
        </div>

        <div className="about-block about-block--skills">
          <h3 className="about-heading">{about.skillsHeading}</h3>
          <ul className="about-list">
            {about.skills?.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>

        {/* Row 2 (horizontally aligned across all 3 columns) */}
        <div className="about-block about-block--edu about-row-two">
          <h3 className="about-heading">{about.backgroundHeading}</h3>
          <p className="about-body">{about.backgroundText}</p>
        </div>

        <div className="about-block about-block--certs about-row-two">
          <h3 className="about-heading">{about.focusHeading}</h3>
          <p className="about-inline-list">
            {about.focusItems?.join(' · ')}
          </p>
        </div>

        <div className="about-block about-block--tools about-row-two">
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
    </section>
  );
}
