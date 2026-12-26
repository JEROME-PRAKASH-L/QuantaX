import EditDemo from "@/components/EditDemo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Play, Plus } from "lucide-react";
import ServiceArt from "@/components/ServiceArt";
import s from "@/components/services.module.css";
import { services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

function getService(slug: string) {
  return services.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  return {
    title: service.name,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  const next = services[(services.indexOf(service) + 1) % services.length];

  return (
    <main className={`shell ${s.detail}`}>
      <Link href="/#services" className={s.back}><ArrowLeft size={17} aria-hidden="true" /> All services</Link>
      <div className={s.intro}>
        <div>
          <h1>{service.name}</h1>
          <p>{service.introduction}</p>
          <div className={s.introActions}>
          <Link className="primary" href={`/?service=${service.slug}#contact`}>Start a Project <ArrowUpRight size={19} aria-hidden="true" /></Link>
          {service.art === "film" && <a className={s.tryEdit} href="#edit"><Play size={16} aria-hidden="true" /> Try the edit</a>}
          </div>
        </div>
        <ServiceArt service={service} />
      </div>
      {service.art === "film" && <EditDemo />}
      <section className={s.detailBlock} aria-labelledby="deliverables">
        <h2 id="deliverables">What we deliver</h2>
        <div>
          {service.deliverables.map(([title, body], index) => (
            <div key={title} className={s.deliverable}>
              <span>0{index + 1}</span>
              <div><h3>{title}</h3><p>{body}</p></div>
            </div>
          ))}
        </div>
      </section>
      <section className={s.detailBlock} aria-labelledby="questions">
        <h2 id="questions">Common questions</h2>
        <div>
          {service.questions.map(([title, body]) => (
            <details key={title}>
              <summary>{title}<Plus aria-hidden="true" size={20} /></summary>
              <p>{body}</p>
            </details>
          ))}
        </div>
      </section>
      <Link href={`/services/${next.slug}`} className={s.next}>
        <span className="eyebrow">Next service</span>
        <span>{next.name}<ArrowUpRight aria-hidden="true" /></span>
      </Link>
    </main>
  );
}
