import Link from "next/link";
import { projects } from "@/lib/projects";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main>
      <Link href="/">← Back</Link>
      <h1>{project.title}</h1>
      <p>{project.year}</p>
      <p>{project.content}</p>
    </main>
  );
}
