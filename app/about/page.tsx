import { Split, Head, Portrait, InView } from "@/components/client";
import { Marquee, Cta } from "@/components/server";
import { experience, stack } from "@/lib/data";
export const metadata = { title: "About — Igwe" };
export default function About() {
  return <>
    <section className="c hero"><Split as="h1">I build fast, interactive websites that are a pleasure to use.</Split><Portrait /></section>
    <section className="c" style={{ paddingTop: 0 }}><Head>About Me</Head><div className="two">
      <InView data-r=""><p>I’m a detail-oriented front-end developer with over 5 years of combined experience across front-end development, technical support, research and business systems. I’m currently a Front-End Developer at TalkStuff Digital Services Ltd, building responsive, production-ready web solutions.</p>
        <p>I turn Figma designs into pixel-accurate code with React, Next.js and TypeScript, create animated experiences with Three.js and Framer Motion, and integrate REST APIs and third-party services.</p>
        <p>I hold a B.Sc. in Computer Science from the University of Abuja, where I also served as Director of Software.</p></InView>
      <InView data-r="" delay={0.15}><p>Experience &amp; education</p><ul className="xp">{experience.map(x => <li key={x[1] + x[2]}><span>{x[0]}</span><span>{x[1]}</span><span>{x[2]}</span></li>)}</ul></InView></div></section>
    <Marquee />
    <section className="c"><Head>What I Work With</Head><div className="steps">{stack.map((s, i) =>
      <InView key={s.t} data-r="" delay={i * 0.12}><h3>{s.t}</h3><p>{s.d}</p></InView>)}</div></section><Cta /></>;
}
