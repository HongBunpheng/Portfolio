import 'server-only';
import { createServerClient } from '@supabase/ssr';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
export const configured=()=>Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
export async function serverClient(){
 if(!configured())throw new Error('Supabase is not configured. Follow README.md to connect your project.');
 const jar=await cookies();return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,{cookies:{getAll:()=>jar.getAll(),setAll(values){try{values.forEach(({name,value,options})=>jar.set(name,value,options));}catch{/* Server components cannot write cookies; proxy handles refresh. */}}}});
}
export function serviceClient(){if(!configured() || !process.env.SUPABASE_SERVICE_ROLE_KEY)throw new Error('Contact storage is not configured.');return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false,autoRefreshToken:false}});}
export async function owner(){if(!configured())return null;const db=await serverClient();const {data:{user}}=await db.auth.getUser();if(!user)return null;const {data}=await db.from('profiles').select('id').eq('id',user.id).eq('is_owner',true).maybeSingle();return data?user:null;}
export async function requireOwner(){const user=await owner();if(!user)throw new Error('Owner authentication required.');return user;}
