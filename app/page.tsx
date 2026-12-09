import Link from "next/link";
import { Split, Head, Portrait, Track, Accordion, InView } from "@/components/client";
import { Marquee, WhatsApp } from "@/components/server";
import { projects, services } from "@/lib/data";

export default function Home() {
  return <>
    <section className="c hero"><Split as="h1">I’m Igwe, a front-end developer based in Nigeria. <Link className="u" href="/contact">Available</Link> for freelance &amp; collaborations.</Split><Portrait /></section>
    <section className="c" id="work"><Head>Projects</Head><Track items={projects.slice(0, 5)} />
      <p style={{ marginTop: 22 }}><Link className="lnk" href="/work">View all projects <b>→</b></Link></p></section>
    <section className="c"><Head>About Me</Head><div className="two">
      <InView data-r=""><p>I’m a front-end developer with over 5 years of combined experience across front-end development, technical support and business systems. I build fast, responsive, production-ready websites, from client requirements through to delivery.</p>
        <p>I use React, Next.js and Three.js to build modern, interactive and animated web experiences.</p></InView>
      <InView data-r="" delay={0.15}><p>What I can build for you:</p><Accordion items={services} num /></InView></div></section>
    <Marquee />
    <section className="c" id="contact"><Head>Say Hello</Head><div className="two">
      <InView data-r=""><p style={{ maxWidth: "26em" }}>Looking to start a new project or just want to say hi? Send me a message on WhatsApp and let’s talk.</p></InView>
      <InView data-r="" delay={0.15}><WhatsApp /></InView></div></section>
  </>;
}
