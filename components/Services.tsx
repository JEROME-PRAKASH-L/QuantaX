import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";
import ServiceArt from "./ServiceArt";
import s from "./services.module.css";

export default function Services() {
  return (
    <section id="services" className="shell section" aria-labelledby="services-heading">
      <p className="eyebrow">Our services</p>
      <h2 id="services-heading" className="section-title">Powerful Solutions.<br />Endless Possibilities.</h2>
      <div className={s.grid}>
        {services.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className={service.featured ? `${s.card} ${s.featured}` : s.card}
            prefetch={false}
            style={{ "--hue": service.color } as CSSProperties}
          >
            <ArrowUpRight aria-hidden="true" className={s.arrow} size={22} strokeWidth={1.6} />
            <ServiceArt service={service} />
            <div className={s.copy}>
              {service.featured && <span className={s.badge}><i aria-hidden="true" />New service</span>}
              <h3>{service.name}</h3>
              <p>{service.summary}</p>
              {service.highlights && (
                <ul className={s.chips} aria-label={`${service.name} includes`}>
                  {service.highlights.map(item => <li key={item}>{item}</li>)}
                </ul>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
