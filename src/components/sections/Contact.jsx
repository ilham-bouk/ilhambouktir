import { site } from "../../data/site.js";
import Section from "../ui/Section.jsx";
import ContactForm from "./ContactForm.jsx";

export default function Contact() {
  return (
    <Section
      id="contact"
      title="Contact" 
      alt
      pattern
      intro={
        <>
          Have a project in mind, or a frontend role to fill? Send me a
          message and I&rsquo;ll get back to you, or email me directly at{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </>
      }
    >

      <div className="mx-auto max-w-2xl">
        <ContactForm />
      </div>

    </Section>
  );
}