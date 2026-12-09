import { Split, WorkGrid } from "@/components/client";
import { Cta } from "@/components/server";
import { projects } from "@/lib/data";
export const metadata = { title: "Work — Igwe" };
export default function Work() {
  return <><section className="c pgh"><Split as="h1" className="big">Selected work in websites, web apps &amp; interactive experiences.</Split></section>
    <section className="c" style={{ paddingTop: 20 }}><WorkGrid items={projects} /></section><Cta /></>;
}
