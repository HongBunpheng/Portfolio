import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getContent } from '@/lib/content';
import { SiteFrame } from '@/components/portfolio';
import { ContentBlocks } from '@/components/blocks';
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const {content}=await getContent();const a=content.articles.find(a=>a.slug===slug&&a.published);return {title:a?.title||'Article not found',description:a?.summary};}
export default async function Article({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const {content}=await getContent();const a=content.articles.find(a=>a.slug===slug&&a.published);if(!a)notFound();return <SiteFrame content={content}><main className="article-page" id="top"><Link className="text-link" href="/insights">← All notes</Link><header><span className="eyebrow">{a.category} / {a.date}</span><h1>{a.title}</h1><p>{a.summary}</p></header><ContentBlocks blocks={a.blocks}/><div className="related-articles"><span className="eyebrow">MORE TO THINK ABOUT</span>{content.articles.filter(other=>other.id!==a.id&&other.published).map(other=><Link key={other.id} href={`/insights/${other.slug}`}>{other.title} ↗</Link>)}</div></main></SiteFrame>;}
