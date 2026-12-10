import {Link} from 'react-router-dom';
import StudioHero from './StudioHero';
import {responsiveImageSet} from './responsiveImage';
import './studio.css';

const disciplines = [
  {n:'01', name:'Strategy', desc:'Finding the right problem to solve and giving the project a clear direction.'},
  {n:'02', name:'Design', desc:'Building a visual language and an experience people can understand.'},
  {n:'03', name:'Development', desc:'Turning that design into a responsive, working website.'},
];

export default function Studio() {
 return <div className="studioPage">
  <StudioHero />
  <section className="studioIntro" id="studio-intro"><div className="studioSectionTop"><span>01 / THE PRACTICE</span><span>DIRECT, FROM START TO FINISH</span></div><div className="studioRule"/><div className="studioIntroGrid"><div className="studioIntroLabel">A LITTLE<br/>ABOUT ME</div><div className="studioReveal"><h2>One person.<br/>Many moving parts.</h2><div className="studioIntroText"><p>I’m an independent designer and developer. I work across the whole website: making sense of the brief, shaping how it looks and building how it works.</p><p>That means you talk directly to the person doing the work. We can make decisions together, keep things clear and give the details the attention they need.</p></div></div></div></section>
  <section className="studioDisciplines"><div className="studioSectionTop"><span>02 / THE WORK</span><span>FROM FIRST QUESTION TO FINAL DETAIL</span></div><div className="studioDisciplineHead studioReveal"><h2>What goes into it.</h2><p>Different projects need different things. These are the parts I bring together to make a site work as a whole.</p></div><div className="studioRows">{disciplines.map(item=><article className="studioRow studioReveal" key={item.n}><span>{item.n}</span><h3>{item.name}</h3><p>{item.desc}</p><span aria-hidden="true">↗</span></article>)}</div></section>
  <section className="studioWork"><div className="studioSectionTop"><span>03 / THE OUTPUT</span><span>IDEAS MADE REAL</span></div><div className="studioWorkGrid studioReveal"><div><h2>See what<br/>that looks like.</h2><p>Explore a selection of websites and digital experiences made for different businesses and their audiences.</p><Link to="/projets" aria-label="View selected work">VIEW SELECTED WORK <span>↗</span></Link></div><Link to="/projets" className="studioWorkImage" aria-label="Selected work, view projects"><img src="/project-shots/phoenix-prime.jpg" srcSet={responsiveImageSet('/project-shots/phoenix-prime.jpg')} sizes="(max-width: 767px) 100vw, 50vw" alt="Phoenix Prime website project" loading="lazy"/><span>SELECTED WORK / VIEW PROJECTS ↗</span></Link></div></section>
 </div>;
}
