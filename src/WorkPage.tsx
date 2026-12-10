import {useEffect, useRef, useState} from 'react';
import {portfolioProjects, type PortfolioProject} from './portfolioProjects';
import {responsiveImageSet} from './responsiveImage';
import './work.css';

const filters = ['All work', 'Commerce', 'Business', 'Industry', 'Finance & care'] as const;
type Filter = typeof filters[number];

function ProjectCard({project, index, featured, onView}: {
  project: PortfolioProject;
  index: number;
  featured: boolean;
  onView: (project: PortfolioProject) => void;
}) {
  return <article className={'workCard' + (featured ? ' workCard--featured' : '')}>
    <button className={'workShot' + (project.imageFit === 'contain' ? ' workShot--contain' : '')} onClick={() => onView(project)} type="button" aria-label={'View a larger screenshot of ' + project.name}>
      <img src={project.image} srcSet={responsiveImageSet(project.image)} sizes="(max-width: 767px) 100vw, 50vw" alt={project.imageAlt} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
      <span className="workShotAction">VIEW SCREEN ↗</span>
    </button>
    <div className="workCardInfo">
      <div className="workCardText">
        <p className="workCardMeta"><span>{String(index + 1).padStart(2, '0')}</span><span>{project.type}</span></p>
        <h2>{project.name}</h2>
        <p className="workCardDescription">{project.description}</p>
      </div>
      {project.href
        ? <a className="workVisit" href={project.href} target="_blank" rel="noreferrer">{project.linkLabel} <span>↗</span></a>
        : project.linkLabel && <span className="workVisit workVisit--static">{project.linkLabel}</span>}
    </div>
  </article>;
}

export default function WorkPage() {
  const [filter, setFilter] = useState<Filter>('All work');
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const visibleProjects = filter === 'All work'
    ? portfolioProjects
    : portfolioProjects.filter(project => project.sector === filter);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Our Work — Digital Projects';
    return () => { document.title = previousTitle; };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) dialog.showModal();
    if (!selected && dialog.open) dialog.close();
  }, [selected]);

  return <section className="workPage">
    <div className="workHero">
      <p className="workEyebrow">SELECTED DIGITAL PROJECTS <span>PORTFOLIO</span></p>
      <div className="workHeroMain">
        <h1>Digital work,<br/>made for people.</h1>
        <p className="workLead">A selection of websites and digital products, shaped around the people and businesses they serve.</p>
      </div>
      <div className="workHeroBottom">
        <span>{String(portfolioProjects.length).padStart(2, '0')} PROJECTS</span>
        <span>WEBSITES · COMMERCE · DIGITAL SYSTEMS</span>
        <span>WEB & PRODUCT UI</span>
      </div>
    </div>

    <div className="workTools">
      <span className="workResultCount">{String(visibleProjects.length).padStart(2, '0')} selected</span>
      <div className="workFilters" aria-label="Filter projects">
        {filters.map(option => <button key={option} type="button" className={filter === option ? 'is-active' : ''} aria-pressed={filter === option} onClick={() => setFilter(option)}>{option}</button>)}
      </div>
    </div>

    <div className="workGrid">
      {visibleProjects.map((project, index) => <ProjectCard
        key={project.id}
        project={project}
        index={index}
        featured={filter === 'All work' && !!project.featured}
        onView={setSelected}
      />)}
    </div>

    <dialog className="workViewer" ref={dialogRef} onClose={() => setSelected(null)} onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
      {selected && <div className="workViewerInner">
        <div className="workViewerBar"><span>{selected.name} — {selected.type}</span><button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close screenshot">CLOSE ×</button></div>
        <img src={selected.image} srcSet={responsiveImageSet(selected.image)} sizes="100vw" alt={selected.imageAlt} />
        {selected.href && <a href={selected.href} target="_blank" rel="noreferrer">{selected.linkLabel} ↗</a>}
      </div>}
    </dialog>
  </section>;
}
