import { projects } from "@/lib/projects";
import { TransitionLink } from "./components/TransitionLink";
import { IconArrowUpRight } from "./components/icons";

export default function Home() {
  return (
    <main>
      <style>{"html { height: 100dvh; overflow-y: auto; }"}</style>
      <section className="hero">
        <h1>
          Hi, I&apos;m Kat, a <strong>designer</strong> with a background in{" "}
          <em>graphic design</em> and growing experience in{" "}
          <em>user experience</em> and <em>digital design</em>.
        </h1>
        <div style={{ display: "flex", flexDirection: "column", gap: "0rem" }}>
          <p>Currently a <strong>Product Designer</strong> at <a className="inline-link" href="https://www.viva.com" target="_blank" rel="noopener noreferrer"><strong>viva.com</strong><IconArrowUpRight size={18} stroke={2} className="link-arrow" aria-hidden /></a></p>
          <p>
            Say hello at{" "}
            <a className="inline-link" href="mailto:kat.spatharou@gmail.com"><strong>kat.spatharou@gmail.com</strong><IconArrowUpRight size={18} stroke={2} className="link-arrow" aria-hidden /></a>
              {/* {} or find me on <a
              href="https://www.linkedin.com/in/katspatharou"
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>LinkedIn</strong>
            </a> */}
          </p>
        </div>
      </section>

      <section>
        <h3>Selected work</h3>
        <ul className="project-list">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <TransitionLink href={`/projects/${p.slug}`} className="project-row">
                <span className="project-title">
                  <span className="project-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {p.title}
                  <sup className="project-year">{p.year}</sup>
                </span>
                <span className="project-context">{p.context}</span>
                <span className="project-discipline">{p.discipline}</span>
              </TransitionLink>
            </li>
          ))}
        </ul>
      </section>

      <footer>
        <p>© 2026 All rights reserved</p>
      </footer>
    </main>
  );
}
