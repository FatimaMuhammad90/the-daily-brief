import Link from "next/link";

export default function NotFound() {
  return <section className="not-found"><span className="not-found-number">404</span><div className="eyebrow dark-eyebrow">OFF THE RECORD <span className="eyebrow-line" /></div><h1>This page has<br />gone quiet<span className="accent-dot">.</span></h1><p>The story you’re looking for may have moved on. Let’s get you back to the briefing.</p><Link className="button button-dark" href="/">Return to the front page <span aria-hidden="true">↗</span></Link></section>;
}
