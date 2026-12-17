import { getContent } from '@/lib/content';
import { ProjectGrid,SiteFrame } from '@/components/portfolio';
export const metadata={title:'Selected work'};
export default async function Work(){const {content}=await getContent();return <SiteFrame content={content}><main className="listing-page" id="top"><span className="eyebrow">THE PROJECT ARCHIVE</span><h1>Different work.<br/>Connected thinking.</h1><p>Professional engagements, academic products and hands-on experiments. An evolving collection from business analysis to building software.</p><ProjectGrid projects={content.projects}/></main></SiteFrame>;}
