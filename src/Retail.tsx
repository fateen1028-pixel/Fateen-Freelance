import {useLayoutEffect,useRef} from 'react';
import {Link} from 'react-router-dom';
import {responsiveImageSet} from './responsiveImage';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import './retail.css';

gsap.registerPlugin(ScrollTrigger);
const offerings=[
  {number:'01',title:'Start with a conversation.',text:'We talk through your business, your audience and what you need the website to accomplish. Together, we define the scope and the next steps.',image:'/project-visuals/process-discovery.jpg'},
  {number:'02',title:'Shape the experience.',text:'I turn the brief into a clear structure and visual direction, bringing together layout, typography and interaction around your goals.',image:'/project-visuals/process-design.jpg'},
  {number:'03',title:'Build, refine, launch.',text:'The design becomes a responsive website. We review the details, make refinements and prepare everything for launch.',image:'/project-visuals/process-build.jpg'},
];
export default function Retail(){
  const root=useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const ctx=gsap.context(()=>{
      gsap.fromTo('.retailHeroTitle span',{yPercent:110},{yPercent:0,duration:1.25,stagger:.13,ease:'power4.out',delay:.12});
      gsap.fromTo('.processHeroCard',{y:80,opacity:0},{y:0,opacity:1,duration:1.1,stagger:.1,delay:.3,ease:'power3.out'});
      gsap.utils.toArray<HTMLElement>('.retailReveal').forEach(el=>gsap.fromTo(el,{y:48,opacity:0},{y:0,opacity:1,duration:.95,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
      gsap.utils.toArray<HTMLElement>('.retailPanel').forEach(el=>{const image=el.querySelector('img');if(image)gsap.fromTo(image,{scale:1.12,yPercent:-4},{scale:1,yPercent:4,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}})});
      gsap.to('.retailTickerTrack',{xPercent:-25,ease:'none',scrollTrigger:{trigger:'.retailTicker',start:'top bottom',end:'bottom top',scrub:true}});
    },root);return()=>ctx.revert();
  },[]);
  return <div className="retailPage" ref={root}>
    <section className="retailHero">
      <div className="processHeroCopy"><p className="processHeroKicker">FROM FIRST CONVERSATION TO LAUNCH</p><h1 className="retailHeroTitle"><span>From idea to online.</span><span>Made together.</span></h1><p className="processHeroDescription">A clear, collaborative process for building a website that works for your business and the people you serve.</p><a className="processHeroLink" href="#retail-approach">DISCOVER THE APPROACH <span>↘</span></a></div>
      <div className="processHeroGallery" aria-hidden="true">{[{name:'Discover',image:'process-discovery.jpg'},{name:'Define',image:'services-planning.jpg'},{name:'Design',image:'process-design.jpg'},{name:'Develop',image:'process-build.jpg'},{name:'Launch',image:'services-details.jpg'}].map((item,i)=>{const src='/project-visuals/'+item.image;return <div className="processHeroCard" key={item.name}><img src={src} srcSet={responsiveImageSet(src)} sizes="(max-width: 767px) 32vw, 20vw" alt=""/><span><small>0{i+1}</small>{item.name}</span></div>})}</div>
    </section>
    <section className="retailStatement" id="retail-approach"><div className="retailSectionLabel"><span>01 / THE APPROACH</span><span>THOUGHTFUL BY DESIGN</span></div><div className="retailStatementGrid"><span className="retailAsterisk" aria-hidden="true">✳</span><div className="retailReveal"><h2>Good work starts<br/>with a conversation.</h2><p>Every project starts with understanding what matters to you. From there, I shape the design and build around your goals, keeping you involved as the work takes form.</p></div></div></section>
    <div className="retailTicker" aria-hidden="true"><div className="retailTickerTrack">IDEAS INTO DESIGN <span>✳</span> DESIGN INTO REALITY <span>✳</span> IDEAS INTO DESIGN <span>✳</span> DESIGN INTO REALITY <span>✳</span></div></div>
    <section className="retailOfferings"><div className="retailSectionLabel"><span>02 / HOW IT WORKS</span><span>FROM BRIEF TO LAUNCH</span></div><div className="retailOfferHeading retailReveal"><h2>A clear path<br/>from brief to launch.</h2><p>A straightforward way to bring your website to life, with care at every step.</p></div>{offerings.map(item=><article className="retailPanel" key={item.number}><div className="retailPanelImage"><img src={item.image} srcSet={responsiveImageSet(item.image)} sizes="(max-width: 767px) 100vw, 50vw" alt="" loading="lazy" decoding="async"/></div><div className="retailPanelCopy retailReveal"><span>{item.number} / THE PROCESS</span><h3>{item.title}</h3><p>{item.text}</p><Link to="/contact">LET’S TALK <span>↗</span></Link></div></article>)}</section>
  </div>;
}
