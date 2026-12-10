// PadelNav branded share cards v2 (10 Dec 2026). Run AFTER every publish of new guides.
// In the GHL seed tab on .../v2/location/eKzZk8S6vJRXsaBPIo6N/media-storage, with window.PN injected (scratchpad pnapi.js):
//   (0,eval)(await (await fetch('https://raw.githubusercontent.com/vibecasthub/pn-pages/main/payload/brand/brand_share_v2.js')).text()); BRANDPASS();
//   then poll window.BP (log, ok, fail, done).
// Finds every page on both padelnav.com websites whose head still uses a pn-<slug>-share-v1.jpg (bare photo),
// renders a branded 1200x630 card per page (navy panel, reversed wordmark, page h1 before the colon, per-language subline,
// padelnav.com, the guide's own hero photo on the right), uploads it to GHL Media, swaps og:image/twitter:image/JSON-LD
// image in the head + meta.imageUrl, and saves live. Skips hotels and padel-levels (already branded).
window.BRANDPASS=async()=>{
const L='eKzZk8S6vJRXsaBPIo6N',SITES=['rYImd91r9gpyfCxntYlb','YwHjLO3OjS5D0GoxBgl3'],B='https://raw.githubusercontent.com/vibecasthub/pn-pages/main/payload/brand/';
window.BP={log:[],ok:0,fail:[],done:false};const of=window.__of2||window.__of||window.fetch;
try{await PN.tok();
const fb=new FontFace('PNDisp','url('+B+'InterDisplay-Bold.otf)'),fm=new FontFace('PNMed','url('+B+'Inter-Medium.otf)');await fb.load();await fm.load();document.fonts.add(fb);document.fonts.add(fm);
const WMB=await createImageBitmap(await (await of(B+'padelnav-wordmark-reversed-1200w.png')).blob());
const SUB={en:'Clubs, courts and how to book',es:'Clubes, pistas y cómo reservar',nl:'Clubs, banen en hoe je boekt'};const PHOTO={};
const getPhoto=async s=>{if(!PHOTO[s])PHOTO[s]=await createImageBitmap(await (await of(s)).blob());return PHOTO[s]};
const RENDER=async(title,lang,src)=>{const ph=await getPhoto(src);const cv=document.createElement('canvas');cv.width=1200;cv.height=630;const c=cv.getContext('2d');c.fillStyle='rgb(13,39,62)';c.fillRect(0,0,1200,630);
 const W=ph.width,H=ph.height,r=560/630;let cw,ch;if(W/H>r){ch=H;cw=Math.round(H*r)}else{cw=W;ch=Math.round(W/r)}c.imageSmoothingQuality='high';c.drawImage(ph,Math.round((W-cw)/2),Math.round((H-ch)/2),cw,ch,640,0,560,630);
 c.fillStyle='rgb(208,138,98)';c.fillRect(636,0,4,630);c.drawImage(WMB,72,72,230,Math.round(WMB.height*230/WMB.width));
 const maxw=500,top=150,bot=520;let size,lines,lh,tot;const wrap=(t,f)=>{c.font=f;const ws=t.split(' ');const out=[];let cur='';for(const w of ws){const tt=(cur+' '+w).trim();if(c.measureText(tt).width<=maxw||!cur)cur=tt;else{out.push(cur);cur=w}}out.push(cur);return out};
 for(size=84;size>40;size-=2){const f=size+'px PNDisp';lines=wrap(title,f);lh=Math.round(size*1.08);tot=lh*lines.length+62;c.font=f;if(lines.length<=3&&lines.every(l=>c.measureText(l).width<=maxw)&&tot<=bot-top)break}
 const y0=top+Math.floor((bot-top-tot)/2)+8;c.textBaseline='top';c.fillStyle='#fff';c.font=size+'px PNDisp';lines.forEach((l,i)=>c.fillText(l,72,y0+i*lh+Math.round(size*0.02)));
 c.font='30px PNMed';c.fillStyle='rgb(208,138,98)';c.fillText(SUB[lang],72,y0+lh*lines.length+26);c.font='24px PNMed';c.fillStyle='rgb(196,206,218)';c.fillText('padelnav.com',72,534);
 return await new Promise(res=>cv.toBlob(res,'image/jpeg',0.86))};
const IMG={};const grab=t=>{(String(t).match(/https:\/\/files\.leadconnectorhq\.com\/file\/[a-f0-9]+\/pn-[a-z0-9-]+-share-v2-(?:en|es|nl)\.jpg/g)||[]).forEach(u=>{IMG[u.split('/').pop()]=u})};
const oo=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(){this.addEventListener('load',()=>{try{grab(this.responseText)}catch(e){}});return oo.apply(this,arguments)};
const UPLOAD=async files=>{const inp=document.querySelector('input#file-upload-input');if(!inp)throw new Error('open media-storage first');files.forEach(f=>delete IMG[f.name]);const dt=new DataTransfer();files.forEach(f=>dt.items.add(f));inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));for(let i=0;i<120&&files.some(f=>!IMG[f.name]);i++)await new Promise(r=>setTimeout(r,1000));return files.filter(f=>!IMG[f.name]).map(f=>f.name)};
const rows=[];for(const f of SITES){const st=await (await of(PN.B+'/funnels/funnel/fetch/'+f+'?locationId='+L,{headers:PN.h})).json();for(const s of ((st.data||st).steps||st.steps)){const p=s.pages&&s.pages[0];if(!p)continue;const pid=p.id||p._id||p;
 const x=await PN.load(pid);const head=x.pd.trackingCode.headerCode||'';const m=head.match(/https:\/\/files\.leadconnectorhq\.com\/file\/[a-f0-9]+\/pn-([a-z0-9-]+)-share-v1\.jpg/);if(!m||/^(hotels|padel-levels)$/.test(m[1]))continue;
 const els=PN.cc(x.pd);if(els.length!==1)continue;const body=els[0].extra.customCode.value.rawCustomCode;const hm=body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);if(!hm){BP.fail.push(s.url+' no h1');continue}
 const urls=[...body.matchAll(/(?:src=["']|url\((?:&quot;|["'])?|srcset=["'])(https:\/\/[^"')\s,]+?\.(?:jpe?g|png|webp|JPE?G))/g)].map(q=>q[1]);
 let hero=urls.find(u=>/hero|home-card/i.test(u.split('/').pop()))||urls.find(u=>/wikimedia\.org/.test(u))||m[0];
 // the lazy regex stops at the first .jpg, cutting wikimedia thumbs to .../thumb/x/xx/File.jpg (not an image): add the size suffix back
 if(/wikimedia\.org\/.*\/thumb\//.test(hero)&&!/\/\d+px-[^/]+$/.test(hero))hero+='/1280px-'+hero.split('/').pop();
 rows.push({url:s.url,pid,src:m[0],hero,lang:/^\/es\//.test(s.url)?'es':/^\/nl\//.test(s.url)?'nl':'en',title:new DOMParser().parseFromString(hm[1],'text/html').body.textContent.split(':')[0].replace(/\s+/g,' ').trim()})}}
BP.log.push('pages to brand: '+rows.length);
for(let i=0;i<rows.length;i+=40){const batch=rows.slice(i,i+40);const files=[];for(const r of batch){r.name=`pn-${r.url.split('/').pop()}-share-v2-${r.lang}.jpg`;try{files.push(new File([await RENDER(r.title,r.lang,r.hero)],r.name,{type:'image/jpeg'}))}catch(e){BP.fail.push(r.url+' render '+e.message)}}
 if(files.length){const miss=await UPLOAD(files);if(miss.length)BP.fail.push('upload miss '+miss.join(','))}
 for(const r of batch){const nu=IMG[r.name];if(!nu){BP.fail.push(r.url+' no url');continue}try{await PN.tok();const x=await PN.load(r.pid);const oh=x.pd.trackingCode.headerCode;if(!oh.includes(r.src))throw new Error('src gone');x.pd.trackingCode.headerCode=oh.split(r.src).join(nu);if(!x.pg.meta||!x.pg.meta.title)throw new Error('no meta');const meta={...x.pg.meta,imageUrl:nu};
  const sv=await of(PN.B+'/funnels/builder/autosave/'+r.pid,{method:'POST',headers:PN.h,body:JSON.stringify({funnelId:x.pd.funnelId,pageData:x.pd,pageVersion:((x.pg.pageVersion??x.pg.sectionVersion)??1)+1,pageType:'live',manualSave:true,integrations:{},meta})});if(sv.status>=300)throw new Error('save '+sv.status);
  const mm=await of(PN.B+'/funnels/funnel/funnel-page/'+r.pid,{method:'POST',headers:PN.h,body:JSON.stringify({meta})});if(mm.status>=300)throw new Error('meta '+mm.status);BP.ok++}catch(e){BP.fail.push(r.url+' '+e.message)}}
 BP.log.push('batch '+(i/40+1)+' ok '+BP.ok)}
}catch(e){BP.fail.push('FATAL '+e.message)}BP.done=true};
