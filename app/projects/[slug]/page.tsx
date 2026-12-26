import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ProjectDevice from "@/components/ProjectDevice";
import { projects, projectPaths } from "@/lib/projects";
import styles from "@/components/portfolio.module.css";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = projectPaths;
export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return {
    title: project.title + " — Concept case study",
    description: project.summary,
    alternates: { canonical: "/projects/" + slug },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[(index + 1) % projects.length];

  return (
    <main className={`shell ${styles.detail}`}>
      <Link className={styles.back} href="/#projects"><ArrowLeft size={17} /> All projects</Link>
      <div className={styles.detailIntro}>
        <div>
          <p className="eyebrow">Concept project · {project.category}</p>
          <h1>{project.title}</h1>
        </div>
        <div>
          <p>{project.summary}</p>
          <ul className={styles.tags}>{project.tags.map((name) => <li key={name}>{name}</li>)}</ul>
        </div>
      </div>
      <ProjectDevice project={project} />
      <div className={styles.story}>
        <div><h2>Design brief</h2><p>{project.challenge}</p></div>
        <div><h2>Our approach</h2><p>{project.approach}</p></div>
        <div><h2>Try the concept</h2><p>{project.walkthrough}</p>
          <Link className="primary" href={`/projects/${project.slug}/preview`}>Live preview <ArrowUpRight size={17} /></Link>
        </div>
      </div>
      <div className={styles.caseNav}>
        <Link href="/#contact">Start a project <ArrowUpRight size={17} /></Link>
        <Link href={`/projects/${next.slug}`}>Next case: {next.title} <ArrowUpRight size={17} /></Link>
      </div>
    </main>
  );
}
