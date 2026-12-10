import { useState } from "react";
import { Link } from "react-router-dom";
import {responsiveImageSet} from "./responsiveImage";
import "./services-offerings.css";

const previewImages: Record<string, string[]> = {
  crm: ["services-planning.jpg", "services-design.jpg", "services-details.jpg"],
  cms: ["studio-detail.jpg", "tableware.jpg", "lifestyle.jpg"],
  erp: ["fabrication.jpg", "services-code.jpg", "office.jpg"],
};

const systems = [
  {
    id: "crm",
    name: "CRM",
    title: "Keep the conversation moving.",
    description:
      "Keep leads, customer details and follow-ups together. A clearer view of every conversation, from the first enquiry to the next project.",
    items: [
      "Lead & customer management",
      "Sales pipelines",
      "Follow-ups & reminders",
    ],
    screenTitle: "Your next opportunities",
    columns: [
      {
        name: "New enquiries",
        status: "To review",
        entries: ["North Studio", "The Sunday Store"],
      },
      {
        name: "In conversation",
        status: "Follow up",
        entries: ["Field & Form", "Atelier House"],
      },
      {
        name: "Ready to start",
        status: "Next step",
        entries: ["Common Ground"],
      },
    ],
  },
  {
    id: "cms",
    name: "CMS",
    title: "Your content. In your hands.",
    description:
      "Publish a new story, update a service or add a product without rebuilding the website. A content system shaped around the way you work.",
    items: [
      "Pages, articles & collections",
      "Media & content management",
      "Editing & publishing workflows",
    ],
    screenTitle: "A home for your content",
    columns: [
      {
        name: "Ideas",
        status: "Outline",
        entries: ["The launch story", "Behind the scenes"],
      },
      {
        name: "In progress",
        status: "Draft",
        entries: ["Meet the studio", "Our latest collection"],
      },
      {
        name: "Published",
        status: "Live",
        entries: ["A note from the founder"],
      },
    ],
  },
  {
    id: "erp",
    name: "ERP",
    title: "A little order behind the scenes.",
    description:
      "Bring day-to-day operations into one place. Connect the information your team needs to manage orders, inventory and internal work.",
    items: [
      "Orders & inventory",
      "Team workflows & permissions",
      "Operational dashboards & reports",
    ],
    screenTitle: "The everyday, organised",
    columns: [
      {
        name: "Orders",
        status: "Processing",
        entries: ["Order #1042", "Order #1043"],
      },
      {
        name: "Inventory",
        status: "In stock",
        entries: ["Oak collection", "Studio essentials"],
      },
      { name: "Reports", status: "Available", entries: ["Monthly summary"] },
    ],
  },
];

