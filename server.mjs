import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const publicDir=new URL('./public/',import.meta.url);
const files=new Set(['index.html','app.js','style.css','schema.js','catalogue.js']);
export async function handle(request,response){
 const url=new URL(request.url,'http://localhost');
 const reply=(status,type,body)=>{response.writeHead(status,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});response.end(body)};
 if(!['GET','HEAD'].includes(request.method))return reply(405,'text/plain','Method not allowed');
 // Fail closed until a real authentication provider is connected. Never trust former hosted identity headers.
 if(url.pathname==='/api/report-access')return reply(401,'application/json',JSON.stringify({authenticated:false,setupRequired:true}));
 if(url.pathname==='/auth/login')return reply(503,'text/html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AdPilot Studio — Authentication setup</title><link rel="stylesheet" href="/style.css"><main class="workspace"><div class="frame"><span class="pill">REPLIT MIGRATION SETUP</span><h1>Connect sign-in to finish setup.</h1><p class="subtitle">This export preserves the report gate. Its former ChatGPT-hosted login cannot run on Replit.</p><p class="subtitle">Ask Replit Agent to follow REPLIT_AGENT_PROMPT.md and implement real sign-in and sign-up before publishing. Your pending audit remains in this browser session.</p><a class="primary" href="/">Return to AdPilot Studio</a></div></main></html>`);
 const name=url.pathname==='/'?'index.html':url.pathname.slice(1);
 if(!files.has(name))return reply(404,'text/plain','Not found');
 try{return reply(200,name.endsWith('.js')?'application/javascript':name.endsWith('.css')?'text/css':'text/html',await readFile(new URL(name,publicDir),'utf8'))}catch{return reply(500,'text/plain','Unable to load application')}
}
if(process.argv[1]===fileURLToPath(import.meta.url))http.createServer(handle).listen(Number(process.env.PORT)||3000,'0.0.0.0',()=>console.log('AdPilot Studio is running.'));
