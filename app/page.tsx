import Link from "next/link";
import { ProfileLinks } from "@/components/ProfileLinks";
import { RecruitmentCallout } from "@/components/RecruitmentCallout";
import { PageFrame } from "@/components/SiteShell";
import { publications } from "@/data/publications";
import { researchAreas } from "@/data/research";
import { featuredNews } from "@/data/news";

export const metadata = { alternates: { canonical: "/" } };

const selected = ["oh-time-window-uav", "jang-triv-net", "jang-xgate-net", "oh-camera-shaken"]
  .flatMap(id => publications.filter(p => p.id === id));

function PlanningFigure() {
  const paper = publications.find(p => p.id === "oh-time-window-uav");
  return <figure className="planning">
    <svg viewBox="0 0 540 272" role="img" aria-label="At fixed speed the shortest route arrives early, the middle route arrives within the required time window, and the longest arrives late." fontFamily="Arial, sans-serif" fontSize="16" fill="#142b49">
      <g fill="#e2e7ed" stroke="#a6b2c0"><path d="M130 79l26 -29 42 12 -3 38 -54 4Z"/><path d="M328 113l45 -10 30 43 -20 28 -61 -12Z"/><path d="M208 148l38 -22 45 17 -15 36 -58 -3Z"/></g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M46 119L492 86" stroke="#607389" strokeWidth="2.4" strokeDasharray="9 6"/>
        <path d="M46 119L125 124 225 111 306 63 398 55 492 86" stroke="#164f91" strokeWidth="4"/>
        <path d="M46 119L118 34 229 28 318 42 420 19 492 86" stroke="#946337" strokeWidth="2.6" strokeDasharray="2 6"/>
      </g>
      <circle cx="46" cy="119" r="6"/><circle cx="492" cy="86" r="6"/>
      <text x="25" y="146">Start</text><text x="475" y="113">Goal</text>
      <g textAnchor="middle"><rect x="193" y="197" width="154" height="33" fill="#dbeafa"/>
        <path d="M38 229H502M193 196V236M347 196V236" stroke="#607389" fill="none"/>
        <text x="270" y="218" fill="#164f91">Arrival window</text>
        <circle cx="91" cy="229" r="5" fill="#607389"/><circle cx="260" cy="229" r="6" fill="#164f91"/><circle cx="456" cy="229" r="5" fill="#946337"/>
        <text x="91" y="256" fill="#607389">Early</text><text x="260" y="256" fill="#164f91" fontWeight="bold">On time</text><text x="456" y="256" fill="#946337">Late</text>
      </g>
    </svg>
    <figcaption><strong>TWA-RRT* · UAV path planning</strong>
      <p>At a fixed flight speed, the shortest route can arrive too early. TWA-RRT* searches for a collision-free route within the required arrival window.</p>
      <small>Concept sketch based on T. Oh, JAIS (2026), Fig. 1. Original © AIAA.</small>
      <div className="paperlinks"><a href={paper?.url}>Paper</a><a href={paper?.codeUrl}>Code</a></div>
    </figcaption>
  </figure>;
}

export default function Home() {
  return <PageFrame>
    <div className="section-shell academic">
      <section className="intro-grid">
        <div>
          <h1>Vision &amp; Autonomous Intelligence Lab</h1>
          <p className="affiliation">Department of Electronic Engineering<br/>Dong Seoul University, Korea</p>
          <p className="pi-line"><Link href="/people">Taegeun Oh, Ph.D.</Link> · Principal Investigator</p>
          <p>We study how autonomous systems interpret visual scenes, plan paths, and manage UAV missions. We also develop efficient vision models for intelligent vehicles and medical image analysis.</p>
          <ProfileLinks compact />
        </div>
        <PlanningFigure />
      </section>
      <div className="work-grid">
        <section><h2>Selected Publications</h2>
          {selected.map(p => <article key={p.id}>
            <small>{p.venue} · {p.year}</small>
            <h3><a href={p.url}>{p.title}</a></h3><p>{p.authors}</p>
            <div className="paperlinks">{p.url && <a href={p.url}>Paper</a>}{p.codeUrl && <a href={p.codeUrl}>Code</a>}{p.dbUrl && <a href={p.dbUrl}>Data</a>}</div>
          </article>)}
          <Link href="/publications">All publications →</Link>
        </section>
        <aside><h2>News</h2>
          {featuredNews.slice(0,3).map(n => <article key={n.slug}><time dateTime={n.date}>{n.displayDate}</time><h3><Link href={n.url}>{n.title}</Link></h3></article>)}
          <Link href="/news">All news →</Link>
          <h2 className="areas-heading">Research Areas</h2>
          {researchAreas.map(a => <Link className="topic-row" key={a.id} href={"/research#" + a.id}>{a.title}</Link>)}
        </aside>
      </div>
    </div>
    <RecruitmentCallout />
  </PageFrame>;
}
