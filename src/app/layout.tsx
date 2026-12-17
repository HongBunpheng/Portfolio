import type { Metadata } from 'next';
import './globals.css';
import './portfolio.css';
import { getContent } from '@/lib/content';
export async function generateMetadata():Promise<Metadata>{const {content}=await getContent();return {metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000'),title:{default:content.settings.seoTitle,template:`%s — ${content.settings.name}`},description:content.settings.seoDescription,openGraph:{title:content.settings.seoTitle,description:content.settings.seoDescription,type:'website'},robots:{index:true,follow:true}};}
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body><a className="skip-link" href="#main">Skip to content</a><div id="main">{children}</div></body></html>;}
