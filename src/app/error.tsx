'use client';
export default function ErrorPage({reset}:{reset:()=>void}){return <main className="error-page"><span className="eyebrow">SOMETHING NEEDS ATTENTION</span><h1>Let’s try that again.</h1><p>The portfolio could not load. If you are the owner, check your database connection and migration.</p><button className="button" onClick={reset}>Try again ↗</button></main>;}
