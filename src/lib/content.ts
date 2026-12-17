import 'server-only';
import { configured, serverClient } from './supabase';
import { seedContent } from './seed';
import { siteSchema } from './schema';
export async function getContent(draft=false){
 if(!configured())return {content:seedContent,version:0,demo:true};
 const db=await serverClient();const {data,error}=await db.from('site_documents').select('content,version').eq('id',draft?'draft':'published').maybeSingle();
 if(error)throw new Error('Unable to load portfolio content. Check the Supabase migration and policies.');
 if(!data)return {content:seedContent,version:0,demo:true};
 return {content:siteSchema.parse(data.content),version:data.version as number,demo:false};
}
