const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const ROOT=process.env.ROOT||path.resolve(__dirname,'../..');
const MIME={html:'text/html',js:'text/javascript',css:'text/css',png:'image/png',woff2:'font/woff2',webmanifest:'application/manifest+json',json:'application/json',mp3:'audio/mpeg'};
async function open(b,vp,state){const ctx=await b.newContext({viewport:vp,hasTouch:!!process.env.TOUCH,isMobile:!!process.env.TOUCH,deviceScaleFactor:+(process.env.DSF||1),locale:'ar',geolocation:{latitude:+(process.env.GLAT||24.71),longitude:+(process.env.GLNG||46.67)},timezoneId:process.env.TZID||'Asia/Riyadh',permissions:['geolocation']});
 await ctx.route('http://zw.local/**',r=>{let p=new URL(r.request().url()).pathname;if(p==='/')p='/index.html';const f=path.join(ROOT,p);if(fs.existsSync(f))r.fulfill({body:fs.readFileSync(f),contentType:MIME[f.split('.').pop()]||'application/octet-stream'});else r.fulfill({status:404,body:''})});
 
 if(state)await ctx.addInitScript(s=>{if(!localStorage.getItem('zw-test')){for(const k in s)localStorage.setItem(k,s[k]);localStorage.setItem('zw-test','1')}if(!s['zw:hi'])localStorage.setItem('zw:hi',(d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'))(new Date()))},state);
 const p=await ctx.newPage();if(process.env.FAKE)await p.clock.install({time:new Date(process.env.FAKE)});const errs=[];p.on('pageerror',e=>errs.push('ERR '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CON '+m.text())});
 await p.goto('http://zw.local/');await p.waitForTimeout(2500);return {ctx,p,errs}}
module.exports={open,chromium};
