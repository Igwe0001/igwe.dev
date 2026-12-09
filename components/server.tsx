import Link from "next/link";
import { WA, EMAIL, skills } from "@/lib/data";
import { InView } from "./client";

export const WhatsApp = () => <a className="wa" href={WA} target="_blank" rel="noopener noreferrer">
  <strong>Chat on WhatsApp ↗</strong><small>+234 901 339 1302</small></a>;
export const Marquee = () => <div className="mq" aria-hidden="true"><div>{[...skills, ...skills].map((s, i) => <span key={i}>{s}</span>)}</div></div>;
export const Cta = () => <section className="c cta"><InView as="p" data-r="">Have a project in mind?</InView>
  <InView as="div" data-r="" delay={0.1}><Link href="/contact">Let’s talk ↗</Link></InView></section>;
export const Footer = () => <footer className="c ft"><Link className="logo" href="/" aria-label="Home">ig</Link>
  <span>© 2026 Nwobodo Igwebuike Emmanuel. All rights reserved.</span>
  <div><a href={`mailto:${EMAIL}`} aria-label="Email">@</a><a href={WA} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">wa</a></div></footer>;
export const Fab = () => <a className="fab" href={WA} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>;
