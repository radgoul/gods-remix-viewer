// Packs everything into one offline file: node build.mjs
import{readFileSync as r,writeFileSync}from'node:fs';
const js=v=>JSON.stringify(v).replace(/</g,'\\u003c'),t=f=>r(new URL(f,import.meta.url),'utf8');
// ABOUT.txt is the one source for the page's About section: CAPITALS are headings, "- " are list lines.
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/https?:\/\/\S+/g,u=>`<a href="${u}">${u}</a>`);
const about=t('ABOUT.txt');let src='';
const ABOUT=about.slice(about.indexOf("ABOUT GOD'S REMIX")).trim().split(/\n\n+/).map((b,i)=>{
  if(!i)return`<h2>${esc(b)}</h2>`;
  if(!/[a-z]/.test(b)){if(b==='SOURCES')src=' class="src"';return`<h3>${esc(b)}</h3>`}
  if(b.startsWith('- '))return`<ul>${b.split('\n').map(l=>`<li>${esc(l.slice(2))}</li>`).join('')}</ul>`;
  return`<p${src}>${esc(b).replace(/\n/g,'<br>')}</p>`}).join('\n');
const parts={ABOUT,ASCII:esc(t('data/ascii-6.txt')),LICENSE:t('LICENSE'),LICENSEJS:js(t('LICENSE')),TOKENS:JSON.stringify(JSON.parse(t('data/tokens.json'))),
  ART:js({2021:t('original/gen_2021.html'),2023:t('original/gen_2023.html')}),
  LOGO:'data:image/png;base64,'+r(new URL('original/gods_remix.png',import.meta.url)).toString('base64')};
writeFileSync(new URL('index.html',import.meta.url),t('src/viewer.html').replace(/@@(\w+)@@/g,(m,k)=>{if(!(k in parts))throw Error('unknown part '+k);return parts[k]}));
