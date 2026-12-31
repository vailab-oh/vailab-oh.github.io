import type { Metadata } from "next";
import { publications } from "@/data/publications";

const papers: Record<string, string[]> = {
  "autonomous-systems": ["chang-autonomous-mission","oh-flight-control-fault"],
  "path-planning": ["oh-time-window-uav"],
  "computer-vision": ["jang-triv-net","jang-xgate-net","oh-camera-shaken"],
  "medical-imaging": ["choi-multi-organ"]
};
import { PageFrame } from "@/components/SiteShell";
import { researchAreas } from "@/data/research";

export const metadata: Metadata = {
  title: "Research",
  description: "Research themes and programs of the Vision & Autonomous Intelligence Lab.",
  alternates: { canonical: "/research/" },
};

export default function ResearchPage() {
  return <PageFrame>
    <section className="section-shell research-page-intro">
      <div><h1>Research</h1></div>
      <p>Four complementary areas connect visual understanding, constrained planning, dependable autonomy, and medical image intelligence.</p>
      <nav className="research-area-index" aria-label="Research areas">{researchAreas.map((area) => <a href={`#${area.id}`} key={area.id}><span>{area.number}</span>{area.title}</a>)}</nav>
    </section>
    <section className="section-shell research-detail-list">{researchAreas.map((area) => <article id={area.id} key={area.id} className="research-detail"><div className="detail-number">{area.number}</div><div className="detail-copy"><p className="detail-kicker">{area.kicker}</p><h2>{area.title}</h2><p>{area.summary}</p></div><ul>{area.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul><div className="area-papers"><strong>Selected publications</strong>{publications.filter(p => papers[area.id]?.includes(p.id)).map(p => <div key={p.id}><a href={p.url}>{p.title}</a><small>{p.venue} · {p.year}</small>{p.codeUrl && <a href={p.codeUrl}>Code</a>}</div>)}</div></article>)}</section>

  </PageFrame>;
}
