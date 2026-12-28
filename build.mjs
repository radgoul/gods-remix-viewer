// Packs everything into one offline file: node build.mjs
import{readFileSync as r,writeFileSync}from'node:fs';
const js=v=>JSON.stringify(v).replace(/</g,'\\u003c'),t=f=>r(new URL(f,import.meta.url),'utf8');
// The 2021 code raises a negative number to the 16th power. Correct maths gives a positive number, and that is what the
// genuine collection pictures show, but many graphics cards (most of Windows) answer with garbage: white faces, missing
// balls. abs() gives every card the correct answer. It is the only change, and it is measured in test/ and README.md.
const old='pow(dot(R,V),16.0)',fix='pow(abs(dot(R,V)),16.0)',a21=t('original/gen_2021.html');
if(a21.split(old).length!==3)throw Error('expected the unclamped line twice');
const parts={LICENSE:t('LICENSE'),LICENSEJS:js(t('LICENSE')),TOKENS:JSON.stringify(JSON.parse(t('data/tokens.json'))),
  ART:js({2021:a21.replaceAll(old,fix),2023:t('original/gen_2023.html')}),
  LOGO:'data:image/png;base64,'+r(new URL('original/gods_remix.png',import.meta.url)).toString('base64')};
writeFileSync(new URL('index.html',import.meta.url),t('src/viewer.html').replace(/@@(\w+)@@/g,(m,k)=>{if(!(k in parts))throw Error('unknown part '+k);return parts[k]}));
