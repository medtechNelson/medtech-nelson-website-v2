import { createFileRoute } from "@tanstack/react-router";
import ContactSection from "@/components/ContactSection";
import { pageHead } from "@/lib/pages";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Get in touch with Nelson Igbiriki about digital health products, partnerships and imaging technology."),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="pt-16 md:pt-20 bg-gradient-ink">
      <ContactSection />
    </div>
  );
}
