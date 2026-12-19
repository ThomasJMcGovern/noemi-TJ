import Link from 'next/link';
import { chapters, publicDiscoveries } from '@/src/journey';
export default function StoryPage() {
  return <main className="written-story"><Link href="/wrapped/" className="story-return">Back to our year</Link><header><p className="eyebrow">NOEMI + TJ · 2026</p><h1>Our whole story.</h1><p>From a song outside the diner to a life we’re building together.</p></header>{chapters.map(chapter=><article key={chapter.id} id={chapter.id}><p className="eyebrow">{chapter.dateLabel}</p><h2>{chapter.title}</h2>{chapter.main.map((p,i)=><p key={i}>{p}</p>)}{publicDiscoveries(chapter).map(d=><details key={d.id}><summary>{d.title}</summary>{d.body.map((p,i)=><p key={i}>{p}</p>)}</details>)}</article>)}<Link href="/wrapped/" className="story-return">Return to the memories</Link></main>;
}