export default function ServiceOfferings() {
  const [active, setActive] = useState(0);
  const system = systems[active];
  return (
    <>
      <section className="svc-social" id="social-creatives">
        <div className="svc-eyebrow">
          <span>02 / SOCIAL & CAMPAIGNS</span>
          <span>A LITTLE ATTENTION GOES A LONG WAY.</span>
        </div>
        <div className="svc-social-grid">
          <div className="svc-social-copy svc-reveal">
            <h2>
              Made to stop
              <br />
              the scroll.
            </h2>
            <p>
              Instagram posters, ad creatives and carousels that give your
              message a clear visual voice. Designed around your brand, your
              offer and the people you want to reach.
            </p>
            <ul className="svc-service-list">
              <li>Instagram posts & posters</li>
              <li>Ad creatives & campaign variations</li>
              <li>Carousels, Stories & launch graphics</li>
            </ul>
            <Link className="svc-text-link" to="/contact">
              LET’S SHAPE YOUR CAMPAIGN <span>↗</span>
            </Link>
          </div>
          <div
            className="svc-poster-stage"
            aria-label="Illustrative Instagram poster and ad designs"
          >
            <div className="svc-poster svc-poster--photo">
              <img
                src="/project-visuals/lifestyle.jpg"
                srcSet={responsiveImageSet("/project-visuals/lifestyle.jpg")}
                sizes="(max-width: 767px) 45vw, 30vw"
                alt="An amber drink being poured, used in a poster design concept"
                loading="lazy"
              />
              <div className="svc-poster-top">
                AFTER HOURS <span>EST. WHENEVER.</span>
              </div>
              <div className="svc-poster-title">
                A slower
                <br />
                kind of
                <br />
                <em>evening.</em>
              </div>
              <span className="svc-poster-foot">
                GOOD COMPANY. GREAT CONVERSATION.
              </span>
            </div>
            <div className="svc-poster svc-poster--type">
              <small>THE EVERYDAY EDIT</small>
              <strong>
                Less noise.
                <br />
                More
                <br />
                <em>feeling.</em>
              </strong>
              <div className="svc-poster-crop">
                <img
                  src="/project-visuals/studio-detail.jpg"
                  srcSet={responsiveImageSet("/project-visuals/studio-detail.jpg")}
                  sizes="(max-width: 767px) 40vw, 25vw"
                  alt="A fountain pen on paper in an editorial social creative"
                  loading="lazy"
                />
              </div>
              <span>MAKE YOUR MARK. ↗</span>
            </div>
            <div className="svc-concept-caption">
              POSTER & AD CONCEPTS / 4:5 + 9:16 FORMATS
            </div>
          </div>
        </div>
      </section>

      <section className="svc-systems" id="business-systems">
        <div className="svc-eyebrow">
          <span>03 / BUSINESS SYSTEMS</span>
          <span>GOOD DESIGN GOES BEYOND THE SURFACE.</span>
        </div>
        <div className="svc-system-heading svc-reveal">
          <h2>
            Behind a good business,
            <br />a better way to work.
          </h2>
          <p>
            Custom CRM, CMS and ERP systems that fit your team’s everyday needs.
          </p>
        </div>
        <div className="svc-system-grid">
          <div className="svc-system-copy">
            <div
              className="svc-system-tabs"
              role="tablist"
              aria-label="Explore business systems"
            >
              {systems.map((item, i) => (
                <button
                  key={item.id}
                  id={`tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-controls="system-preview"
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(event) => {
                    let next = i;
                    if (event.key === "ArrowRight")
                      next = (i + 1) % systems.length;
                    else if (event.key === "ArrowLeft")
                      next = (i + systems.length - 1) % systems.length;
                    else if (event.key === "Home") next = 0;
                    else if (event.key === "End") next = systems.length - 1;
                    else return;
                    event.preventDefault();
                    setActive(next);
                    document.getElementById(`tab-${systems[next].id}`)?.focus();
                  }}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <div className="svc-system-description" key={system.id}>
              <h3>{system.title}</h3>
              <p>{system.description}</p>
              <ul className="svc-service-list">
                {system.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <Link className="svc-text-link" to="/contact">
              TELL ME WHAT YOU NEED <span>↗</span>
            </Link>
          </div>
          <div
            className="svc-system-visual"
            role="tabpanel"
            id="system-preview"
            aria-labelledby={`tab-${system.id}`}
            tabIndex={0}
          >
            <div className="svc-dashboard">
              <div className="svc-dashboard-bar">
                <strong>
                  workspace<span>®</span>
                </strong>
                <span>{system.name} / OVERVIEW</span>
                <b>F</b>
              </div>
              <div className="svc-dashboard-body" key={system.id}>
                <div className="svc-dashboard-title">
                  <small>MAKE SPACE FOR THE WORK.</small>
                  <h3>{system.screenTitle}</h3>
                  <span>
                    Overview <i /> Activity <i /> Team
                  </span>
                </div>
                <div className="svc-dashboard-columns">
                  {system.columns.map((column, columnIndex) => (
                    <div className="svc-dashboard-column" key={column.name}>
                      <h4>
                        {column.name}
                        <span>{column.entries.length}</span>
                      </h4>
                      {column.entries.map((entry, i) => (
                        <div className="svc-dashboard-card" key={entry}>
                          {i === 0 && (
                            <img
                              src={`/project-visuals/${previewImages[system.id][columnIndex]}`}
                              srcSet={responsiveImageSet(`/project-visuals/${previewImages[system.id][columnIndex]}`)}
                              sizes="(max-width: 767px) 25vw, 12vw"
                              alt=""
                              loading="lazy"
                            />
                          )}
                          <small>{column.status}</small>
                          <strong>{entry}</strong>
                          <span>
                            View details <b>↗</b>
                          </span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="svc-concept-caption">
              ILLUSTRATIVE INTERFACE / SAMPLE DATA
            </div>
          </div>
        </div>
      </section>

      <section className="svc-automation" id="automations">
        <div className="svc-automation-photo">
          <img
            src="/project-visuals/services-collaboration.jpg"
            srcSet={responsiveImageSet("/project-visuals/services-collaboration.jpg")}
            sizes="(max-width: 767px) 100vw, 50vw"
            alt="People collaborating around a table"
            loading="lazy"
          />
          <span>MORE TIME FOR THE WORK THAT MATTERS.</span>
        </div>
        <div className="svc-automation-copy">
          <small>04 / AUTOMATIONS</small>
          <h2>
            Let the busywork
            <br />
            take care of itself.
          </h2>
          <p>
            Connect your forms, tools and business systems. Move information,
            assign tasks and trigger follow-ups through workflows built around
            your day.
          </p>
          <ul className="svc-service-list">
            <li>Lead capture & routing</li>
            <li>App integrations & data sync</li>
            <li>Notifications, reminders & recurring tasks</li>
          </ul>
          <div
            className="svc-workflow"
            aria-label="Example automated enquiry workflow"
          >
            {[
              {
                title: "An enquiry comes in",
                desc: "Your website form captures the details.",
              },
              {
                title: "The right record is updated",
                desc: "Contact details move into your CRM.",
              },
              {
                title: "The next step is ready",
                desc: "A follow-up task is created for your team.",
              },
            ].map((step, i) => (
              <div className="svc-flow-step" key={step.title}>
                <span className="svc-flow-icon">
                  {i === 0 ? "↗" : i === 1 ? "⇄" : "✓"}
                </span>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.desc}</p>
                </div>
                {i < 2 && (
                  <span className="svc-flow-connection" aria-hidden="true">
                    <i />
                  </span>
                )}
              </div>
            ))}
          </div>
          <Link className="svc-text-link" to="/contact">
            LET’S CONNECT THE DOTS <span>↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
