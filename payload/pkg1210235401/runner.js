// PadelNav publish runner (master build). Load once: localStorage.setItem('__pnrun', <this file>). Use on the GHL media-storage page:
// eval(localStorage.getItem('__pnapi')); eval(localStorage.getItem('__pnrun')); window.PK={...}; RUN(); then poll JSON.stringify(R)
window.R={log:[],img:{},done:false};
window.RUN=async function(){
 const M='rYImd91r9gpyfCxntYlb',F=window.PKF||M,L='eKzZk8S6vJRXsaBPIo6N',U='AdMcOirD1Y7GvJ73ujrk';
 const SRC={en:'8864e80b-a45f-4718-b2b6-b24a2993fb9d',es:'37f6370d-c694-4a38-9a9c-ec2bba73d606',nl:'4efd5da7-3a1b-4d9c-a242-c452a4754b59'};
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 try{
 await PN.tok();
 // 1 images: capture upload responses
 const grab=t=>{(String(t).match(/https:\/\/files\.leadconnectorhq\.com\/file\/[a-f0-9]+\/pn-[a-z0-9-]+-(?:hero|share)-v1\.jpg/g)||[]).forEach(u=>{const n=u.split('/').pop();if(PK.images[n]&&!R.img[n])R.img[n]=u})};
 const oo=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(){this.addEventListener('load',()=>{try{grab(this.responseText)}catch(e){}});return oo.apply(this,arguments)};
 const of=window.fetch;window.fetch=async function(){const r=await of.apply(this,arguments);try{r.clone().text().then(grab)}catch(e){};return r};
 const inp=document.querySelector('input#file-upload-input'); if(!inp) throw new Error('open media-storage page first');
 const dt=new DataTransfer(); for(const [n,u0] of Object.entries(PK.images)){const crop=u0.startsWith('crop:');const cands=(crop?u0.slice(5):u0).split('|');let r;for(const u of cands){r=await of(u);if(r.ok)break} if(!r.ok) throw new Error('img '+n+' '+r.status); let bl=await r.blob();
  if(crop){const bm=await createImageBitmap(bl);const W=bm.width,H=bm.height,rt=1200/630;let cw,ch;if(W/H>rt){ch=H;cw=Math.round(H*rt)}else{cw=W;ch=Math.round(W/rt)}const cv=document.createElement('canvas');cv.width=1200;cv.height=630;const cx=cv.getContext('2d');cx.imageSmoothingQuality='high';cx.drawImage(bm,Math.round((W-cw)/2),Math.round((H-ch)/2),cw,ch,0,0,1200,630);bl=await new Promise(res=>cv.toBlob(res,'image/jpeg',0.84))}
  dt.items.add(new File([bl],n,{type:'image/jpeg'}))}
 const want=Object.keys(PK.images).length; inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true}));
 for(let i=0;i<60&&Object.keys(R.img).length<want;i++) await sleep(1000);
 R.log.push('images '+Object.keys(R.img).length+'/'+want); if(Object.keys(R.img).length<want) throw new Error('image urls missing: '+Object.keys(PK.images).filter(n=>!R.img[n]).join(','));
 // 2 pages
 const P=(await (await of(PK.pages)).json()).pages;
 const sub=s=>s.replace(/__HERO_([a-z0-9-]+)__/g,(m,c)=>R.img[`pn-${c}-hero-v1.jpg`]).replace(/__SHARE_([a-z0-9-]+)__/g,(m,c)=>R.img[`pn-${c}-share-v1.jpg`]);
 const steps=async()=>{const st=await (await of(PN.B+'/funnels/funnel/fetch/'+F+'?locationId='+L,{headers:PN.h})).json();return (st.data||st).steps||st.steps};
 const nm={en:'Berlin (Clone)',es:'ES Berlin (Clone)',nl:'NL Berlin (Clone)'};
 const need={en:0,es:0,nl:0}; Object.values(P).forEach(p=>need[p.lang]++);
 let S=await steps(); for(const l in need){let have=S.filter(s=>s.name===nm[l]).length; for(;have<need[l];have++){await of(PN.B+'/funnels/funnel/clone-funnel-step/',{method:'POST',headers:PN.h,body:JSON.stringify({stepId:SRC[l],funnelId:M,funnels:[F],locationId:L,userId:U})})}}
 for(let i=0;i<15;i++){S=await steps();if(Object.keys(need).every(l=>S.filter(s=>s.name===nm[l]).length>=need[l]))break;await sleep(2000)} const pool={en:S.filter(s=>s.name===nm.en),es:S.filter(s=>s.name===nm.es),nl:S.filter(s=>s.name===nm.nl)};
 for(const [k,v] of Object.entries(P)){const s=pool[v.lang].shift();const pid=s.pages[0].id||s.pages[0]._id||s.pages[0];const r=[];
  try{const body=sub(v.body),head=sub(v.head),meta=JSON.parse(sub(JSON.stringify(v.meta)));
   try{await PN.save(pid,()=>body,()=>head)}catch(e){}
   const c=await PN.load(pid);const ok=PN.cc(c.pd)[0].extra.customCode.value.rawCustomCode===body&&c.pd.trackingCode.headerCode===head;r.push('code:'+ok);if(!ok)throw new Error('code mismatch');
   let x=await of(PN.B+'/funnels/funnel/funnel-page/'+pid,{method:'POST',headers:PN.h,body:JSON.stringify({meta})});r.push(x.status);
   x=await of(PN.B+'/funnels/funnel/step/'+F,{method:'PUT',headers:PN.h,body:JSON.stringify({stepId:s.id,name:v.name})});r.push(x.status);
   for(const t of [{type:'page',id:pid},{type:'step',id:s.id}]){x=await of(PN.B+'/funnels/funnel/rename-url',{method:'POST',headers:PN.h,body:JSON.stringify({funnelId:F,locationId:L,target:t,name:v.name,url:v.url})});r.push(x.status)}
   const {pd,pg}=await PN.load(pid);x=await of(PN.B+'/funnels/builder/autosave/'+pid,{method:'POST',headers:PN.h,body:JSON.stringify({funnelId:pd.funnelId,pageData:pd,pageVersion:((pg.pageVersion??pg.sectionVersion)??1)+1,pageType:'live',manualSave:true,integrations:{},meta:pg.meta})});r.push('live:'+x.status);
  }catch(e){r.push('ERR '+e.message)}
  R.log.push(k+' '+pid+' '+r.join(' '))}
 }catch(e){R.log.push('FATAL '+e.message)}
 R.done=true};
