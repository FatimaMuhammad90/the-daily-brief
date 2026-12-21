import Link from "next/link";

export default function Header() {
  return <header className="site-header"><Link className="brand" href="/"><span className="brand-mark">DB</span><span>The Daily Brief<small>Independent perspective. Every day.</small></span></Link><nav aria-label="Main navigation"><Link href="/news">Latest news</Link><Link href="/about">About</Link></nav></header>;
}
