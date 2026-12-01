import React from 'react';
import './styles.css';
import { ProjectItemProps } from './props';
import { formatTechs } from './helpers';
import { useLanguage } from '../../../context/LanguageContext';
import { filterMessages } from '../../atoms/filter/texts';
import { projectItemMessages } from './texts';

const svgProps = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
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

const GithubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z" />
  </svg>
);

const ProjectItem: React.FC<ProjectItemProps> = ({
  title,
  techs,
  linksite,
  linkgithub,
  index = 0,
  id,
}) => {
  const { getT } = useLanguage();
  const t = getT(projectItemMessages);
  const tCategory = getT(filterMessages);

  const techList = formatTechs(techs)
    .split('*')
    .map((tech) => tech.trim())
    .filter(Boolean);

  const hasSite = !!linksite && linksite.trim() !== '';
  const hasGithub = !!linkgithub && linkgithub.trim() !== '';

  return (
    <article className={`project-item-container theme-${id}`}>
      <header className="project-header">
        <span className="project-category">
          <span className="category-icon">
            <CategoryIcon id={id} />
          </span>
          {tCategory(id)}
        </span>
        <span className="project-number" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      </header>

      <h2 className="project-title">{title}</h2>

      <ul className="project-techs" aria-label={t('techs')}>
        {techList.map((tech) => (
          <li key={tech} className="tech-chip">{tech}</li>
        ))}
      </ul>

      <div className="project-links">
        {hasGithub && (
          <a
            href={linkgithub}
            target="_blank"
            rel="noopener noreferrer"
            className={`project-link ${hasSite ? 'is-secondary' : ''}`}
            aria-label={`${t('code')}: ${title}`}
          >
            <GithubIcon /> {t('code')}
          </a>
        )}
        {hasSite && (
          <a
            href={linksite}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
            aria-label={`${t('site')}: ${title}`}
          >
            {t('site')} <span className="arrow" aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
};

export default ProjectItem;
