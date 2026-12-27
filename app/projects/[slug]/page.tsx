import Image from "next/image";
import type { ReactNode } from "react";
import { projects, Block, Project } from "@/lib/projects";
import { notFound } from "next/navigation";
import { TransitionLink } from "@/app/components/TransitionLink";
import ProjectStickyNav from "@/app/components/ProjectStickyNav";
import { IconArrowLeft, IconLink } from "@/app/components/icons";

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

type ImageCard = Extract<Block, { type: "image-card" }>;

function renderImageCardGroup(cards: ImageCard[], key: string) {
  const grid = cards.length > 0 && cards.every((c) => c.size === "sm");
  return (
    <div key={key} className={grid ? "image-cards image-cards--grid" : "image-cards"}>
      {cards.map((card, i) => (
        <div key={i} className="image-card">
          <div className="image-card-img">
            <Image
              src={card.src}
              alt={card.alt}
              width={card.width ?? 1356}
              height={card.height ?? 936}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>
          {(card.title || card.note) && (
            <div className="image-card-caption">
              {card.title && <span className="image-card-title">{card.title}</span>}
              {card.note && <span className="image-card-note">{card.note}</span>}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* Render a section's blocks in author order: text renders inline, while runs of
   consecutive images collapse into an image group. A run is split when the
   small-grid flag (size: "sm") changes, so full-bleed images and sticker grids
   stay in separate groups even when listed back to back. */
function renderMixedSection(blocks: Block[]) {
  const out: ReactNode[] = [];
  let buf: ImageCard[] = [];
  const flush = (key: string) => {
    if (buf.length) {
      out.push(renderImageCardGroup(buf, `g-${key}`));
      buf = [];
    }
  };
  blocks.forEach((block, i) => {
    if (block.type === "image-card") {
      const sameGroup = buf.length === 0 || (buf[0].size === "sm") === (block.size === "sm");
      if (!sameGroup) flush(`${i}`);
      buf.push(block);
    } else {
      flush(`${i}`);
      out.push(renderBlock(block, i));
    }
  });
  flush("end");
  return out;
}

function renderGridImage(card: ImageCard, key: string | number) {
  return (
    <figure key={key} className={card.half ? "grid-figure grid-figure--half" : "grid-figure"}>
      <div className="grid-figure-img">
        <Image
          src={card.src}
          alt={card.alt}
          width={card.width ?? 1356}
          height={card.height ?? 936}
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>
      {(card.title || card.note) && (
        <figcaption className="image-card-caption">
          {card.title && <span className="image-card-title">{card.title}</span>}
          {card.note && <span className="image-card-note">{card.note}</span>}
        </figcaption>
      )}
    </figure>
  );
}

/* Grid layout: text blocks land in the right column (via CSS), full images span
   both columns, half images take one, and runs of small "sm" images collapse
   into a single full-width row that fills the width. */
function renderGridSection(blocks: Block[]) {
  const out: ReactNode[] = [];
  let stickers: ImageCard[] = [];
  const flush = (key: string) => {
    if (stickers.length) {
      out.push(
        <div key={`s-${key}`} className="sticker-row">
          {stickers.map((c, i) => renderGridImage(c, i))}
        </div>
      );
      stickers = [];
    }
  };
  blocks.forEach((block, i) => {
    if (block.type === "image-card") {
      if (block.size === "sm") {
        stickers.push(block);
        return;
      }
      flush(`${i}`);
      out.push(renderGridImage(block, i));
    } else {
      flush(`${i}`);
      out.push(renderBlock(block, i));
    }
  });
  flush("end");
  return out;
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

function renderMeta(project: Project) {
  const hasMeta = project.role || project.timeline || project.status || project.tools;
  if (!hasMeta) return null;
  return (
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
                  <a className="inline-link" href={project.link} target="_blank" rel="noopener noreferrer">
                    Link
                    <IconLink size={16} stroke={2} aria-hidden />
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

      <ProjectStickyNav title={project.title} />

      {project.hero ? (
        <>
          <div className="project-hero" style={{ background: project.hero.background }}>
            <TransitionLink href="/" direction="back" className="hero-back">
              <IconArrowLeft size={18} stroke={2} aria-hidden />
              Back
            </TransitionLink>
            <div className="project-hero-media">
              <Image
                src={project.hero.src}
                alt={project.hero.alt}
                width={project.hero.width}
                height={project.hero.height}
                priority
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
          </div>

          <header className="project-intro">
            <div className="project-cover-title">
              <h1>{project.title}</h1>
              {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
            </div>
            {renderMeta(project)}
          </header>
        </>
      ) : (
        <div className="project-cover">
          <TransitionLink href="/" direction="back" className="cover-back">
            <IconArrowLeft size={18} stroke={2} aria-hidden />
            Back
          </TransitionLink>

          <div className="project-cover-title">
            <h1>{project.title}</h1>
            {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
          </div>

          {renderMeta(project)}
        </div>
      )}

      {project.layout === "grid"
        ? allSections.map((section) => (
            <section key={section.heading} className="project-grid">
              <h2>{section.heading}</h2>
              {renderGridSection(section.blocks)}
            </section>
          ))
        : (
          <>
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
                  {renderMixedSection(section.blocks)}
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
          </>
        )}

      {project.content && <p>{project.content}</p>}
    </main>
  );
}
