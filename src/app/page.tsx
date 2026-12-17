import { getContent } from '@/lib/content';
import { configured, owner } from '@/lib/supabase';
import { Portfolio,SiteFrame } from '@/components/portfolio';
import Link from 'next/link';
export const dynamic='force-dynamic';
export default async function Home(){const {content,demo}=await getContent();const user=await owner();return <SiteFrame content={content}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"WebSite",name:content.settings.wordmark,description:content.settings.description,url:process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000'}).replace(/</g,'\\u003c')}}/><Portfolio content={content} demo={demo} contactEnabled={configured()&&Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY)}/>{user&&<Link className="owner-edit" href="/admin?view=inline">✎ Edit website</Link>}</SiteFrame>;}
