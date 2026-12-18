import Image from './media-image';
import type { Project } from '@/lib/schema';
import { CarFront, Play, GraduationCap, Network, Terminal } from 'lucide-react';
export function ProjectArtwork({project,priority=false}:{project:Project,priority?:boolean}){
 const p=project;
 const isMobile=p.visual==='phone'||['smis-academic-management','product-crud-mobile'].includes(p.slug);
 if(p.cover)return <div className={`real-project-art ${p.slug==='triptrek'?'art-triptrek':isMobile?'art-mobile':'art-screenshot'}`} style={{background:p.color}}><div className="project-browser"><div className="browser-chrome"><i/><i/><i/><span>{p.title}</span></div><div className="browser-content"><Image src={p.cover} alt={p.alt} width={isMobile?1080:1600} height={isMobile?2400:1000} priority={priority} sizes="(max-width: 760px) 90vw, 70vw" style={{objectPosition:`center ${p.position}%`}}/></div></div></div>;
 const isToyota=p.slug==='toyota-cambodia',isMedia=p.slug==='hang-meas-play',isSchool=p.slug==='smis-academic-management',isErp=p.slug==='erp-solution-consulting';
 const Icon=isToyota?CarFront:isMedia?Play:isSchool?GraduationCap:isErp?Network:Terminal;
 return <div className={`editorial-project-art ${isToyota?'toyota-art':isMedia?'media-art':isSchool?'school-art':'systems-art'}`}><div className="art-crosshair"/><div className="art-identity"><Icon size={32} strokeWidth={1.2}/><span>{isToyota?'TOYOTA':isMedia?'HANG MEAS':isSchool?'SMIS':'BUSINESS × TECHNOLOGY'}</span><small>{isToyota?'CAMBODIA':isMedia?'PLAY':isSchool?'EFI · ITC':'SOLUTION CONSULTING'}</small></div><div className="art-orbits" aria-hidden="true"><i/><i/><i/></div><div className="scope-card"><span>{isToyota?'A MORE CONNECTED SERVICE EXPERIENCE':isMedia?'PEOPLE. PRIORITIES. PLAY.':isSchool?'LEARNING, CONNECTED.':'FROM NEEDS TO A SHARED SCOPE.'}</span><div>{isToyota?<><b>Service booking</b><b>Mobile application</b><b>CMS platform</b></>:isMedia?<><b>Plan</b><b>Coordinate</b><b>Communicate</b></>:isSchool?<><b>Flutter frontend</b><b>Laravel APIs</b><b>Academic management</b></>:<><b>Understand</b><b>Define</b><b>Propose</b></>}</div></div></div>;
}
