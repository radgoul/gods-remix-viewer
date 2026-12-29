// node test/song.cjs <path to playwright-core>   The song button: saved copy, Internet Archive, and no internet.
const {chromium}=require(process.argv[2]||'playwright-core'),fs=require('fs'),os=require('os'),path=require('path'),{pathToFileURL}=require('url');
let bad=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true,args:['--mute-audio']}),root=path.join(__dirname,'..');
const bare=fs.mkdtempSync(path.join(os.tmpdir(),'song-'));fs.copyFileSync(root+'/index.html',bare+'/index.html');
const run=async(name,dir,offline,want)=>{const c=await b.newContext({offline,viewport:{width:390,height:844}}),p=await c.newPage(),net=[];await p.addInitScript(()=>{const A=Audio;window.all=[];window.Audio=function(u){const a=new A(u);all.push(a);return a}});p.on('pageerror',e=>ok(false,name+' page error '+e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))net.push(r.url())});
 await p.goto(pathToFileURL(dir+'/index.html').href+'#6');await p.waitForTimeout(500);const T=()=>p.textContent('#song');
 ok(!net.length&&await T()==='Play the song',name+': silent and nothing loaded before the tap');
 const q=await p.evaluate(()=>{const t=performance.now();document.getElementById('song').click();return[document.getElementById('song').textContent,performance.now()-t]});ok(q[0]==='Loading the song...'&&q[1]<100,name+': answers the tap at once');
 if(want==='fail'){await p.waitForFunction(()=>/did not load/.test(document.getElementById('msg').textContent),null,{timeout:20000});ok(await T()==='Play the song',name+': says so and can be tried again')}
 else{await p.waitForFunction(()=>document.getElementById('song').textContent==='Stop the song',null,{timeout:40000});await p.waitForTimeout(1200);
  const s=await p.evaluate(()=>({t:tune.currentTime,v:tune.volume,d:tune.duration,u:tune.src}));ok(s.t>.3&&Math.abs(s.v-.6)<.01&&Math.abs(s.d-258.86)<1&&(want==='net')===/^https/.test(s.u),name+': plays '+JSON.stringify(s));
  await p.click('#next');ok(await p.evaluate(()=>!tune.paused),name+': keeps playing on the next piece');
  await p.evaluate(()=>window.old=tune);await p.click('#song');await p.waitForTimeout(500);ok(await T()==='Play the song'&&await p.evaluate(()=>old.paused),name+': stops');
  for(let i=0;i<7;i++)await p.click('#song');await p.waitForFunction(()=>document.getElementById('song').textContent==='Stop the song',null,{timeout:40000});await p.waitForTimeout(700);ok(await p.evaluate(()=>Math.abs(tune.volume-.6)<.01),name+': fast tapping ends playing');const L=await p.evaluate(()=>all.map(a=>[!a.paused&&!a.error&&a.currentTime>0,a.paused,a.error&&a.error.code]));ok(L.filter(x=>x[0]).length===1&&L.every(x=>x[0]||x[1]||x[2]),name+': only one copy plays '+JSON.stringify(L.map(x=>x[0]?'playing':x[1]?'stopped':'no file')));
  if(want!=='net'){await p.evaluate(()=>tune.currentTime=258.3);await p.waitForFunction(()=>document.getElementById('song').textContent==='Play the song',null,{timeout:9000});ok(true,name+': button resets at the end')}}
 if(name==='saved copy')await p.screenshot({path:__dirname+'/out/song.png'});await c.close()};
const go=(...a)=>run(...a).catch(e=>ok(false,a[0]+' '+e.message.split('\n')[0]));fs.mkdirSync(__dirname+'/out',{recursive:true});
await Promise.all([fs.existsSync(root+'/aurora.mp3')&&go('saved copy',root,true,'file'),go('Internet Archive',bare,false,'net'),go('no internet',bare,true,'fail')]);
await b.close();fs.rmSync(bare,{recursive:true});console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0)})();
