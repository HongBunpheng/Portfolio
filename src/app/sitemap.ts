import type { MetadataRoute } from 'next';
import { getContent } from '@/lib/content';
export default async function sitemap():Promise<MetadataRoute.Sitemap>{const base=process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000';const {content}=await getContent();return ['', '/work','/insights',...content.projects.map(p=>`/work/${p.slug}`),...content.articles.filter(a=>a.published).map(a=>`/insights/${a.slug}`)].map(path=>({url:base+path}));}