'runner loaded'
// UPDATE mode: window.UPD_URL set; UPDATE(); poll R.log. Finds each live page by its step url, saves body/head, publishes live.
window.UPDATE=async function(){
 const F='rYImd91r9gpyfCxntYlb',L='eKzZk8S6vJRXsaBPIo6N';R.log=[];R.done=false;
 try{await PN.tok();const U=await (await fetch(UPD_URL)).json();
 const st=await (await fetch(PN.B+'/funnels/funnel/fetch/'+F+'?locationId='+L,{headers:PN.h})).json();const S=(st.data||st).steps||st.steps;
 for(const [url,v] of Object.entries(U)){const r=[];try{
  const s=S.filter(x=>(x.url||'').replace(/^\//,'')===url);if(s.length!==1)throw new Error('steps '+s.length);
  const pid=s[0].pages[0].id||s[0].pages[0]._id||s[0].pages[0];
  try{await PN.save(pid,v.body?()=>v.body:null,v.head?()=>v.head:null)}catch(e){r.push('save:'+e.message.slice(0,30))}
  const c=await PN.load(pid);const ok=(!v.body||PN.cc(c.pd)[0].extra.customCode.value.rawCustomCode===v.body)&&(!v.head||c.pd.trackingCode.headerCode===v.head);r.push('code:'+ok);if(!ok)throw new Error('mismatch');
  const x=await fetch(PN.B+'/funnels/builder/autosave/'+pid,{method:'POST',headers:PN.h,body:JSON.stringify({funnelId:c.pd.funnelId,pageData:c.pd,pageVersion:((c.pg.pageVersion??c.pg.sectionVersion)??1)+1,pageType:'live',manualSave:true,integrations:{},meta:c.pg.meta})});r.push('live:'+x.status);
 }catch(e){r.push('ERR '+e.message)} R.log.push(url+' '+r.join(' '))}
 }catch(e){R.log.push('FATAL '+e.message)} R.done=true};
