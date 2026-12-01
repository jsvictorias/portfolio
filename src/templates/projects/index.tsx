import React, { useState, useMemo, useRef } from 'react';
import './styles.css';
import FilterCollapse from '../../components/atoms/filter';
import { useLanguage } from '../../context/LanguageContext';
import { projectMessages } from './texts';
import ProjectItem from '../../components/molecules/project-item';
import { projects } from './projects';

interface ProjectData {
    id: number;
    titulo: string;
    translationKey?: string;
    techs: string[];
    "link-github": string;
    "link-site"?: string;
    descrição: string;
    type: string;
    img?: string;
}
const ArrowIcon = ({ rotated }: { rotated?: boolean }) => (
    <svg
        width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        style={{ transform: rotated ? 'rotate(180deg)' : 'none' }}
    >
        <path d="M9 18l6-6-6-6" />
    </svg>
);

export const Projects = () => {
    const { getT } = useLanguage();
    const t = getT(projectMessages);
    const title = t('title');

    const [activeFilters, setActiveFilters] = useState<string[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const gridRef = useRef<HTMLDivElement>(null);

    const ITEMS_PER_PAGE = 6;

    const allProjectsList = useMemo(() => {
        // @ts-ignore - Ignora verificação estrita na conversão do objeto JSON
        const allProjects: ProjectData[] = Object.values(projects).flat();

        if (activeFilters.length === 0) {
            return allProjects;
        }
        return allProjects.filter((project) =>
            activeFilters.includes(project.type)
        );
    }, [activeFilters]);

    const totalPages = Math.max(1, Math.ceil(allProjectsList.length / ITEMS_PER_PAGE));
    const page = Math.min(currentPage, totalPages);
    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    const currentProjects = allProjectsList.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const handleFilter = (ids: string[]) => {
        setActiveFilters(ids);
        setCurrentPage(1);
    };

    const goToPage = (next: number) => {
        if (next < 1 || next > totalPages) return;
        setCurrentPage(next);
        // Em telas pequenas o grid é longo: volta para o topo dos cards ao trocar de página
        const top = gridRef.current?.getBoundingClientRect().top ?? 0;
        if (top < 0) {
            gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section id="projects" className="container-projects">
            <h1 className='title-projects'>{title}</h1>

            <div className="filter-container">
                <FilterCollapse onFilterChange={handleFilter} />
            </div>

            <div className="projects-grid-wrapper">
                <div className="projects-grid" ref={gridRef}>
                    {currentProjects.map((proj, index) => {
                        // LÓGICA DE TRADUÇÃO AQUI:
                        // 1. Tenta pegar a translationKey
                        // 2. Se existir, usa a função t()
                        // 3. Se não existir chave ou tradução, usa proj.titulo como fallback
                        const translatedTitle = proj.translationKey
                            ? t(proj.translationKey)
                            : proj.titulo;

                        return (
                            <div className="grid-cell" key={proj.id || index}>
                                <ProjectItem
                                    index={startIndex + index}
                                    // Usa o título traduzido
                                    title={translatedTitle}

                                    techs={(proj.techs || []).join(' * ')}
                                    linksite={proj['link-site']}
                                    linkgithub={proj['link-github']}
                                    id={proj.type as any}
                                />
                            </div>
                        );
                    })}
                </div>

                {totalPages > 1 && (
                    <nav className="pagination-controls" aria-label="Paginação">
                        <button
                            type="button"
                            onClick={() => goToPage(page - 1)}
                            disabled={page === 1}
                            className="nav-btn"
                            aria-label="Página anterior"
                        >
                            <ArrowIcon rotated />
                        </button>

                        <span className="page-indicator" aria-live="polite">
                            {page} / {totalPages}
                        </span>

                        <button
                            type="button"
                            onClick={() => goToPage(page + 1)}
                            disabled={page === totalPages}
                            className="nav-btn"
                            aria-label="Próxima página"
                        >
                            <ArrowIcon />
                        </button>
                    </nav>
                )}
            </div>
        </section>
    );
};