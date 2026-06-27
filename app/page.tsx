import Link from "next/link";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <main>
      <section>
        <h1>Your Name</h1>
        <p>Product designer. Placeholder intro text — replace this with your actual bio.</p>
      </section>

      <section>
        <a href="mailto:you@example.com">Email</a>
        {" · "}
        <a href="https://linkedin.com/in/yourhandle" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        {" · "}
        <Link href="/archive">Archive</Link>
      </section>

      <section>
        <ul>
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`}>
                {p.title}
              </Link>
              {" "}
              <span>{p.year}</span>
              {" — "}
              <span>{p.description}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
