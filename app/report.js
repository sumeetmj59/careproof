(function(){
var css=document.createElement('style');css.textContent=`
#rpt{position:fixed;inset:0;background:rgba(11,20,36,.55);z-index:9999;display:none;overflow:auto;padding:28px 0}
#rpt.on{display:block}
#rpt *{box-sizing:border-box}#rpt b{display:inline!important}#rpt h1,#rpt h2{font-family:inherit}#rpt .rp-kv b{display:block!important}#rpt table{display:table}
#rpt .rp-paper{background:#fff;max-width:820px;margin:0 auto;border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,.35);padding:40px 48px;color:#0e1726;font:14.5px/1.55 Geist,system-ui,sans-serif}
#rpt .rp-bar{max-width:820px;margin:0 auto 10px;display:flex;justify-content:flex-end;gap:8px}
#rpt .rp-bar button{background:#fff;border:1px solid #cfd4dc;border-radius:8px;padding:7px 14px;font-weight:600;font-size:13px;cursor:pointer}
#rpt .rp-bar .rp-pri{background:#0f9488;color:#fff;border-color:#0f9488}
#rpt .rp-top{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #0b1424;padding-bottom:16px;margin-bottom:22px}
#rpt .rp-brand{font-weight:700;font-size:15px;display:flex;gap:8px;align-items:center}
#rpt .rp-brand i{width:22px;height:22px;border-radius:6px;background:#0b1424;display:inline-block}
#rpt h1{font-size:26px;margin:14px 0 2px}
#rpt .rp-sub{color:#6b7587;font-size:13px}
#rpt .rp-stamp{border:2px solid #c8331f;color:#c8331f;font-weight:700;border-radius:6px;padding:6px 12px;font-size:13px;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}
#rpt .rp-stamp.rp-ok{border-color:#0e8a5f;color:#0e8a5f}
#rpt h2{font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#0b766c;margin:26px 0 8px}
#rpt .rp-lead{font-size:16.5px;background:#f8f9fb;border-left:4px solid #c8331f;padding:14px 18px;border-radius:4px}
#rpt table{width:100%;border-collapse:collapse;font-size:13.5px}
#rpt th{text-align:left;font-size:11.5px;color:#6b7587;text-transform:uppercase;letter-spacing:.06em;border-bottom:1px solid #e3e6eb;padding:6px 8px}
#rpt td{border-bottom:1px solid #eef0f3;padding:9px 8px;vertical-align:top}
#rpt td.rp-t{font-family:"Geist Mono",monospace;color:#6b7587;white-space:nowrap}
#rpt .rp-bad{color:#c8331f;font-weight:600}#rpt .rp-good{color:#0e8a5f;font-weight:600}
#rpt .rp-kv{display:grid;grid-template-columns:200px 1fr;gap:6px 16px;font-size:14px}#rpt .rp-kv span{color:#6b7587}
#rpt details{margin-top:8px}#rpt summary{cursor:pointer;color:#0b766c;font-weight:600}
#rpt pre{background:#0b1424;color:#c5f2ea;padding:14px;border-radius:8px;font-size:12px;overflow:auto}
#rpt .rp-foot{margin-top:28px;color:#6b7587;font-size:12px;border-top:1px solid #e3e6eb;padding-top:12px}
@media print{body>*:not(#rpt){display:none!important}#rpt{position:static;background:none;padding:0}#rpt .rp-bar{display:none}#rpt .rp-paper{box-shadow:none}}`;
document.head.appendChild(css);
var box=document.createElement('div');box.id='rpt';document.body.appendChild(box);
box.addEventListener('click',function(e){if(e.target===box)box.classList.remove('on')});
document.addEventListener('keydown',function(e){if(e.key==='Escape')box.classList.remove('on')},true);
function e_(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
window.showReport=function(d){
 var parts=d.meta.split(' · ');var worker=parts[0]||'',client=parts[1]||'',when=parts[2]||'';
 var failed=d.items.some(function(x){return /FALSE/.test(x.s)});
 var rows=d.items.map(function(x){var cls=/FALSE/.test(x.s)?'rp-bad':(/TRUE/.test(x.s)?'rp-good':'');
  return '<tr><td class="rp-t">'+e_(x.t)+'</td><td>'+e_(x.x)+'</td><td class="'+cls+'">'+e_(x.s)+'</td></tr>'}).join('');
 var sent=/Sent/.test(d.status);
 var json=JSON.stringify({pack:d.id,status:sent?'sent':'ready',worker:worker,client:client,claimAmount:'$140',reason:d.why,evidence:d.items.map(function(x){return{time:x.t,event:x.x,source:x.s}})},null,2);
 box.innerHTML='<div class="rp-bar"><button class="rp-pri" onclick="window.print()">Save as PDF</button><button id="rptClose">Close</button></div>'+
 '<div class="rp-paper"><div class="rp-top"><div><div class="rp-brand"><i></i>CareProof · Evidence pack</div><h1>'+e_(d.id)+'</h1><div class="rp-sub">Prepared for the NDIA Integrity Portal · '+e_(when)+' · Westside Care Co.</div></div><div class="rp-stamp'+(sent?' rp-ok':'')+'">'+(sent?'Sent to NDIA':'Claim held')+'</div></div>'+
 '<h2>What happened</h2><div class="rp-lead"><b>'+e_(worker)+'</b> was rostered to support <b>'+e_(client)+'</b>. '+e_(d.why)+' The Telstra network and the home hub could not confirm the worker stayed with the client, so the claim of <b>$140</b> was held before payment.</div>'+
 '<h2>Claim</h2><div class="rp-kv"><span>Worker</span><b>'+e_(worker)+'</b><span>Participant</span><b>'+e_(client)+'</b><span>Amount held</span><b>$140</b><span>Signals attached</span><b>'+e_(d.sig||d.items.length)+'</b><span>Decision</span><b>Held by care coordinator, Sumeet J</b></div>'+
 '<h2>Evidence, in order</h2><table><tr><th>Time</th><th>What happened</th><th>How we know</th></tr>'+rows+'</table>'+
 '<h2>Telstra network check</h2><div class="rp-kv"><span>API</span><b>Location Verification (CAMARA)</b><span>Question asked</span><b>Is this SIM within 1 km of the participant&rsquo;s home?</b><span>Answer</span><b class="'+(failed?'rp-bad':'rp-good')+'">'+(failed?'FALSE: the SIM was not there':'TRUE')+'</b><span>Why it can&rsquo;t be faked</span><b>The position comes from the Telstra network, not the phone&rsquo;s GPS</b></div>'+
 '<h2>For NDIA systems</h2><details><summary>Machine-readable version (JSON)</summary><pre>'+e_(json)+'</pre></details>'+
 '<div class="rp-foot">Generated by CareProof from Telstra network signals and the CareProof home hub. Simulated data for Telstra IoT Fest 2026.</div></div>';
 document.getElementById('rptClose').onclick=function(){box.classList.remove('on')};
 box.classList.add('on');box.scrollTop=0;};
document.addEventListener('keydown',function(e){if(e.key&&e.key.toLowerCase()==='r'&&e.shiftKey&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){var r=document.getElementById('rs');if(r)r.click()}});
function inject(){var B=document.getElementById('dBody');if(!B)return;var dl=B.querySelector('#pkDl');if(!dl||B.querySelector('#pkRep'))return;
 var q=function(sel){var n=B.querySelector(sel);return n?n.textContent.trim():''};
 var items=[].map.call(B.querySelectorAll('.tl .ev'),function(ev){var src=ev.querySelector('.src');var sp=ev.children[2];var txt=sp&&sp.childNodes[0]?sp.childNodes[0].textContent:'';return{t:((ev.querySelector('.t')||{}).textContent||'').trim(),x:txt.trim(),s:src?src.textContent.trim():''}});
 var sg='';[].forEach.call(B.querySelectorAll('.kv span'),function(sp){if(/Signals/.test(sp.textContent)&&sp.nextElementSibling)sg=sp.nextElementSibling.textContent.trim()});var d={sig:sg,id:q('.dhd h2'),meta:q('.dhd .s'),status:q('.verdict b'),why:q('.verdict span'),items:items};
 var b=document.createElement('button');b.className='btn p';b.id='pkRep';b.textContent='Open report';dl.parentNode.insertBefore(b,dl);b.onclick=function(){showReport(d)}}
var B0=document.getElementById('dBody');if(B0)new MutationObserver(inject).observe(B0,{childList:true,subtree:true});
})();
