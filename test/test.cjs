// node test/test.cjs [path to playwright-core]   Opens index.html from disk, with the network off, in Edge/Chrome.
const {chromium}=require(process.argv[2]||'playwright-core'),fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');
const D3D=process.argv[4]==='d3d';
const root=path.join(__dirname,'..'),out=path.join(__dirname,D3D?'out-d3d':'out'),ids=require('../data/tokens.json');fs.mkdirSync(out,{recursive:true});
const url=pathToFileURL(path.join(root,'index.html')).href;let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
const b64=async(p,k,n,t,sh='1',ed='2021')=>Buffer.from(await p.evaluate(async([k,n,t,sh,ed])=>{document.getElementById('shape').value=sh;document.getElementById('ed').value=ed;const b=await make(k,n,t);return new Promise(r=>{const f=new FileReader;f.onload=()=>r(f.result.split(',')[1]);f.readAsDataURL(b)})},[k,n,t,sh,ed]),'base64');
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true,args:D3D?['--use-angle=d3d11-warp']:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const ctx=await b.newContext({viewport:{width:1280,height:860},offline:true}),net=[];
const open=async(h,vp)=>{const p=await ctx.newPage();if(vp)await p.setViewportSize(vp);p.on('pageerror',e=>ok(false,'page error '+e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))net.push(r.url())});await p.goto(url+h);await p.waitForTimeout(600);return p};
const jobs={
 async browse(){const p=await open('#1');for(let i=0;i<40;i++){await p.click('#next');await p.waitForTimeout(60)}await p.waitForTimeout(900);const c=await p.evaluate(async()=>{const t=(await ask(live,{ask:'time'})).t;return[cur,t,document.getElementById('msg').textContent]});ok(c[0]===41&&c[1]>300&&!c[2],'40 quick clicks on Next still play '+c)},
 async looks(){const p=await open('#481');await p.screenshot({path:out+'/desktop.png'});const m=await open('#333',{width:390,height:844});await m.screenshot({path:out+'/phone.png',fullPage:true});
  ok(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'phone page does not scroll sideways');
  for(const[v,e]of[['12','12'],['#512','512'],['0x'+ids[12],'13'],['513',''],['abc','']]){await p.fill('#num',v);await p.click('#go button');const s=await p.evaluate(()=>[String(cur),document.getElementById('msg').textContent]);ok(e?s[0]===e:/No such/.test(s[1]),`typing ${v.slice(0,12)} -> ${e||'message'}`)}
  await p.click('#pause');await p.waitForTimeout(150);const t=()=>p.evaluate(async()=>(await ask(live,{ask:'time'})).t);const a=await t();await p.waitForTimeout(300);ok(a===await t(),'pause holds still');await p.click('#pause');await p.waitForTimeout(900);const c=await t();ok(c>a&&c<a+1500,'play goes on from the same moment '+[a,c].map(Math.round))},
 async same(){const p=await open('#1'),q=await ctx.newPage();await q.setViewportSize({width:800,height:800});
  await q.addInitScript(()=>{window.__r=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>{window.__f=f;return 1}});
  for(const ed of['2021','2023'])for(const n of[82,333,481,13,296]){await q.goto('about:blank');await q.goto(pathToFileURL(path.join(root,`original/gen_${ed}.html`)).href+'#'+ids[n-1].replace(/^0+/,''));
   const ref=await q.evaluate(()=>{__f(1234);const c=document.createElement('canvas');c.width=c.height=800;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,800,800);g.drawImage(canvas,0,0);return c.toDataURL()});
   const mine='data:image/png;base64,'+(await b64(p,'png',n,1234,'1',ed)).toString('base64');
   const d=await p.evaluate(async u=>{const px=await Promise.all(u.map(async s=>{const i=new Image;i.src=s;await i.decode();const c=document.createElement('canvas');c.width=c.height=800;const g=c.getContext('2d');g.drawImage(i,0,0);return g.getImageData(0,0,800,800).data}));let k=0;for(let i=0;i<px[0].length;i++)if(px[0][i]!==px[1][i])k++;return k},[ref,mine]);
   ok(d===0||(D3D&&ed==='2021'),`#${n} ${ed}: viewer and untouched original file, ${d} different values`)}
  // Against the genuine picture: only checkerboard edges and JPEG noise may differ.
  const G=await b64(p,'png',82,950,'0.75');const near=await p.evaluate(async u=>{const px=await Promise.all(u.map(async s=>{const i=new Image;i.src=s;await i.decode();const c=document.createElement('canvas');c.width=800;c.height=600;const g=c.getContext('2d');g.drawImage(i,0,0);return g.getImageData(0,0,800,600).data}));let k=0;for(let i=0;i<px[0].length;i+=4)if([0,1,2].every(c=>Math.abs(px[0][i+c]-px[1][i+c])<=8))k++;return k/4800},['data:image/png;base64,'+G.toString('base64'),'data:image/jpeg;base64,'+fs.readFileSync(path.join(root,'evidence/82_original_picture.jpeg')).toString('base64')]);ok(near>98.5,`#82 matches the genuine picture: ${near.toFixed(2)}% of pixels`);
  for(const n of[82,333])fs.writeFileSync(`${out}/${n}.png`,await b64(p,'png',n,n===82?950:1320,'0.75'));
  fs.writeFileSync(`${out}/481.png`,await b64(p,'png',481,1320));fs.writeFileSync(`${out}/481_2023.png`,await b64(p,'png',481,1320,'1','2023'))},
 async exports(){const p=await open('#481');const g=await b64(p,'gif',38,500);fs.writeFileSync(out+'/38.gif',g);ok(g.length>10000,'GIF '+g.length+' bytes');
  const h=await b64(p,'html',481,0);fs.writeFileSync(out+'/481.html',h);const q=await ctx.newPage();q.on('pageerror',e=>ok(false,'living copy error '+e.message));await q.goto(pathToFileURL(out+'/481.html').href);await q.waitForTimeout(700);const a=await q.screenshot({path:out+'/living.png'});await q.waitForTimeout(400);ok(!a.equals(await q.screenshot()),'living copy moves')},
 async video(){const p=await open('#38');try{const v=await b64(p,'mp4',38,500);fs.writeFileSync(out+'/38.mp4',v);
  const i=await p.evaluate(async s=>{const v=document.createElement('video');v.muted=true;v.src='data:video/mp4;base64,'+s;document.body.append(v);await new Promise((r,x)=>{v.oncanplaythrough=r;v.onerror=()=>x(Error(v.error.message))});v.currentTime=.001;await new Promise(r=>v.onseeked=r);await new Promise(r=>setTimeout(r,300));
   const c=document.createElement('canvas');c.width=c.height=800;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(v,0,0);const a=g.getImageData(0,0,800,800).data;const st=await studio(38,'2021',800,800);await st.at(500);const o=st.g.getImageData(0,0,800,800).data;st.end();let e=0;for(let i=0;i<a.length;i++)e+=Math.abs(a[i]-o[i]);
   v.currentTime=2;await new Promise(r=>v.onseeked=r);return{d:v.duration,w:v.videoWidth,h:v.videoHeight,err:e/a.length*4/3}},v.toString('base64'));
  ok(Math.abs(i.d-Math.PI)<.02&&i.w===800&&i.err<4,'MP4 plays, right length and colours '+JSON.stringify(i))}catch(e){ok(false,'MP4 '+e.message.split('\n')[0])}},
};
for(let k=0;k<4;k++)jobs['all'+k]=async()=>{const blank=[];for(let lo=k*128+1;lo<=k*128+128;lo+=16){const p=await open('#1',{width:400,height:400});
 blank.push(...await p.evaluate(async lo=>{live.kill();const x=[];for(let n=lo;n<lo+16;n++){const s=await studio(n,'2021',64,64);await s.at(777);const d=s.g.getImageData(0,0,64,64).data,c=new Set,f=new Set;for(let i=0;i<d.length;i+=4){const v=d[i]<<16|d[i+1]<<8|d[i+2];c.add(v);if(i>=64*50*4)f.add(v)}if(c.size<20||f.size<6)x.push(n);s.end();await new Promise(r=>setTimeout(r,30))}return x},lo));await p.close()}
 ok(!blank.length,`#${k*128+1} to #${k*128+128} all draw sky, floor and solids ${blank}`)};
const only=(process.argv[3]||Object.keys(jobs).join()).split(',');
await Promise.all(only.map(k=>jobs[k]().catch(e=>ok(false,k+' '+e.message.split('\n')[0]))));
ok(!net.length,'no network requests '+net.slice(0,2));await b.close();console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0)})();
