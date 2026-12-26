import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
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
    title: project.title + " — Interactive preview",
    description: project.walkthrough,
    alternates: { canonical: "/projects/" + slug + "/preview" },
    robots: { index: false },
  };
}

export default async function Preview({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className={`shell ${styles.detail}`}>
      <Link className={styles.back} href={`/projects/${slug}`}><ArrowLeft size={17} /> Back to case study</Link>
      <div className={styles.detailIntro}>
        <div>
          <p className="eyebrow">Interactive concept preview</p>
          <h1>{project.title}</h1>
        </div>
        <p>{project.walkthrough}</p>
      </div>
      <ProjectDevice project={project} interactive />
    </main>
  );
}
