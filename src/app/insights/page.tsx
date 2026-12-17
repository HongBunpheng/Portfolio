import Link from 'next/link';
import { getContent } from '@/lib/content';
import { SiteFrame } from '@/components/portfolio';
export const metadata={title:'Insights & ideas'};
export default async function Insights(){const {content}=await getContent();return <SiteFrame content={content}><main className="listing-page" id="top"><span className="eyebrow">THINKING OUT LOUD</span><h1>Notes from<br/>the process.</h1>{!content.articles.some(a=>a.published)&&<p>Thoughts take time. No articles have been published yet. In the meantime, explore the <Link className="text-link" href="/work">project archive</Link>.</p>}<div className="article-grid">{content.articles.filter(a=>a.published).map(a=><Link className="article-card" href={`/insights/${a.slug}`} key={a.id}><span className="eyebrow">{a.category}</span><h2>{a.title}</h2><p>{a.summary}</p></Link>)}</div></main></SiteFrame>;}
