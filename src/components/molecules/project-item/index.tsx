import React, { useState } from 'react';
import './styles.css';
import { ProjectItemProps } from './props';
import { formatTechs } from './helpers';

const svgProps = {
  width: 56,
  height: 56,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const CategoryIcon = ({ id }: { id: ProjectItemProps['id'] }) => {
  switch (id) {
    case 'frontend':
      return (
        <svg {...svgProps}>
          <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
        </svg>
      );
    case 'mobile':
      return (
        <svg {...svgProps}>
          <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
          <path d="M11 18.5h2" />
        </svg>
      );
    case 'quantica':
      return (
        <svg {...svgProps}>
          <circle cx="12" cy="12" r="1.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'machine':
    default:
      return (
        <svg {...svgProps}>
          <circle cx="5" cy="6" r="2" />
          <circle cx="5" cy="18" r="2" />
          <circle cx="12" cy="12" r="2" />
          <circle cx="19" cy="6" r="2" />
          <circle cx="19" cy="18" r="2" />
          <path d="M7 6l3.2 5M7 18l3.2-5M14 11l3.2-4M14 13l3.2 4" />
        </svg>
      );
  }
};

const ProjectItem: React.FC<ProjectItemProps> = ({
  title,
  techs,
  linksite,
  linkgithub,
  index = 0,
  id,
}) => {
  const [showPopup, setShowPopup] = useState(false);
  const techList = formatTechs(techs)
    .split('*')
    .map((tech) => tech.trim())
    .filter(Boolean);

  const hasSite = !!linksite && linksite.trim() !== '';
  const hasGithub = !!linkgithub && linkgithub.trim() !== '';
  const hasBoth = hasSite && hasGithub;

  const mainLink = hasBoth ? undefined : (hasSite ? linksite : linkgithub);

  const handleMainClick = (e: React.MouseEvent) => {
    if (hasBoth) {
      e.preventDefault();
      setShowPopup(true);
    }
  };

  const closePopup = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setShowPopup(false);
    }
  };

  return (
    <div className={`project-item-container theme-${id}`}>
      {showPopup && (
        <div className="popup-overlay" onClick={closePopup}>
          <div className="popup-box">
            <h3 className="popup-title">Escolha uma opção</h3>
            <div className="popup-actions">
              <a href={linkgithub} target="_blank" rel="noopener noreferrer" className="popup-btn code-btn">
                Código
              </a>
              <a href={linksite} target="_blank" rel="noopener noreferrer" className="popup-btn site-btn">
                Site
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="project-cover" aria-hidden="true">
        <span className="cover-flower flower-a">✿</span>
        <span className="cover-flower flower-b">❀</span>
        <span className="cover-flower flower-c">✿</span>
        <span className="cover-spark spark-a">✦</span>
        <span className="cover-spark spark-b">✧</span>
        <span className="cover-icon">
          <CategoryIcon id={id} />
        </span>
        <span className="cover-number">{String(index + 1).padStart(2, '0')}</span>
      </div>

      <div className="content-wrapper">
        <h2 className="project-title">{title}</h2>

        <ul className="project-techs">
          {techList.map((tech) => (
            <li key={tech} className="tech-chip">{tech}</li>
          ))}
        </ul>

        <a
          href={mainLink}
          className="project-link"
          onClick={handleMainClick}
          target={!hasBoth ? '_blank' : undefined}
          rel={!hasBoth ? 'noopener noreferrer' : undefined}
        >
          Ver Projeto <span className="arrow">→</span>
        </a>
      </div>
    </div>
  );
};

export default ProjectItem;
