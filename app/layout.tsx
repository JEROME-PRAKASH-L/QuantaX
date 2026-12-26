import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import Header from "@/components/Header";
import FooterWordmark from "@/components/FooterWordmark";
import { contact } from "@/lib/contact";
import { services } from "@/lib/services";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000"),
  ),
  title: { default: "QuntaX — Software Solutions", template: "%s | QuntaX" },
  description:
    "QuntaX designs and builds websites, mobile apps, AI automations and custom software.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <footer className="shell section">
          <div className="columns">
            <div>
              <h3>Beyond Code. Beyond Limits.</h3>
              <a href={"mailto:" + contact.email}>{contact.email}</a>
              {contact.socials.map((s) => (
                <a key={s.name} href={s.href}>
                  {s.name} <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
            <div>
              {[
                "Home",
                "About",
                "Services",
                "Projects",
                "Process",
                "Contact",
              ].map((x) => (
                <Link key={x} href={"/#" + x.toLowerCase()}>
                  {x}
                </Link>
              ))}
            </div>
            <div>
              {services.map((s) => (
                <Link key={s.slug} href={"/services/" + s.slug}>
                  {s.name}
                </Link>
              ))}
            </div>
          </div>
          <FooterWordmark />
          <div className="row">
            © {new Date().getFullYear()} QuntaX
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <a href="#top">
              Back to top <ArrowUp size={16} />
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
