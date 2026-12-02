import type { Metadata } from "next";
import ContactBanner from "@/components/contact/ContactBanner";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a web development, UI/UX design, or workflow automation project with Saif Ali.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen w-full bg-white text-[#111113]">
      <ContactBanner />
      <ContactForm />
    </main>
  );
}
