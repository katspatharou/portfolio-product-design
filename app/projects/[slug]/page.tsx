import Image from "next/image";
import { projects, Block } from "@/lib/projects";
import { notFound } from "next/navigation";
import { TransitionLink } from "@/app/components/TransitionLink";
import { ProjectScrollObserver } from "@/app/components/ProjectScrollObserver";

function renderBlock(block: Block, i: number) {
  if (block.type === "p") return <p key={i}>{block.text}</p>;
  if (block.type === "h3") return <h3 key={i}>{block.text}</h3>;
  if (block.type === "image-card") return null;
  const Tag = block.type === "ol" ? "ol" : "ul";
  return (
    <Tag key={i}>
      {block.items.map((item, j) => (
        <li key={j}>{item}</li>
      ))}
    </Tag>
  );
}

function renderImageCards(blocks: Block[]) {
  const cards = blocks.filter((b) => b.type === "image-card") as Extract<Block, { type: "image-card" }>[];
  return (
    <div className="image-cards">
      {cards.map((card, i) => (
        <div key={i} className="image-card">
          <div className="image-card-img">
            <Image src={card.src} alt={card.alt} fill style={{ objectFit: "contain", objectPosition: "top" }} />
          </div>
          <div className="image-card-caption">
            <span className="image-card-title">{card.title}</span>
            {card.note && <span className="image-card-note">{card.note}</span>}
          </div>
        </div>
      ))}
    </div>
  );
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

const PAIRED_HEADINGS = new Set(["Challenge", "Constraints"]);
const OUTCOME_HEADINGS = new Set(["Outcome", "Outcomes"]);

function renderSectionTimeline(blocks: Block[]) {
  const firstH3 = blocks.findIndex((b) => b.type === "h3");
  const intro = firstH3 > 0 ? blocks.slice(0, firstH3) : [];
  const rest = firstH3 >= 0 ? blocks.slice(firstH3) : blocks;
  return (
    <>
      {intro.map((b, i) => renderBlock(b, i))}
      {rest.length > 0 && (
        <div className="section-timeline">
          {rest.map((b, i) => renderBlock(b, i))}
        </div>
      )}
    </>
  );
}

function renderOutcomeCards(blocks: Block[]) {
  const cards: { title: string; body: string }[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (block.type === "h3") {
      const next = blocks[i + 1];
      if (next?.type === "p") {
        cards.push({ title: block.text, body: next.text });
        i++;
      }
    }
  }
  return (
    <div className="outcome-cards">
      {cards.map((card, i) => (
        <div key={i} className="outcome-card">
          <h3>{card.title}</h3>
          <p>{card.body}</p>
        </div>
      ))}
    </div>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const hasMeta = project.role || project.timeline || project.status || project.tools;

  const allSections = project.sections ?? [];
  const firstPairedIdx = allSections.findIndex((s) => PAIRED_HEADINGS.has(s.heading));
  const lastPairedIdx = allSections.reduce(
    (acc, s, i) => (PAIRED_HEADINGS.has(s.heading) ? i : acc),
    -1
  );
  const beforePaired = firstPairedIdx > 0 ? allSections.slice(0, firstPairedIdx) : [];
  const pairedSections = allSections.filter((s) => PAIRED_HEADINGS.has(s.heading));
  const afterPaired = lastPairedIdx >= 0 ? allSections.slice(lastPairedIdx + 1) : allSections;

  return (
    <main className="project">
      {project.color && (
        <style>{`:root { --color-bg: ${project.color}; }`}</style>
      )}

      <ProjectScrollObserver />

      <div className="project-cover">
        <TransitionLink href="/" direction="back">← Back</TransitionLink>

        <div className="project-cover-title">
          <h1>{project.title}</h1>
          {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
        </div>
      </div>

      <div className="project-body">
        {hasMeta && (
          <section className="project-meta">
            <div className="meta-col">
              {project.role && (
                <div className="meta-row">
                  <span className="meta-label">My role</span>
                  <span>{project.role}</span>
                </div>
              )}
              {project.timeline && (
                <div className="meta-row">
                  <span className="meta-label">Timeline</span>
                  <span>{project.timeline}</span>
                </div>
              )}
            </div>
            <div className="meta-col">
              {project.status && (
                <div className="meta-row">
                  <span className="meta-label">Status</span>
                  <span>
                    {project.status}
                    {project.link && (
                      <>
                        {" · "}
                        <a href={project.link} target="_blank" rel="noopener noreferrer">
                          Link
                        </a>
                      </>
                    )}
                  </span>
                </div>
              )}
              {project.tools && (
                <div className="meta-row">
                  <span className="meta-label">Tools</span>
                  <span>{project.tools.join(", ")}</span>
                </div>
              )}
            </div>
          </section>
        )}

        {beforePaired.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.blocks.map((block, i) => renderBlock(block, i))}
          </section>
        ))}

        {pairedSections.length > 0 && (
          <div className="paired-sections">
            {pairedSections.map((section) => (
              <div key={section.heading} className="paired-card">
                <h3>{section.heading}</h3>
                {section.blocks.map((block, i) => renderBlock(block, i))}
              </div>
            ))}
          </div>
        )}

        {afterPaired.map((section) =>
          OUTCOME_HEADINGS.has(section.heading) ? (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {renderOutcomeCards(section.blocks)}
            </section>
          ) : section.blocks.some((b) => b.type === "image-card") ? (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {renderImageCards(section.blocks)}
            </section>
          ) : section.blocks.some((b) => b.type === "h3") ? (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {renderSectionTimeline(section.blocks)}
            </section>
          ) : (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.blocks.map((block, i) => renderBlock(block, i))}
            </section>
          )
        )}

        {project.content && <p>{project.content}</p>}
      </div>
    </main>
  );
}
