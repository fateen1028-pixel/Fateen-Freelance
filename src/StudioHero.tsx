import {useLayoutEffect, useRef, type CSSProperties} from 'react';
import {Link} from 'react-router-dom';
import gsap from 'gsap';
import {MotionPathPlugin} from 'gsap/MotionPathPlugin';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import './studio-hero.css';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const title = 'Ideas in Motion.';
const letterTimes = [2.74, 3.00, 3.31, 3.56, 3.95, 4.25, 4.70, 5.14, 5.55, 5.92, 6.40, 6.87, 7.37, 7.80, 8.28, 8.58];
const panels = [
  {id:'graphite-stairs', color:'#272923', start:[23, 105, -17], around:[12, 57, -17], end:[62, 94, 18], shift:[42, 87, -8]},
  {id:'silver-spiral', color:'#9b9895', start:[37, 96, 15], around:[37, 93, 15], end:[32, 94, -19], shift:[11, 105, -29]},
  {id:'amber-stripes', color:'#a3693c', start:[50, 94, -8], around:[69, 15, -15], end:[13, 109, -35], shift:[89, 105, 29]},
  {id:'ivory-curves', color:'#cbc8b9', start:[61, 98, 9], around:[67, 111, -9], end:[92, 113, 30], shift:[74, 94, 18]},
  {id:'teal-lattice', color:'#214d5c', crop:'inset(28% 0 0)', start:[72, 104, -20], around:[90, 66, 15], end:[48, 87, 1], shift:[26, 94, -18]},
  {id:'pink-forms', color:'#b14382', start:[78, 115, 19], around:[41, 9, 15], end:[77, 108, 34], shift:[58, 87, 8]},
];

// Phone cards frame the copy above and below, rather than following the
// desktop orbit beyond the edges of a narrow viewport.
const mobilePoses = [
  {start:[26, 80, -14], around:[18, 80, -14], end:[26, 80, -14], shift:[24, 81, -12]},
  {start:[38, 76, -7], around:[40, 83, 12], end:[38, 76, -7], shift:[35, 77, -6]},
  {start:[48, 75, 1], around:[72, 25, -12], end:[48, 75, 1], shift:[47, 75, 0]},
  {start:[58, 77, 9], around:[62, 84, -9], end:[58, 77, 9], shift:[59, 77, 7]},
  {start:[68, 80, 15], around:[83, 79, 12], end:[68, 80, 15], shift:[70, 80, 12]},
  {start:[76, 84, 20], around:[28, 24, 12], end:[76, 84, 20], shift:[78, 84, 17]},
];
const mobileReturnPaths: Record<string, string> = {
  'amber-stripes': 'M72,25 C79,28 82,42 80,56 C78,69 65,75 48,75',
  'pink-forms': 'M28,24 C21,28 17,44 20,60 C25,77 57,84 76,84',
};

// The upper cards follow the edges of the stage before returning below the copy.
const returnPaths: Record<string, string> = {
  'amber-stripes': 'M69,15 C82,10 94,5 97,30 C100,55 99,77 87,90 C75,103 35,109 13,109',
  'pink-forms': 'M41,9 C24,0 7,8 4,30 C1,52 2,76 15,90 C28,104 58,108 77,108',
};
const amberWrapPath = 'M13,109 C2,112 -11,120 -11,138 C-11,158 108,158 108,138 C108,119 99,108 89,105';

function Plane({className}: {className?: string}) {
  return <svg className={className} aria-hidden="true" viewBox="0 0 76 53" fill="none">
    <path d="M2 34l8-4m0 15 7-4m8 9 7-4" stroke="#268aca" strokeWidth="2" strokeLinecap="round"/>
    <path d="m8 9 63-5-33 43-12-17Z" fill="#fcfcfc" stroke="#131922" strokeWidth="2.6" strokeLinejoin="round"/>
    <path d="m26 30 45-26-33 31-9 6Z" fill="#37a9ef" stroke="#131922" strokeWidth="2.6" strokeLinejoin="round"/>
    <path d="m29 41 5-8" stroke="#131922" strokeWidth="2.6" strokeLinecap="round"/>
  </svg>;
}

const stamps = ['camera','pointer','phone','window','screen','eye','radio'];

function Stamp({name}: {name: string}) {
  return <span className={`studioStamp studioStamp--${name}`}><i/><b/></span>;
}

