import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createClient } from '@supabase/supabase-js';
import { seedContent } from '../src/lib/seed';
// Run only against an explicitly disposable, already migrated and seeded project.
const enabled=process.env.TEST_SUPABASE_DISPOSABLE==='true'&&Boolean(process.env.TEST_SUPABASE_URL&&process.env.TEST_SUPABASE_KEY&&process.env.TEST_OWNER_EMAIL&&process.env.TEST_OWNER_PASSWORD);
test('live owner auth, draft persistence, publishing and rollback', {skip:!enabled},async()=>{
 const url=process.env.TEST_SUPABASE_URL!;const key=process.env.TEST_SUPABASE_KEY!;
 const anonymous=createClient(url,key,{auth:{persistSession:false}});
 const db=createClient(url,key,{auth:{persistSession:false}});
 const denied=await anonymous.rpc('publish_draft',{expected_version:1});assert.ok(denied.error,'anonymous publishing must be rejected');
 const draftRead=await anonymous.from('site_documents').select('*').eq('id','draft');assert.equal(draftRead.data?.length,0);
 const privateRead=await anonymous.from('contact_messages').select('*');assert.ok(privateRead.error||privateRead.data?.length===0);
 const {error:authError}=await db.auth.signInWithPassword({email:process.env.TEST_OWNER_EMAIL!,password:process.env.TEST_OWNER_PASSWORD!});assert.equal(authError,null);
 const {data:before,error:readError}=await db.from('site_documents').select('*').in('id',['draft','published']);assert.equal(readError,null);assert.equal(before?.length,2);
 const originalDraft=before!.find(d=>d.id==='draft')!;const originalPublished=before!.find(d=>d.id==='published')!;
 const modified=structuredClone(originalDraft.content||seedContent);modified.sections[0].title='Integration test — draft only';
 const save=await db.rpc('save_draft',{document:modified,expected_version:originalDraft.version});assert.equal(save.error,null);
 const stale=await db.rpc('save_draft',{document:modified,expected_version:originalDraft.version});assert.ok(stale.error,'stale edits must not overwrite');
 let publicRead=await anonymous.from('site_documents').select('*').eq('id','published').single();assert.deepEqual(publicRead.data?.content,originalPublished.content,'draft must not leak');
 const persisted=await db.from('site_documents').select('content').eq('id','draft').single();assert.equal(persisted.data?.content.sections[0].title,modified.sections[0].title);
 const publish=await db.rpc('publish_draft',{expected_version:save.data});assert.equal(publish.error,null);
 publicRead=await anonymous.from('site_documents').select('*').eq('id','published').single();assert.equal(publicRead.data?.content.sections[0].title,modified.sections[0].title);
 // Restore the public snapshot, then restore the original draft; versions remain monotonic.
 const restorePublic=await db.rpc('save_draft',{document:originalPublished.content,expected_version:save.data});assert.equal(restorePublic.error,null);
 assert.equal((await db.rpc('publish_draft',{expected_version:restorePublic.data})).error,null);
 assert.equal((await db.rpc('save_draft',{document:originalDraft.content,expected_version:restorePublic.data})).error,null);
 await db.auth.signOut();assert.ok((await db.rpc('save_draft',{document:modified,expected_version:1})).error);
});
