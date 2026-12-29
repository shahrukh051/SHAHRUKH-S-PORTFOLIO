import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import ProjectDossier from './ProjectDossier.jsx';

export default function Projects({ projects }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const selectedProject = selectedIndex !== null ? projects[selectedIndex] : null;

  useEffect(() => {
    if (!selectedProject) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="section projects-section">
      <div className="projects-header">
        <span className="projects-eyebrow">SELECTED ARCHIVE · CLICK ANY DOSSIER TO INSPECT</span>
        <h2>My Projects</h2>
      </div>

      {/* Floating Frosted Dossiers Grid */}
      <div className="dossiers-grid">
        {projects.map((project, index) => (
          <div key={project.id} className="dossier-slot">
            <ProjectDossier
              project={project}
              index={index}
              onSelect={() => setSelectedIndex(index)}
            />
          </div>
        ))}
      </div>

      {/* Torn-Paper Editorial Popup Modal */}
      {selectedProject &&
        createPortal(
          <div
            className="project-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedIndex(null);
              }
            }}
          >
            <div className="project-modal">
              {/* Left Torn-Paper Info Panel */}
              <div className="torn-paper-panel">
                <div className="torn-paper-content">
                  <p className="modal-meta">
                    SHAHRUKH · {selectedProject.year} · PROJECT {String(selectedIndex + 1).padStart(2, '0')}
                  </p>
                  <h3 id="project-modal-title" className="modal-title">
                    {selectedProject.title}
                  </h3>
                  <p className="modal-description">{selectedProject.description}</p>

                  {selectedProject.tech?.length > 0 && (
                    <div className="modal-tech-list">
                      {selectedProject.tech.map((item) => (
                        <span key={item} className="modal-tech-pill">
                          {item}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="modal-actions">
                    <a
                      href={selectedProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="modal-btn modal-btn--primary"
                    >
                      {selectedProject.id === 'resqroute' ? 'Download Android APK' : 'Open Project'}
                    </a>
                    <button
                      type="button"
                      className="modal-btn modal-btn--secondary"
                      onClick={() => setSelectedIndex(null)}
                    >
                      Close
                    </button>
                  </div>
                </div>

                {/* Torn Paper Vertical Edge SVG */}
                <svg
                  className="torn-edge-svg"
                  viewBox="0 0 40 600"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0,0 L16,0 L22,18 L14,34 L25,52 L17,74 L28,96 L15,116 L24,138 L16,158 L27,182 L14,204 L26,226 L18,248 L29,270 L15,292 L25,314 L14,336 L27,360 L16,382 L24,404 L13,428 L26,450 L17,474 L28,498 L15,520 L24,544 L14,568 L22,586 L16,600 L0,600 Z"
                    fill="#e7dbc5"
                  />
                </svg>
              </div>

              {/* Right Interactive 3D Floating Dossier */}
              <div
                className="modal-book-stage"
                onClick={(event) => {
                  if (event.target === event.currentTarget) {
                    setSelectedIndex(null);
                  }
                }}
              >
                <ProjectDossier project={selectedProject} index={selectedIndex} interactive />
                <span className="modal-book-hint">Move cursor to tilt in 3D</span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