export default function StudioHero() {
  const stage = useRef<HTMLElement>(null);
  const typed = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (!stage.current || !typed.current) return;
    const hero = stage.current;
    const text = typed.current;
    const motion = gsap.matchMedia(hero);

    motion.add({animated:'(prefers-reduced-motion: no-preference)', compact:'(max-width: 991px)'}, context => {
      if (!context.conditions?.animated) return;
      const compact = !!context.conditions.compact;
      const layout = panels.map((panel, index) => compact ? {...panel, ...mobilePoses[index]} : panel);
      const paths = compact ? mobileReturnPaths : returnPaths;
      const cards = gsap.utils.toArray<HTMLElement>('.studioFanCard', hero);
      const cardImages = cards.map(card => card.firstElementChild);
      const cardPoses = layout.map(({start:[x, y, rotation]}) => ({x, y, rotation, scale:1}));
      const symbols = gsap.utils.toArray<HTMLElement>('.studioStampRow > *', hero);
      const titleClip = text.parentElement!;
      const introTime = {seconds:0};
      let shown = -1;
      let entranceAccelerated = false;
      let stageWidth = hero.clientWidth;
      let stageHeight = hero.clientHeight;

      const renderCards = () => cardPoses.forEach(({x, y, rotation, scale}, index) => {
        const [startX, startY] = layout[index].start;
        const offsetX = (x - startX) / 100 * stageWidth;
        const offsetY = (y - startY) / 100 * stageHeight;
        cards[index].style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0) rotate(${rotation}deg) scale(${scale})`;
      });

      hero.classList.add('studioHeroAnimated');
      text.textContent = '';
      gsap.set(titleClip, {width:0});
      const resizeTitle = gsap.quickTo(titleClip, 'width', {duration:.2, ease:'sine.out'});
      const resize = new ResizeObserver(() => {
        stageWidth = hero.clientWidth;
        stageHeight = hero.clientHeight;
        resizeTitle(text.getBoundingClientRect().width);
        renderCards();
      });
      resize.observe(hero);

      const entrance = gsap.timeline({defaults:{ease:'none'}});
      if (hero.clientWidth <= 991) entrance.timeScale(3);
      const setEntranceSpeed = gsap.quickTo(entrance, 'timeScale', {duration:.32, ease:'sine.inOut'});
      gsap.set(symbols, {autoAlpha:0, scale:.62});
      gsap.set(cardImages, {yPercent:116});
      gsap.set('.studioPlaneFlight', {x:() => -hero.clientWidth*.37, y:() => hero.clientHeight*.22, rotation:9, autoAlpha:1});

      entrance
        .to('.studioPlaneFlight', {x:0, y:0, rotation:-6, duration:1.28, ease:'sine.out'}, .02)
        .to('.studioPlaneFlight', {autoAlpha:0, duration:.32, ease:'sine.inOut'}, 1.2)
        .to(cardImages, {yPercent:0, duration:.93, stagger:{each:.065, from:'center'}, ease:'sine.out'}, .18)
        .to(symbols, {autoAlpha:1, scale:1, duration:.34, stagger:.055, ease:'sine.out'}, 1.21)
        .to(introTime, {seconds:9, duration:9, onUpdate:() => {
          const count = letterTimes.filter(time => time <= introTime.seconds).length;
          if (count === shown) return;
          shown = count;
          text.textContent = title.slice(0, count);
          resizeTitle(text.getBoundingClientRect().width);
        }}, 0);

      // The stamp strip contracts at the end of each word and builds back up for the next.
      symbols.forEach((symbol, index) => {
        entrance.to(symbol, {autoAlpha:0, scale:.65, width:0, marginRight:0, rotation:-12, duration:.29, ease:'sine.inOut'}, 2.62 + index*.37);
        if (index < 5) {
          entrance.to(symbol, {autoAlpha:1, scale:1, width:'.68em', marginRight:'.05em', rotation:index % 2 ? 5 : -5, duration:.31, ease:'sine.inOut'}, 5.54 + index*.06);
          entrance.to(symbol, {autoAlpha:0, scale:.65, width:0, marginRight:0, rotation:15, duration:.29, ease:'sine.inOut'}, 6.14 + index*.49);
        }
      });

      const position = ([x, y, rotation]: number[], scale = 1) => ({x, y, rotation, scale});

      const scroll = gsap.timeline({
        onUpdate: renderCards,
        scrollTrigger:{
          trigger:hero, start:'top top', end:() => `+=${Math.round(hero.clientHeight*2.2)}`,
          pin:true, scrub:.27, invalidateOnRefresh:true,
          onUpdate:trigger => {
            if (trigger.progress < .006 || entranceAccelerated || entrance.progress() === 1) return;
            entranceAccelerated = true;
            setEntranceSpeed(4);
          },
        },
      });
      scroll
        .to('.studioTitleRow', {y:() => -hero.clientHeight*.64, duration:1.24, ease:'sine.inOut'}, .04)
        .fromTo('.studioConceptCopy', {autoAlpha:0, y:16}, {autoAlpha:1, y:0, duration:.62, ease:'sine.inOut'}, 1.15)
        .fromTo('.studioConceptCopy > *', {autoAlpha:0, y:9}, {autoAlpha:1, y:0, stagger:.11, duration:.4}, 1.28)
        .to('.studioConceptCopy', {y:() => -hero.clientHeight * (hero.clientWidth <= 700 ? .1 : .12), duration:1.42, ease:'sine.inOut'}, 2.55)
        .to({}, {duration:.14}, 5.82);
      // Clear the middle before the upper cards return to the fan.
      if (compact) scroll.to('.studioConceptCopy', {autoAlpha:0, duration:.3, ease:'sine.inOut'}, 2.54);

      cardPoses.forEach((pose, index) => {
        const {id, around, end, shift} = layout[index];
        const spreadAt = index === 2 ? .05 : .18 + index*.024;
        scroll.to(pose, {...position(around, .82), duration:1.72 - spreadAt, ease:'sine.inOut'}, spreadAt);
        if (paths[id]) {
          scroll.to(pose, {
            motionPath:{path:paths[id]},
            rotation:end[2], scale:1, duration:1.61, ease:'sine.inOut',
          }, 2.54);
        } else {
          scroll.to(pose, {...position(end), duration:1.54, ease:'sine.inOut'}, 2.57 + index*.024);
        }
        const shiftPosition = position(shift);
        if (id === 'amber-stripes' && !compact) {
          scroll.to(pose, {
            motionPath:{path:amberWrapPath}, rotation:shiftPosition.rotation, duration:1.23, ease:'sine.inOut',
          }, 4.59);
        } else {
          // Hold the outer right card in place until the wrapped card approaches.
          const shiftAt = id === 'ivory-curves' ? 4.96 : 4.59;
          scroll.to(pose, {...shiftPosition, duration:5.82 - shiftAt, ease:'sine.inOut'}, shiftAt);
        }
      });

      return () => {
        resize.disconnect();
        cards.forEach(card => card.style.removeProperty('transform'));
        text.textContent = title;
        hero.classList.remove('studioHeroAnimated');
      };
    });

    return () => motion.revert();
  }, []);

  return <section className="studioHero" ref={stage}>
    <h1 className="studioTitleRow" aria-label={title}>
      <span className="studioTitleClip" aria-hidden="true"><span className="studioTypedTitle" ref={typed}>{title}</span></span>
      <span className="studioStampRow" aria-hidden="true">
        <Plane className="studioPlaneStamp"/>
        {stamps.map(name => <Stamp name={name} key={name}/>)}
      </span>
    </h1>
    <Plane className="studioPlaneFlight"/>
    <div className="studioFan" aria-hidden="true">
      {panels.map(({id, color, crop, start}, index) => <div key={id} className="studioFanCard" style={{
        '--card-color':color, '--card-crop':crop, '--card-x':`${start[0]}%`, '--card-y':`${start[1]}%`, '--card-angle':`${start[2]}deg`,
        '--mobile-card-x':`${mobilePoses[index].start[0]}%`, '--mobile-card-y':`${mobilePoses[index].start[1]}%`, '--mobile-card-angle':`${mobilePoses[index].start[2]}deg`,
      } as CSSProperties}>
        <div className="studioPanelArtwork"><img src={`/studio-fan/${id}.webp`} alt="" draggable={false}/></div>
      </div>)}
    </div>
    <div className="studioConceptCopy">
      <h2><span>From</span> concept <span className="studioConceptMark" aria-hidden="true"><Stamp name="screen"/></span> <span>to</span> website,<br/>built <span>through</span> a real process.</h2>
      <p>Independent design and development by Fateen.</p>
      <Link to="/projets" aria-label="View selected work">View selected work <span aria-hidden="true">↗</span></Link>
    </div>
  </section>;
}
