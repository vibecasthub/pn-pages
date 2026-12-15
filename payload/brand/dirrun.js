/* Directions runner v2 (15 Dec 2026). Needs window.PN (B, tok, h, load, cc) in a signed-in GHL tab.
   DIRRUN(payloadName, live, onlyUrls?) ; progress in window.DR ; done urls kept in window.DRDONE so a re-run skips them. */
window.DR={log:[],done:false};window.DRDONE=window.DRDONE||{};
window.DIRRUN=async(name,live,only)=>{const L='eKzZk8S6vJRXsaBPIo6N';DR.log=[];DR.done=false;try{
 const U=await (await fetch('https://raw.githubusercontent.com/vibecasthub/pn-pages/main/payload/'+name+'/upd.json?x='+Date.now())).json();
 await PN.tok();const pids={};
 for(const f of ['rYImd91r9gpyfCxntYlb','YwHjLO3OjS5D0GoxBgl3']){const st=await (await fetch(PN.B+'/funnels/funnel/fetch/'+f+'?locationId='+L,{headers:PN.h})).json();for(const s of ((st.data||st).steps||st.steps)){if(U.pages[s.url]){const p=s.pages&&s.pages[0];pids[s.url]=p.id||p._id||p}}}
 DR.total=Object.keys(U.pages).length;DR.nopid=Object.keys(U.pages).filter(u=>!pids[u]);
 for(const [url,[g,lang]] of Object.entries(U.pages)){if(only&&!only.includes(url))continue;if(live&&DRDONE[url])continue;const r={url,add:0,had:0,mk:0,nocoord:[]};DR.log.push(r);try{const pid=pids[url];if(!pid)throw new Error('no step');await PN.tok();const x=await PN.load(pid);const els=PN.cc(x.pd);if(els.length!==1)throw new Error('cc '+els.length);const v=els[0].extra.customCode.value;let b=v.rawCustomCode;const C=U.coords[g]||{},[lab,aria]=U.lab[lang];
  let nb=b.replace(/<article class="pn-card" id="([^"]+)">[\s\S]*?<\/article>/g,(a,id)=>{if(a.includes('maps/dir')){r.had++;return a}const c=C[id];if(!c){r.nocoord.push(id);return a}const hm=a.match(/<h3>([\s\S]*?)<\/h3>/);if(!hm)return a;const name=hm[1].replace(/<[^>]+>/g,'').trim().replace(/"/g,'&quot;');const link='<a href="https://www.google.com/maps/dir/?api=1&amp;destination='+c+'" rel="noopener" target="_blank" aria-label="'+aria+name+'"><svg aria-hidden="true"><use href="#pn-d"/></svg>'+lab+'</a>';
   const tm=a.match(/<div class="pn-acts">((?:<a href="(?:tel:|https:\/\/wa\.me\/|https:\/\/api\.whatsapp\.com\/)[^>]*>[\s\S]*?<\/a>)*)/);
   if(!tm){const box='<div class="pn-acts">'+link+'</div>';r.mk++;r.add++;if(a.includes('<p class="pn-src">'))return a.replace('<p class="pn-src">',()=>box+'<p class="pn-src">');return a.replace(/<\/article>$/,()=>box+'</article>')}
   r.add++;return a.replace(tm[0],()=>tm[0]+link)});
  if(!nb.includes('<symbol id="pn-d"')){if(nb.split('<symbol id="pn-p"').length!==2)throw new Error('sprite anchor');nb=nb.replace('<symbol id="pn-p"',()=>U.sym+'<symbol id="pn-p"');r.sym=true}
  r.delta=nb.length-b.length;if(!x.pg.meta||!x.pg.meta.title)throw new Error('no meta');
  if(live&&nb!==b){v.rawCustomCode=nb;const meta={...x.pg.meta};
   const sv=await fetch(PN.B+'/funnels/builder/autosave/'+pid,{method:'POST',headers:PN.h,body:JSON.stringify({funnelId:x.pd.funnelId,pageData:x.pd,pageVersion:((x.pg.pageVersion??x.pg.sectionVersion)??1)+1,pageType:'live',manualSave:true,integrations:{},meta})});if(sv.status>=300)throw new Error('save '+sv.status);
   const mm=await fetch(PN.B+'/funnels/funnel/funnel-page/'+pid,{method:'POST',headers:PN.h,body:JSON.stringify({meta})});if(mm.status>=300)throw new Error('meta '+mm.status);r.live=true;DRDONE[url]=1}
  r.ok=true}catch(e){r.err=e.message}}
}catch(e){DR.log.push({fatal:e.message})}DR.done=true};
