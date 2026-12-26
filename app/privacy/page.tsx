import type { Metadata } from "next";
import { contact } from "@/lib/contact";
import styles from "@/components/contact.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How QuntaX handles project inquiries, consultation requests and personal information.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <main className={styles.legal}>
      <p className="eyebrow">QuntaX / Legal</p>
      <h1>Privacy Policy</h1>
      <p>This policy explains how QuntaX uses information you share on this website or when you contact us about a project.</p>

      <h2>What we collect</h2>
      <p>When you send an inquiry, we receive your name, email address, chosen service, budget range and project description. You may also provide a company name, phone number, preferred meeting time or request for a WhatsApp reply. Please don’t include passwords, payment details or confidential client data.</p>

      <h2>How we use it</h2>
      <p>We use these details to review your request, prepare a response, arrange a consultation and discuss potential work. Our hosting infrastructure may process technical details such as your IP address and request time for security and abuse prevention.</p>

      <h2>Storage and sharing</h2>
      <p>Inquiries are stored on our server or sent to a service provider that helps us manage requests. We keep the information for as long as needed for your inquiry, an ongoing engagement or legal obligations. We don’t sell personal information.</p>

      <h2>External services</h2>
      <p>If you follow a link to a messaging service, booking platform or social network, that provider’s privacy policy applies to your activity on its service.</p>

      <h2>Your choices</h2>
      <p>To ask about your information or request access, correction or deletion, email <a href={`mailto:${contact.email}`}>{contact.email}</a>. We may need to verify your identity before acting on a request.</p>
    </main>
  );
}
