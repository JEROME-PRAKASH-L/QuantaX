import type { Metadata } from "next";
import Link from "next/link";
import { contact } from "@/lib/contact";
import styles from "@/components/contact.module.css";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms for using the QuntaX website, reviewing concept projects and requesting software services.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <main className={styles.legal}>
      <p className="eyebrow">QuntaX / Legal</p>
      <h1>Terms and Conditions</h1>
      <p>These terms apply when you use the QuntaX website. A separate written agreement governs paid software, design and consulting services.</p>

      <h2>Project inquiries</h2>
      <p>Sending a brief or choosing a budget does not create a contract or guarantee a price, timeline or meeting. We confirm scope, fees, delivery dates and ownership of deliverables separately.</p>

      <h2>Illustrative content</h2>
      <p>Projects marked as concepts demonstrate design and development ideas. Sample reviews and illustrative statistics are not client endorsements or verified business outcomes. Examples do not guarantee results for a particular project.</p>

      <h2>Website materials</h2>
      <p>QuntaX and the respective rights holders retain ownership of the content, software, artwork and trademarks on this site. Please obtain permission before reproducing or distributing protected materials beyond uses allowed by law.</p>

      <h2>Responsible use</h2>
      <p>Use the site lawfully. Do not interfere with its operation, submit spam or send personal or proprietary information you aren’t authorized to share. Our <Link href="/privacy">Privacy Policy</Link> explains how we handle inquiries.</p>

      <h2>Questions</h2>
      <p>For questions about these terms or permission to use site content, contact <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
    </main>
  );
}
