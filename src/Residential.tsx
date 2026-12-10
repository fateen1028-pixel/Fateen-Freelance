import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ServiceOfferings from "./ServiceOfferings";
import {responsiveImageSet} from "./responsiveImage";
import "./services.css";

gsap.registerPlugin(ScrollTrigger);
const chapters = [
  {
    name: "Direction",
    title: (
      <>
        First, a little
        <br />
        clarity.
      </>
    ),
    description:
      "A good website begins with the right questions. Together, we give your ideas a structure that makes sense to the people you want to reach.",
    items: ["Content & site structure", "User journeys", "Creative direction"],
    note: "The right foundation changes everything.",
  },
  {
    name: "Design",
    title: (
      <>
        Then, a point
        <br />
        of view.
      </>
    ),
    description:
      "Type, imagery, space and movement. I bring them together to give your website a character of its own, with every detail serving the experience.",
    items: [
      "Website & interface design",
      "Responsive layouts",
      "Interaction & motion design",
    ],
    note: "Every detail belongs to the same idea.",
  },
  {
    name: "Development",
    title: (
      <>
        And finally,
        <br />
        bring it to life.
      </>
    ),
    description:
      "The design becomes a working website. Built with care, refined across screen sizes, and ready for people to explore, enquire and come back.",
    items: [
      "Custom frontend development",
      "Responsive interactions",
      "Launch & handover",
    ],
    note: "Made to work as well as it looks.",
  },
];
function DesignStudy({ phone = false }: { phone?: boolean }) {
  return (
    <div className={"svc-study" + (phone ? " svc-study--phone" : "")}>
      <div className="svc-study-nav">
        <strong>
          form<span>®</span>
        </strong>
        <span>STORIES / ABOUT</span>
        <span>Est. 2026</span>
      </div>
      <div className="svc-study-body">
        <div className="svc-study-copy">
          <small>LESS, BUT CONSIDERED.</small>
          <h3>
            Everyday
            <br />
            rituals.
            <br />
            <em>Moments</em>
            <br />
            that matter.
          </h3>
          <span className="svc-study-link">Explore the journal ↗</span>
        </div>
        <div className="svc-study-photo">
          <img
            src="/project-visuals/tableware.jpg"
            srcSet={responsiveImageSet("/project-visuals/tableware.jpg")}
            sizes="(max-width: 767px) 100vw, 40vw"
            alt="A cafe table in an illustrative editorial website"
          />
          <span>
            Journal No. 01
            <br />A quieter kind of everyday.
          </span>
        </div>
      </div>
      <div className="svc-study-foot">
        <span>FUNCTION MEETS FEELING.</span>
        <span>DESIGNED TO STAY.</span>
      </div>
    </div>
  );
}
export default function Residential() {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const animateSystem = (compact: boolean) => {
        gsap.fromTo('.svc-system-visual',
          {rotationY: compact ? -5 : -13, rotationX: compact ? 3 : 8, y: compact ? 30 : 65, scale: compact ? .97 : .92},
          {rotationY:0, rotationX:0, y:0, scale:1, ease:'sine.inOut',
            scrollTrigger:{trigger:compact ? '.svc-system-visual' : '.svc-system-grid', start:compact ? 'top 95%' : 'top 90%', end:compact ? 'top 55%' : 'center 65%', scrub:compact ? .4 : .65, invalidateOnRefresh:true}});
        gsap.from('.svc-dashboard-card', {y:45, rotationX:-20, opacity:0, stagger:.1, duration:.9, ease:'power3.out',
          scrollTrigger:{trigger:'.svc-system-visual', start:'top 80%', once:true}});
      };
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".svc-intro h1 > span",
          {
            y: 85,
            rotationX: -35,
            skewY: 3,
            transformPerspective: 900,
            transformOrigin: "left bottom",
            clipPath: "inset(0 0 100% 0)",
            opacity: 0,
          },
          {
            y: 0,
            rotationX: 0,
            skewY: 0,
            clipPath: "inset(0 0 0% 0)",
            opacity: 1,
            duration: 1.2,
            stagger: 0.12,
            ease: "power3.out",
          },
        );
        gsap.from(".svc-intro-aside", {
          opacity: 0,
          y: 20,
          duration: 0.9,
          delay: 0.35,
        });
        gsap.from(".svc-index a", {
          y: 20,
          opacity: 0,
          stagger: 0.1,
          duration: 0.65,
          delay: 0.6,
          ease: "power3.out",
        });
        gsap.from(".svc-pencil-line > span", {
          scaleX: 0,
          transformOrigin: "left",
          duration: 1.5,
          delay: 0.3,
          ease: "power3.inOut",
        });
        gsap.fromTo(
          ".svc-automation-photo > img",
          { scale: 1.18, yPercent: -6 },
          {
            scale: 1.05,
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: ".svc-automation",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          },
        );
        const workflowLoop = gsap.timeline({
          paused: true,
          repeat: -1,
          repeatDelay: 0.5,
        });
        workflowLoop
          .to(".svc-flow-icon", {
            backgroundColor: "#708960",
            color: "#ffffff",
            scale: 1.12,
            stagger: 0.5,
            duration: 0.35,
            ease: "sine.inOut",
          })
          .to(
            ".svc-flow-icon",
            {
              backgroundColor: "#d3dcc8",
              color: "#4d6541",
              scale: 1,
              stagger: 0.5,
              duration: 0.5,
              ease: "sine.inOut",
            },
            0.6,
          );
        ScrollTrigger.create({
          trigger: ".svc-workflow",
          start: "top 95%",
          end: "bottom top",
          toggleClass: "svc-workflow--active",
          onEnter: () => workflowLoop.play(),
          onEnterBack: () => workflowLoop.play(),
          onLeave: () => workflowLoop.pause(),
          onLeaveBack: () => workflowLoop.pause(),
        });
        gsap.utils.toArray<HTMLElement>(".svc-flow-step").forEach((step) => {
          gsap.fromTo(
            step,
            { opacity: 0.35, y: 12 },
            {
              opacity: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: step,
                start: "top 85%",
                end: "top 58%",
                scrub: 0.3,
              },
            },
          );
          const connection = step.querySelector(".svc-flow-connection i");
          if (connection)
            gsap.fromTo(
              connection,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: step,
                  start: "top 70%",
                  end: "bottom 50%",
                  scrub: 0.3,
                },
              },
            );
        });
        gsap.utils.toArray<HTMLElement>(".svc-reveal").forEach((element) =>
          gsap.from(element, {
            y: 35,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 90%", once: true },
          }),
        );
      });
      mm.add(
        "(min-width: 851px) and (prefers-reduced-motion: no-preference)",
        () => {
          animateSystem(false);
          const social =
            root.current!.querySelector<HTMLElement>(".svc-social")!;
          social.classList.add("svc-social--pinned");
          const posterTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: social,
              start: "top top",
              end: "+=110%",
              pin: true,
              scrub: 0.65,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              refreshPriority: 5,
            },
          });
          posterTimeline
            .fromTo(
              ".svc-poster--photo",
              {
                xPercent: 38,
                yPercent: 30,
                rotation: -18,
                rotationY: -18,
                scale: 0.85,
              },
              {
                xPercent: -4,
                yPercent: 0,
                rotation: -6,
                rotationY: 0,
                scale: 1,
                duration: 1.7,
                ease: "power2.inOut",
              },
              0,
            )
            .fromTo(
              ".svc-poster--type",
              {
                xPercent: -30,
                yPercent: 55,
                rotation: 20,
                rotationY: 15,
                scale: 0.85,
              },
              {
                xPercent: 4,
                yPercent: 0,
                rotation: 7,
                rotationY: 0,
                scale: 1,
                duration: 1.8,
                ease: "power2.inOut",
              },
              0.15,
            )
            .fromTo(
              ".svc-poster--photo > img",
              { scale: 1.25 },
              { scale: 1, duration: 2, ease: "sine.inOut" },
              0,
            )
            .to(
              ".svc-poster--photo",
              { xPercent: -9, rotation: -3, duration: 1, ease: "sine.inOut" },
              2,
            )
            .to(
              ".svc-poster--type",
              { xPercent: 9, rotation: 3, duration: 1, ease: "sine.inOut" },
              2,
            )
            .to({}, { duration: 0.5 });
          const scene = root.current!.querySelector<HTMLElement>(".svc-scene")!;
          scene.classList.add("svc-scene--animated");
          gsap.set(".svc-chapter", { autoAlpha: 0 });
          gsap.set(".svc-chapter-0", { autoAlpha: 1 });
          gsap.set(".svc-screen", {
            rotation: 4,
            rotationY: -12,
            rotationX: 5,
            y: 30,
            scale: 0.92,
          });
          gsap.set(".svc-designed", { clipPath: "inset(0 100% 0 0)" });
          gsap.set(".svc-phone", { x: 55, y: 90, rotation: 9, autoAlpha: 0 });
          gsap.set(".svc-step", { opacity: 0.35 });
          gsap.set(".svc-step-0", { opacity: 1 });
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: scene,
              refreshPriority: 10,
              start: "top top",
              end: "+=240%",
              pin: true,
              scrub: 0.45,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
          timeline
            .to(
              ".svc-screen",
              {
                rotation: 0,
                rotationY: 0,
                rotationX: 0,
                scale: 1,
                y: 0,
                duration: 1.2,
                ease: "sine.inOut",
              },
              0,
            )
            .to(".svc-draft", { opacity: 0.2, duration: 0.9 }, 1)
            .to(
              ".svc-designed",
              {
                clipPath: "inset(0 0% 0 0)",
                duration: 1.5,
                ease: "power2.inOut",
              },
              1,
            )
            .to(
              ".svc-chapter-0",
              { autoAlpha: 0, y: -18, duration: 0.35 },
              1.15,
            )
            .fromTo(
              ".svc-chapter-1",
              { y: 24 },
              { autoAlpha: 1, y: 0, duration: 0.55 },
              1.27,
            )
            .to(".svc-step-0", { opacity: 0.35, duration: 0.3 }, 1.4)
            .to(".svc-step-1", { opacity: 1, duration: 0.3 }, 1.4)
            .to(
              ".svc-progress-fill",
              { scaleX: 0.5, duration: 1.1, ease: "none" },
              1.3,
            )
            .to(
              ".svc-chapter-1",
              { autoAlpha: 0, y: -18, duration: 0.35 },
              3.05,
            )
            .fromTo(
              ".svc-chapter-2",
              { y: 24 },
              { autoAlpha: 1, y: 0, duration: 0.55 },
              3.17,
            )
            .to(
              ".svc-screen",
              { xPercent: -5, scale: 0.9, duration: 1.25, ease: "sine.inOut" },
              3.2,
            )
            .to(
              ".svc-phone",
              {
                x: 0,
                y: 0,
                rotation: -5,
                autoAlpha: 1,
                duration: 1.25,
                ease: "power2.out",
              },
              3.35,
            )
            .to(".svc-step-1", { opacity: 0.35, duration: 0.3 }, 3.35)
            .to(".svc-step-2", { opacity: 1, duration: 0.3 }, 3.35)
            .to(
              ".svc-progress-fill",
              { scaleX: 1, duration: 1.1, ease: "none" },
              3.3,
            )
            .to({}, { duration: 1 }, 4.5);
          return () => {
            scene.classList.remove("svc-scene--animated");
            social.classList.remove("svc-social--pinned");
          };
        },
      );
      mm.add(
        "(max-width: 850px) and (prefers-reduced-motion: no-preference)",
        () => {
          animateSystem(true);
          gsap.fromTo(
            ".svc-poster--photo",
            { rotation: -10, xPercent: 7, y: 32 },
            {
              rotation: -5,
              xPercent: -3,
              y: 0,
              ease: "sine.inOut",
              scrollTrigger: {
                trigger: ".svc-poster-stage",
                start: "top 95%",
                end: "center 60%",
                scrub: 0.45,
              },
            },
          );
          gsap.fromTo(
            ".svc-poster--type",
            { rotation: 11, xPercent: -7, y: 44 },
            {
              rotation: 6,
              xPercent: 3,
              y: 0,
              ease: "sine.inOut",
              scrollTrigger: {
                trigger: ".svc-poster-stage",
                start: "top 95%",
                end: "center 60%",
                scrub: 0.45,
              },
            },
          );
          gsap.set(".svc-designed", { clipPath: "inset(0 100% 0 0)" });
          gsap.set(".svc-phone", { autoAlpha: 0, y: 25 });
          const mobileTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: ".svc-chapters",
              start: "top 75%",
              end: "bottom 75%",
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          });
          mobileTimeline
            .to(
              ".svc-designed",
              {
                clipPath: "inset(0 0% 0 0)",
                duration: 1.5,
                ease: "sine.inOut",
              },
              0.2,
            )
            .to(
              ".svc-phone",
              { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out" },
              1.7,
            )
            .to({}, { duration: 0.5 });
        },
      );
      return () => mm.revert();
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <div className="svc-page" ref={root}>
      <section className="svc-intro">
        <div className="svc-eyebrow">
          <span>SERVICES / FATEEN</span>
          <span>AN IDEA IS A GOOD PLACE TO START.</span>
        </div>
        <div className="svc-intro-grid">
          <h1>
            <span>From a first thought.</span>
            <span>
              To something <em>live.</em>
            </span>
          </h1>
          <div className="svc-intro-aside">
            <p>
              Websites, Instagram creatives,
              <br />
              and business systems,
              <br />
              designed and built by me.
            </p>
            <a href="#services-story">
              SEE HOW IT TAKES SHAPE <span>↓</span>
            </a>
          </div>
        </div>
        <nav className="svc-index" aria-label="Services on this page">
          <a href="#services-story">
            Websites & CMS <span>↘</span>
          </a>
          <a href="#social-creatives">
            Instagram & ads <span>↘</span>
          </a>
          <a href="#business-systems">
            CRM / CMS / ERP <span>↘</span>
          </a>
          <a href="#automations">
            Automations <span>↘</span>
          </a>
        </nav>
        <div className="svc-pencil-line" aria-hidden="true">
          <span />↗
        </div>
      </section>
      <section
        className="svc-scene"
        id="services-story"
        aria-label="How I turn ideas into websites"
      >
        <div className="svc-scene-top">
          <span>ONE IDEA. MANY CONSIDERED DECISIONS.</span>
          <div>
            {chapters.map((chapter, i) => (
              <span className={`svc-step svc-step-${i}`} key={chapter.name}>
                {String(i + 1).padStart(2, "0")} {chapter.name}
              </span>
            ))}
          </div>
        </div>
        <div className="svc-scene-grid">
          <div className="svc-chapters">
            {chapters.map((chapter, i) => (
              <article
                className={`svc-chapter svc-chapter-${i}`}
                key={chapter.name}
              >
                <span className="svc-chapter-number">
                  0{i + 1} / {chapter.name}
                </span>
                <h2>{chapter.title}</h2>
                <p>{chapter.description}</p>
                <ul>
                  {chapter.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <span className="svc-margin-note">{chapter.note}</span>
              </article>
            ))}
          </div>
          <div className="svc-workbench">
            <span
              className="svc-registration svc-registration--top"
              aria-hidden="true"
            >
              +
            </span>
            <div className="svc-screen">
              <div className="svc-browser">
                <span>
                  <i />
                  <i />
                  <i />
                </span>
                <small>AN IDEA, TAKING SHAPE</small>
                <span>↗</span>
              </div>
              <div className="svc-canvas">
                <div className="svc-draft" aria-hidden="true">
                  <div className="svc-draft-nav">
                    <b>YOUR BRAND</b>
                    <span>ABOUT &nbsp; COLLECTION &nbsp; CONTACT</span>
                  </div>
                  <div className="svc-draft-body">
                    <div>
                      <small>THE FIRST IMPRESSION</small>
                      <div className="svc-draft-title">
                        A place for
                        <br />
                        your story.
                      </div>
                      <div className="svc-draft-lines">
                        <i />
                        <i />
                        <i />
                      </div>
                      <span className="svc-draft-button">
                        An invitation to explore ↗
                      </span>
                    </div>
                    <div className="svc-image-placeholder">
                      <span>IMAGE / 01</span>
                      <i />
                      <b />
                    </div>
                  </div>
                  <div className="svc-draft-foot">
                    STRUCTURE BEFORE SURFACE.
                    <span>↳ THE BEGINNING OF SOMETHING.</span>
                  </div>
                </div>
                <div className="svc-designed">
                  <DesignStudy />
                </div>
              </div>
            </div>
            <div className="svc-phone" aria-hidden="true">
              <div className="svc-phone-camera" />
              <DesignStudy phone />
            </div>
            <div className="svc-workbench-caption">
              <span>FORM — AN ILLUSTRATIVE DESIGN STUDY</span>
              <span>SCROLL TO BUILD ↓</span>
            </div>
            <span
              className="svc-registration svc-registration--bottom"
              aria-hidden="true"
            >
              +
            </span>
          </div>
        </div>
        <div className="svc-progress">
          <div className="svc-progress-fill" />
        </div>
      </section>
      <ServiceOfferings />
      <section className="svc-collaboration svc-reveal">
        <span>A SHARED PROCESS.</span>
        <h2>
          You bring the idea.
          <br />
          We make it happen.
        </h2>
        <div>
          <p>
            You work directly with me from the first conversation to the final
            detail. Clear decisions, regular feedback, and a project that we’ve
            shaped together.
          </p>
          <Link to="/retail-food-concept">
            EXPLORE THE PROCESS <span>↗</span>
          </Link>
        </div>
      </section>
      <section className="svc-questions">
        <div>
          <span>BEFORE WE BEGIN</span>
          <h2>
            A few things
            <br />
            worth knowing.
          </h2>
          <a href="mailto:hello@fateen.dev">Ask me anything ↗</a>
        </div>
        <div>
          {[
            {
              title: "Can I hire you for just one service?",
              body: "Yes. You can start with Instagram creatives, a website, a business system or an automation. We agree on a clear scope for the work you need.",
            },
            {
              title: "Can you connect my existing tools?",
              body: "We start by reviewing your tools and the integrations or APIs they support. Then we define what can be connected and how the workflow should behave.",
            },
            {
              title: "Can you work with my existing brand?",
              body: "Yes. Your brand guidelines, colours, type and imagery can guide website designs, social creatives and business interfaces.",
            },
            {
              title: "How are timing and pricing decided?",
              body: "They depend on the scope, content and functionality. Once we have discussed your requirements, I can outline the deliverables, milestones and estimate.",
            },
          ].map((item) => (
            <details key={item.title}>
              <summary>
                {item.title}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{item.body}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
