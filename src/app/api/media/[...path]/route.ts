import { NextResponse } from 'next/server';
import { getContent } from '@/lib/content';
import { owner, serverClient } from '@/lib/supabase';
export async function GET(_:Request,{params}:{params:Promise<{path:string[]}>}){const {path}=await params;const key=path.join('/');if(!/^[a-zA-Z0-9\-\/\.]+$/.test(key))return new NextResponse(null,{status:400});const user=await owner();if(!user){const {content}=await getContent();if(!JSON.stringify(content).includes(`/api/media/${key}`))return new NextResponse(null,{status:404});}const db=await serverClient();const {data,error}=await db.storage.from('portfolio-media').createSignedUrl(key,60);if(error||!data)return new NextResponse(null,{status:404});return NextResponse.redirect(data.signedUrl);}
