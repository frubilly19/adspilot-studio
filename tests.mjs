import assert from 'node:assert/strict';
import {handle} from './server.mjs';
async function request(path,headers={}){let status,body;await handle({url:path,method:'GET',headers},{writeHead(n){status=n},end(x){body=x}});return{status,body}}
assert.equal((await request('/')).status,200);
assert.equal((await request('/api/report-access')).status,401);
assert.equal((await request('/api/report-access',{'oai-authenticated-user-id':'forged','oai-authenticated-user-email':'fake@example.com'})).status,401);
assert.equal((await request('/auth/login')).status,503);
assert.equal((await request('/server.mjs')).status,404);
assert.equal((await request('/.replit')).status,404);
for(const f of ['app.js','style.css','catalogue.js','schema.js'])assert.equal((await request('/'+f)).status,200);
console.log('Passed: page and assets, fail-closed report access, rejection of forged identity, private file protection.');
