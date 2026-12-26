"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, CalendarDays, Check, ChevronDown, Mail, MessageCircle, X } from "lucide-react";
import { budgets, contact, type InquiryType } from "@/lib/contact";
import { services } from "@/lib/services";
import styles from "./contact.module.css";

function ServiceSelect({ slug }: { slug?: string | null }) {
  const selection = services.find((item) => item.slug === slug)?.name ?? "";
  return (
    <select key={selection} name="service" defaultValue={selection} required>
      <option value="" disabled>Select a service</option>
      {services.map(({ name }) => <option key={name}>{name}</option>)}
      <option>Not sure yet</option>
    </select>
  );
}

function SelectedService() {
  const params = useSearchParams();
  return <ServiceSelect slug={params.get("service")} />;
}

const requestLabels = {
  project: "Send inquiry",
  consultation: "Request a consultation",
  whatsapp: "Request a WhatsApp reply",
};

export default function Contact() {
  const [type, setType] = useState<InquiryType>("project");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  function revealPanel() {
    requestAnimationFrame(() => {
      const node = panel.current;
      if (!node) return;
      node.scrollIntoView({ block: "nearest" });
      (node.querySelector<HTMLElement>("input[name=name]") ?? node).focus({ preventScroll: true });
    });
  }

  function chooseType(mode: InquiryType) {
    setType(mode);
    setSent(false);
    setError("");
    revealPanel();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const phone = form.elements.namedItem("phone") as HTMLInputElement;
    if (phone.value && (!/^[+()\d .-]{7,32}$/.test(phone.value) || phone.value.replace(/\D/g, "").length < 7)) {
      phone.setCustomValidity("Enter a phone number with at least seven digits.");
      phone.reportValidity();
      return;
    }
    setError("");
    setPending(true);
    try {
      const endpoint = process.env.NEXT_PUBLIC_GITHUB_PAGES === "true"
        ? "https://quntax.vercel.app/api/inquiries"
        : "/api/inquiries";
      const result = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type }),
      });
      const response = await result.json();
      if (!result.ok || !response.id) {
        setError(response.error || "Please try again or contact us by email.");
        return;
      }
      setSent(true);
      revealPanel();
    } catch {
      setError("We couldn’t confirm receipt. Please check your connection or contact us by email.");
    } finally {
      setPending(false);
    }
  }

  const options = [
    { icon: MessageCircle, url: contact.whatsapp, label: "Chat on WhatsApp", type: "whatsapp" },
    { icon: CalendarDays, url: contact.booking, label: "Book a consultation", type: "consultation" },
  ] as const;

  return (
    <section id="contact" aria-labelledby="contact-title" className={`section ${styles.contact}`}>
      <div className={`shell ${styles.grid}`}>
        <div className={styles.intro}>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" className={`section-title ${styles.headline}`}>
            Have an Idea?<br /><span>Let’s Make It Real.</span>
          </h2>
          <div className={styles.methods}>
            <a href={`mailto:${contact.email}`}><Mail />{contact.email}<ArrowUpRight /></a>
            {options.map(({ icon: Icon, url, label, type: mode }) => url ? (
              <a key={mode} href={url} target="_blank" rel="noopener noreferrer">
                <Icon />{label}<ArrowUpRight />
              </a>
            ) : (
              <button key={mode} type="button" onClick={() => chooseType(mode)} disabled={pending}
                aria-pressed={!sent && type === mode} aria-controls="project-inquiry">
                <Icon />{requestLabels[mode]}<ArrowUpRight />
              </button>
            ))}
          </div>
          {contact.socials.length > 0 && (
            <div className={styles.socials}>
              {contact.socials.map(({ href, name }) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer">{name}</a>
              ))}
            </div>
          )}
        </div>

        <div id="project-inquiry" ref={panel} className={styles.panel} tabIndex={-1}>
          {sent ? (
            <div className={styles.success}>
              <Check size={34} />
              <h3>Thank you.</h3>
              <p role="status">
                {type === "consultation" ? "Your request is in. We’ll email you to confirm a time before your consultation."
                  : type === "whatsapp" ? "We received your inquiry and your request for a WhatsApp reply."
                    : "We received your project inquiry. We’ll follow up by email."}
              </p>
              <button type="button" className="primary" onClick={() => chooseType("project")}>Send another inquiry</button>
            </div>
          ) : (
            <form method="post" action="/api/inquiries" aria-label="Project inquiry" onSubmit={submit} aria-busy={pending}>
              <fieldset className={styles.fields} disabled={pending}>
                {type !== "project" && (
                  <div className={styles.preference}>
                    {type === "consultation" ? "Consultation request" : "Reply via WhatsApp"}
                    <button type="button" onClick={() => chooseType("project")} aria-label="Return to standard inquiry">
                      <X size={17} />
                    </button>
                  </div>
                )}
                <label>Full Name
                  <input name="name" placeholder="Your name" autoComplete="name" required maxLength={100} pattern={".*\\S.*"} />
                </label>
                <label>Email Address
                  <input name="email" placeholder="you@company.com" autoComplete="email" type="email"
                    required maxLength={254} pattern={".+@.+\\..+"} title="Include your full email domain, e.g. example.com" />
                </label>
                <label>Phone Number {type !== "whatsapp" && <small>Optional</small>}
                  <input name="phone" placeholder="+1 555 000 0000" autoComplete="tel" type="tel"
                    required={type === "whatsapp"} maxLength={32} onInput={(e) => e.currentTarget.setCustomValidity("")} />
                </label>
                <label>Company Name <small>Optional</small>
                  <input name="company" placeholder="Your company" autoComplete="organization" maxLength={150} />
                </label>
                <label>Service Required
                  <span className={styles.select}>
                    <Suspense fallback={<ServiceSelect />}><SelectedService /></Suspense>
                    <ChevronDown />
                  </span>
                </label>
                <label>Project Budget <small>USD</small>
                  <span className={styles.select}>
                    <select name="budget" defaultValue="" required>
                      <option value="" disabled>Select a range</option>
                      {budgets.map((budget) => <option key={budget}>{budget}</option>)}
                    </select>
                    <ChevronDown />
                  </span>
                </label>
                {type === "consultation" && (
                  <label className={styles.wide}>Preferred time &amp; time zone
                    <input name="preferredTime" placeholder="e.g. Tuesdays at 2 pm IST" required maxLength={150} pattern={".*\\S.*"} />
                  </label>
                )}
                <label className={styles.wide}>Project Description
                  <textarea name="description" rows={4} required maxLength={4000} placeholder="What would you like to build?"
                    onInput={(e) => e.currentTarget.setCustomValidity(e.currentTarget.value.trim() ? "" : "Describe your project.")} />
                </label>
                <input name="website" aria-hidden="true" tabIndex={-1} autoComplete="off" className={styles.trap} />
                {error && <p className={styles.error} role="alert">{error} <a href={`mailto:${contact.email}`}>{contact.email}</a></p>}
                <div className={styles.submit}>
                  <button type="submit" className="primary">
                    {pending ? "Sending…" : requestLabels[type]}<ArrowUpRight size={18} />
                  </button>
                  <Link href="/privacy">Privacy policy</Link>
                </div>
              </fieldset>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
