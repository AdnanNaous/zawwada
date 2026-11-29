let LAT=21.603,LNG=39.170,TZ=3;
const CITIES={jed:['جدة',21.603,39.170,3],mak:['مكة المكرمة',21.4225,39.8262,3],med:['المدينة المنورة',24.4672,39.6111,3],ruh:['الرياض',24.7136,46.6753,3],dmm:['الدمام',26.4207,50.0888,3],khb:['الخبر',26.2172,50.1971,3],hasa:['الأحساء',25.383,49.586,3],taif:['الطائف',21.2703,40.4158,3],abha:['أبها',18.2164,42.5053,3],tbk:['تبوك',28.3835,36.5662,3],bur:['بريدة',26.326,43.975,3],hail:['حائل',27.5114,41.7208,3],jaz:['جازان',16.8892,42.5511,3],naj:['نجران',17.5656,44.2289,3],yan:['ينبع',24.0895,38.0618,3],dxb:['دبي',25.2048,55.2708,4],kwi:['الكويت',29.3759,47.9774,3],doh:['الدوحة',25.2854,51.531,3],bah:['المنامة',26.2285,50.586,3],mct:['مسقط',23.588,58.3829,4],amm:['عمّان',31.9454,35.9284,3],dam:['دمشق',33.5138,36.2765,3],alp:['حلب',36.2021,37.1343,3]};
function setCity(k){const c=CITIES[k]||CITIES[guessCity()];LAT=c[1];LNG=c[2];TZ=c[3]}
function setLoc(l){LAT=+l.lat;LNG=+l.lng;TZ=+l.tz}
const TZC={'Asia/Riyadh':'ruh','Asia/Dubai':'dxb','Asia/Kuwait':'kwi','Asia/Qatar':'doh','Asia/Bahrain':'bah','Asia/Muscat':'mct','Asia/Amman':'amm','Asia/Damascus':'dam'};
function guessCity(){let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}if(TZC[z])return TZC[z];const off=-new Date().getTimezoneOffset()/60;return off===4?'dxb':'mak'}
function nearCity(lat,lng){let b=null,bd=1e9;for(const k in CITIES){const c=CITIES[k],d=(c[1]-lat)**2+((c[2]-lng)*Math.cos(lat*Math.PI/180))**2;if(d<bd){bd=d;b=k}}return{k:b,far:Math.sqrt(bd)*111>60}}
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI,fix=(a,b)=>{a=a-b*Math.floor(a/b);return a<0?a+b:a};
function jul(y,m,d){if(m<=2){y--;m+=12}const A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5}
function sun(jd){const D=jd-2451545,g=fix(357.529+.98560028*D,360),q=fix(280.459+.98564736*D,360),L=fix(q+1.915*Math.sin(rad(g))+.02*Math.sin(rad(2*g)),360),e=23.439-.00000036*D,RA=fix(deg(Math.atan2(Math.cos(rad(e))*Math.sin(rad(L)),Math.cos(rad(L))))/15,24);return{dec:deg(Math.asin(Math.sin(rad(e))*Math.sin(rad(L)))),eqt:fix(q/15-RA+12,24)-12}}
function hMonth(d){try{return +new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric'}).formatToParts(d).find(p=>p.type==='month').value}catch(e){return 0}}
function prayers(d){
  const jd=jul(d.getFullYear(),d.getMonth()+1,d.getDate())-LNG/(15*24);
  const mid=t=>fix(12-sun(jd+t/24).eqt,24);
  const ang=(a,t,ccw)=>{const s=sun(jd+t/24),T=deg(Math.acos((-Math.sin(rad(a))-Math.sin(rad(s.dec))*Math.sin(rad(LAT)))/(Math.cos(rad(s.dec))*Math.cos(rad(LAT)))))/15;return mid(t)+(ccw?-T:T)};
  const asr=t=>{const dc=sun(jd+t/24).dec;return ang(-deg(Math.atan(1/(1+Math.tan(rad(Math.abs(LAT-dc)))))),t)};
  let t={f:5,r:6,z:12,a:13,m:18};
  for(let i=0;i<3;i++)t={f:ang(18.5,t.f,1),r:ang(.833,t.r,1),z:mid(t.z),a:asr(t.a),m:ang(.833,t.m)};
  const c=h=>Math.round((h+TZ-LNG/15)*60);
  const o={fajr:c(t.f),sunrise:c(t.r),dhuhr:c(t.z),asr:c(t.a),maghrib:c(t.m)};
  o.ram=hMonth(d)===9;o.isha=o.maghrib+(o.ram?120:90);return o}

