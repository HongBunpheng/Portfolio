import { createClient } from '@supabase/supabase-js';
import { seedContent } from '../src/lib/seed';
import { siteSchema } from '../src/lib/schema';
import { loadEnvConfig } from '@next/env';
loadEnvConfig(process.cwd());
const url=process.env.NEXT_PUBLIC_SUPABASE_URL;const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
if(!url||!key)throw new Error('Set Supabase URL and service role key in .env.local before seeding.');
const db=createClient(url,key,{auth:{persistSession:false}});
const content=siteSchema.parse(seedContent);
// Insert only when missing. Never overwrite an existing portfolio.
const {error}=await db.from('site_documents').upsert([{id:'draft',content,version:1},{id:'published',content,version:1}],{onConflict:'id',ignoreDuplicates:true});
if(error)throw new Error(error.message);
console.log('Seed complete. Existing content was preserved.');
