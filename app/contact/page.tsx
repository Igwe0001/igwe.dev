import { Split, Head, Accordion, InView } from "@/components/client";
import { WhatsApp } from "@/components/server";
import { EMAIL, faq } from "@/lib/data";
export const metadata = { title: "Contact — Igwe" };
export default function Contact() {
  return <><section className="c pgh"><Split as="h1" className="big">Let’s make something together.</Split></section>
    <section className="c" style={{ paddingTop: 20 }}><div className="two">
      <InView data-r=""><p style={{ maxWidth: "26em" }}>The quickest way to reach me is on WhatsApp. Tell me a little about your project and I’ll get back to you.</p>
        <dl className="dl"><div><dt>WhatsApp</dt><dd>+234 901 339 1302</dd></div><div><dt>Email</dt><dd><a className="u" href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div><div><dt>Status</dt><dd>Available for freelance</dd></div></dl></InView>
      <InView data-r="" delay={0.15}><WhatsApp /></InView></div></section>
    <section className="c"><Head>Good to Know</Head><InView data-r="" style={{ maxWidth: 640 }}><Accordion items={faq} /></InView></section></>;
}
