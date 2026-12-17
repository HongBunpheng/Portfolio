export function isSameOrigin(request:Request){
 const origin=request.headers.get('origin');if(!origin)return false;
 // Compare to the incoming host, not Next.js's normalized internal URL.
 const host=request.headers.get('x-forwarded-host')||request.headers.get('host')||new URL(request.url).host;
 try{const url=new URL(origin);return (url.protocol==='https:'||url.protocol==='http:')&&url.host===host;}catch{return false;}
}
