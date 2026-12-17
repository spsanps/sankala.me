import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Metadata from '../../components/site/Metadata';
import { SiteLink } from '../../components/site/Elements';
import { honors, publications } from '../../data/profile';
import { githubUrl, kaggleUrl, linkedinUrl, orcidUrl, scholarUrl } from '../../data/links';
import '../../styles/resume.css';
import '../../styles/research.css';

// The research portfolio, for interviewers: who, the profiles, then results, papers and talks.
// No art (a scanning page: its craft is typography, like the CV). Every fact comes from
// data/profile.js, which the CV page reads too.
const FULL_NAME = 'Sanjayan Pradeep Kumar Sreekala';
const ME = 'S. P. Kumar Sreekala';
const PATH = '/research';

const profiles = [
  [scholarUrl, 'Google Scholar'],
  [orcidUrl, 'ORCID'],
  [githubUrl, 'GitHub'],
  ['/resume', 'CV'],
  [linkedinUrl, 'LinkedIn'],
  [kaggleUrl, 'Kaggle'],
];
const competitions = honors.filter(h => h.kind === 'competition');
const talks = honors.filter(h => h.talk).map(h => ({ id: `talk-${h.id}`, date: h.talk.date || h.date, ...h.talk }));
// The shared paper links are worded for the Work page; here every row uses the same short labels.
const SHORT = { 'Research paper': 'Paper', 'See the project': 'Project', 'Read the write-up': 'Write-up', 'Award certificate': 'Certificate' };
const arrow = href => (href.startsWith('/') && !/\.[a-z0-9]+$/i.test(href) ? '→' : '↗');

function Links({ links }) {
  if (!links?.length) return null;
  return <p className="research-links">{links.map(([href, label]) => <SiteLink key={href + label} href={href}>{SHORT[label] || label} <span aria-hidden="true">{arrow(href)}</span></SiteLink>)}</p>;
}
// Bold my own name in an author list.
function Authors({ text }) {
  const at = text.indexOf(ME);
  return <p className="research-authors">{at < 0 ? text : <>{text.slice(0, at)}<strong>{ME}</strong>{text.slice(at + ME.length)}</>}</p>;
}

export default function Research() {
  // Links such as /research#realpde-track2 (from the Timeline) land on their entry after a client-side navigation.
  const { hash } = useLocation();
  useEffect(() => { if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView(); }, [hash]);
  return <main id="main" className="shell resume-page research-page">
    <Metadata title={`Research — ${FULL_NAME} (San Kala)`} path={PATH}
      description="Competition results, papers and talks by Sanjayan Pradeep Kumar Sreekala, applied researcher at eBay: 3rd at NeurIPS 2026 RealPDE (test-time adaptation), 2nd at the IROS 2026 Robotic Origami Challenge, 1st at the NeurIPS 2025 Embodied Agent Interface Challenge."
      schema={{ '@context': 'https://schema.org', '@type': 'ProfilePage', url: 'https://www.sankala.me' + PATH, mainEntity: { '@type': 'Person', name: FULL_NAME, alternateName: 'San Kala', url: 'https://www.sankala.me/', jobTitle: 'Applied Researcher', worksFor: { '@type': 'Organization', name: 'eBay' }, sameAs: [scholarUrl, orcidUrl, githubUrl, linkedinUrl, kaggleUrl] } }} />

    <header className="page-heading research-heading">
      <p className="eyebrow">Research</p>
      <h1>{FULL_NAME}</h1>
      <p className="research-aka">Known as San Kala on this site.</p>
      <p className="research-focus">LLM system design · Applied LLM engineering · Fine-tuning and inference · Multimodal models · LLM agents</p>
      <p className="research-role">Applied Researcher at eBay, Knowledge Extraction for Search. Below: competition results, papers and talks, newest first.</p>
      <nav className="research-profiles" aria-label="Profiles">{profiles.map(([href, label]) => <SiteLink key={label} href={href} className={label === 'CV' ? 'primary' : undefined}>{label} <span aria-hidden="true">{arrow(href)}</span></SiteLink>)}</nav>
    </header>

    <section className="profile-section" aria-labelledby="research-results">
      <div className="section-heading"><h2 id="research-results">Competition results</h2></div>
      {competitions.map(c => <article className="profile-row research-row" key={c.id} id={c.id} data-result>
        <div><p className="research-result">{c.result}</p><span className="eyebrow">{c.date}</span></div>
        <div><h3>{c.event}</h3><p>{c.method}</p>{c.with && <p className="research-with">{c.with}</p>}<Links links={c.links} /></div>
      </article>)}
    </section>

    <section className="profile-section" aria-labelledby="research-papers">
      <div className="section-heading"><h2 id="research-papers">Publications</h2><a href={scholarUrl}>Google Scholar ↗</a></div>
      {publications.map(p => <article className="profile-row research-row" key={p.id} id={p.id} data-paper>
        <div><p className="research-result">{p.year}</p></div>
        <div><h3>{p.title}</h3><Authors text={p.authors} /><p className="venue">{p.venue}</p>{p.note && <p className="research-with">{p.note}</p>}
          <Links links={[...p.links, ...(p.writeup && !p.links.some(([href]) => href === p.writeup) ? [[p.writeup, 'Write-up']] : [])]} /></div>
      </article>)}
    </section>

    <section className="profile-section" aria-labelledby="research-talks">
      <div className="section-heading"><h2 id="research-talks">Talks</h2></div>
      {talks.map(t => <article className="profile-row research-row" key={t.id} id={t.id}>
        <div><span className="eyebrow">{t.date}</span></div>
        <div><h3>{t.title}</h3><p className="venue">{t.venue}</p><Links links={t.links} /></div>
      </article>)}
    </section>

    <aside className="index-footer"><p>The full <SiteLink href="/resume">CV</SiteLink> has work experience and education. Essays and projects, including the write-ups above, are on <SiteLink href="/work">Writing & Projects</SiteLink>; its <SiteLink href="/work?type=research">Research filter</SiteLink> shows the papers with their covers.</p></aside>
  </main>;
}
