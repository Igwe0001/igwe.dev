"use client";
import { Children, ReactNode, cloneElement, isValidElement, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { categories } from "@/lib/data";

// split text into masked words, keeping nested links intact
function words(n: ReactNode, c = { i: 0 }): ReactNode {
  return Children.map(n, (ch: any) => {
    if (typeof ch === "string")
      return ch.split(/(\s+)/).map((p, j) => !p ? null : /^\s+$/.test(p) ? " " :
        <span key={j} className="w"><span style={{ ["--i" as any]: c.i++ }}>{p}</span></span>);
    if (isValidElement(ch)) return cloneElement(ch as any, {}, words((ch.props as any).children, c));
    return ch;
  });
}

// adds the "in" class when the element scrolls into view
export function InView({ as: T = "div", className, delay, style, children, ...p }: any) {
  const r = useRef<HTMLElement>(null);
  useEffect(() => {
    const e = r.current!;
    const o = new IntersectionObserver(([x]) => { if (x.isIntersecting) { e.classList.add("in"); o.disconnect(); } }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    o.observe(e); return () => o.disconnect();
  }, []);
  return <T ref={r} className={className} style={{ ...(delay ? { "--d": delay + "s" } : {}), ...style }} {...p}>{children}</T>;
}
export const Split = ({ as = "h2", className, children }: any) => <InView as={as} className={className}>{words(children)}</InView>;
export const Head = ({ children }: any) => <InView className="hd"><h2>{words(children)}</h2></InView>;

export function Header() {
  const p = usePathname();
  return <header><div className="c nav"><Link className="logo" href="/" aria-label="Home">ig</Link>
    <nav>{["work", "about", "contact"].map(k => { const v = k[0].toUpperCase() + k.slice(1);
      return <Link key={k} className="roll" href={"/" + k} aria-current={p === "/" + k ? "page" : undefined}><span data-t={v}>{v}</span></Link>; })}</nav></div></header>;
}

export function Portrait() {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const f = () => { const i = r.current?.querySelector("img"); if (i) i.style.transform = `translateY(${Math.min(scrollY, 600) * 0.07}px)`; };
    addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f);
  }, []);
  return <InView className="bird"><div ref={r}><Image src="/igwe.jpg" width={980} height={766} alt="Portrait of Igwe" priority unoptimized /></div></InView>;
}

const G = ["var(--g1)", "var(--g2)", "var(--g3)"];
export function Card({ p, i, grid }: any) {
  return <InView as="a" href="#" data-r="" className="card" delay={(i % 3) * 0.12} style={{ "--g": G[i % 3] }} draggable={false}>
    {grid ? <div className="meta"><span>{String(i + 1).padStart(2, "0")} {p.n}</span><em>{p.c}</em></div> : <span>{String(i + 1).padStart(2, "0")} {p.n}</span>}
    <div className="art"><i style={i > 2 ? { transform: "scaleX(-1)" } : undefined} /></div></InView>;
}

export function Track({ items }: any) {
  const r = useRef<HTMLDivElement>(null), c = useRef<HTMLDivElement>(null), s = useRef({ d: false, x: 0, l: 0 });
  useEffect(() => {
    const mv = (e: PointerEvent) => { if (s.current.d) r.current!.scrollLeft = s.current.l - (e.clientX - s.current.x); };
    const up = () => { s.current.d = false; r.current?.classList.remove("drag"); };
    addEventListener("pointermove", mv); addEventListener("pointerup", up);
    return () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", up); };
  }, []);
  return <><div className="track" ref={r}
    onPointerDown={e => { if (e.pointerType === "touch") return; s.current = { d: true, x: e.clientX, l: r.current!.scrollLeft }; r.current!.classList.add("drag"); }}
    onMouseMove={e => { const k = c.current!; k.style.setProperty("--x", e.clientX + "px"); k.style.setProperty("--y", e.clientY + "px"); k.classList.add("show"); }}
    onMouseLeave={() => c.current!.classList.remove("show")}
    onClickCapture={e => { if ((e.target as HTMLElement).closest('a[href="#"]')) e.preventDefault(); }}>
    {items.map((p: any, i: number) => <Card key={p.n} p={p} i={i} />)}</div>
    <div className="cur" ref={c}>Drag</div></>;
}

export function WorkGrid({ items }: any) {
  const [f, setF] = useState("All");
  const list = items.filter((p: any) => f === "All" || p.c === f);
  return <><div className="chips">{categories.map(x => <button key={x} className="chip" aria-pressed={f === x} onClick={() => setF(x)}>{x}</button>)}</div>
    <div className="pg">{list.map((p: any, i: number) => <Card key={f + p.n} p={p} i={i} grid />)}</div></>;
}

export function Accordion({ items, num }: any) {
  const [o, setO] = useState(0);
  return <>{items.map((x: any, i: number) => <div key={i} className={"it" + (o === i ? " open" : "")}>
    <button aria-expanded={o === i} onClick={() => setO(o === i ? -1 : i)}>{num && <i>{i + 1}</i>}{x.t}<s /></button>
    <div className="bd"><div><p>{x.d}</p></div></div></div>)}</>;
}
