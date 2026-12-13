// PadelNav patch applier (13 Dec 2026). Needs window.PN. PATCH(tag,{dry}) then poll window.PR.
window.PATCH=async(tag,opt={})=>{
const L='eKzZk8S6vJRXsaBPIo6N',SITES=['rYImd91r9gpyfCxntYlb','YwHjLO3OjS5D0GoxBgl3'];
window.PR={ok:[],same:[],fail:[],done:false};
try{await PN.tok();
const OPS=await (await fetch('https://raw.githubusercontent.com/vibecasthub/pn-pages/main/payload/'+tag+'/ops.json',{cache:'no-store'})).json();
const map={};for(const f of SITES){const st=await (await fetch(PN.B+'/funnels/funnel/fetch/'+f+'?locationId='+L,{headers:PN.h})).json();for(const s of ((st.data||st).steps||st.steps)){const p=s.pages&&s.pages[0];if(!p)continue;const u=(s.url||'').replace(/^\//,'');(map[u]=map[u]||[]).push(p.id||p._id||p)}}
for(const [u,v] of Object.entries(OPS)){try{
 const pids=map[u]||[];if(pids.length!==1)throw new Error('steps '+pids.length);const pid=pids[0];
 await PN.tok();const x=await PN.load(pid);const els=PN.cc(x.pd);if(els.length!==1)throw new Error('cc '+els.length);
 const e=els[0].extra.customCode.value;let b=e.rawCustomCode,h=x.pd.trackingCode.headerCode||'';const ob=b,oh=h;const bad=[];
 let md=(x.pg.meta&&x.pg.meta.description)||'';const omd=md;const cnt=(t,q)=>t.split(q).length-1;
 for(const o of v.ops){if(o.s==='any'){const c=cnt(h,o.b)+cnt(b,o.b)+cnt(md,o.b);
   if(c===0){if(o.a&&(h+b).includes(o.a))continue;bad.push('miss:'+o.b.slice(0,50));continue}
   if(o.n!=null&&c!==o.n){bad.push('count '+c+'/'+o.n+':'+o.b.slice(0,40));continue}
   h=h.split(o.b).join(o.a);b=b.split(o.b).join(o.a);md=md.split(o.b).join(o.a);continue}
  const t=o.s==='head'?h:b;const c=cnt(t,o.b);
  if(c===0&&o.p){const k=t.split(o.p).length-1;if(k===0)continue;if(k>1){bad.push('prefix x'+k+':'+o.p.slice(0,40));continue}const i0=t.indexOf(o.p),i1=t.indexOf('-->',i0);if(i1<0||t.slice(i0+4,i1).includes('<!--')){bad.push('prefix cut:'+o.p.slice(0,40));continue}const r=t.slice(0,i0)+t.slice(i1+3);if(o.s==='head')h=r;else b=r;continue}
  if(c===0){if(o.a&&t.includes(o.a))continue;bad.push('miss:'+o.b.slice(0,50));continue}
  if(o.n!=null&&c!==o.n){bad.push('count '+c+'/'+o.n+':'+o.b.slice(0,40));continue}
  const r=t.split(o.b).join(o.a);if(o.s==='head')h=r;else b=r}
 if(v.expectHead!=null&&h!==v.expectHead){let i=0;while(i<h.length&&h[i]===v.expectHead[i])i++;bad.push('expectHead diff@'+i+': '+JSON.stringify(h.slice(Math.max(0,i-30),i+40)))}
 if(bad.length)throw new Error(bad.join(' | '));
 if(b===ob&&h===oh&&md===omd){PR.same.push(u);continue}
 if(opt.dry){PR.ok.push(u+' (dry)');continue}
 e.rawCustomCode=b;x.pd.trackingCode.headerCode=h;
 const sv=await fetch(PN.B+'/funnels/builder/autosave/'+pid,{method:'POST',headers:PN.h,body:JSON.stringify({funnelId:x.pd.funnelId,pageData:x.pd,pageVersion:((x.pg.pageVersion??x.pg.sectionVersion)??1)+1,pageType:'live',manualSave:true,integrations:{},meta:(md!==omd?{...x.pg.meta,description:md}:x.pg.meta)})});
 if(md!==omd){const mm=await fetch(PN.B+'/funnels/funnel/funnel-page/'+pid,{method:'POST',headers:PN.h,body:JSON.stringify({meta:{...x.pg.meta,description:md}})});if(mm.status>=300)throw new Error('meta '+mm.status)}
 if(sv.status>=300)throw new Error('save '+sv.status);
 let rb=false;for(let k=0;k<4&&!rb;k++){if(k)await new Promise(r=>setTimeout(r,2000));const c=await PN.load(pid);rb=PN.cc(c.pd)[0].extra.customCode.value.rawCustomCode===b&&c.pd.trackingCode.headerCode===h}if(!rb)throw new Error('readback');
 PR.ok.push(u)}catch(err){PR.fail.push(u+': '+err.message)}}
}catch(err){PR.fail.push('FATAL '+err.message)}PR.done=true};
'patch_apply loaded'
