import { NextResponse } from 'next/server';
import { isSameOrigin } from '@/lib/request-security';
import { contactSchema } from '@/lib/schema';
import { serviceClient, configured } from '@/lib/supabase';
import { createHash } from 'node:crypto';
export async function POST(request:Request){
 if(!isSameOrigin(request))return NextResponse.json({error:'Invalid request origin.'},{status:403});
 if(Number(request.headers.get('content-length')||0)>10000)return NextResponse.json({error:'Message too large.'},{status:413});
 try{const raw=await request.text();if(raw.length>10000)return NextResponse.json({error:'Message too large.'},{status:413});const input=contactSchema.safeParse(JSON.parse(raw));if(!input.success)return NextResponse.json({error:'Please enter your name, a valid email, and a message of at least 20 characters.'},{status:400});if(input.data.website)return NextResponse.json({ok:true});if(!configured())return NextResponse.json({error:'The owner has not connected message storage yet. Please try again after setup.'},{status:503});
 const db=serviceClient();const fingerprint=createHash('sha256').update(input.data.email.toLowerCase()).digest('hex');const {error}=await db.rpc('submit_contact',{sender_name:input.data.name,sender_email:input.data.email,sender_message:input.data.message,sender_fingerprint:fingerprint});if(error)return NextResponse.json({error:error.message.includes('rate')?'Please wait a few minutes before sending another message.':'Unable to send your message. Please try again.'},{status:429});return NextResponse.json({ok:true});
 }catch{return NextResponse.json({error:'Message delivery is unavailable. Please try again later.'},{status:503});}
}
