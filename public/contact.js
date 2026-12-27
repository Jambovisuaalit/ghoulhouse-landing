(function(){
 const knownPaths=["/","/markkinointikumppanuus","/rakennusalan-markkinointi","/somepalvelut","/verkkosivut-rakennusyrityksille","/google-nakyvyys","/tietosuoja","/lvi-yrityksille","/saneerausyrityksille","/oppaat/rakennusyrityksen-some","/oppaat/tyomaakuvat-sosiaaliseen-mediaan","/referenssit","/tyot/ghoulhouse-verkkosivut"];
 const keys=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
 const q=new URLSearchParams(location.search);
 const current=knownPaths.includes(location.pathname)?location.pathname:'/';
 const requestedEntry=q.get('gh_entry');
 const entry=knownPaths.includes(requestedEntry)?requestedEntry:current;
 const valid=v=>typeof v==='string'&&/^[\p{L}\p{N}_. -]{1,100}$/u.test(v)&&!/[0-9]{6,}/.test(v);
 const attribution={};
 for(const k of keys){const v=q.get(k);if(valid(v))attribution[k]=v;}
 if(!attribution.utm_source&&!attribution.utm_medium){
 try{const ref=new URL(document.referrer);const h=ref.hostname.toLowerCase();
 if(ref.origin!==location.origin){
 if(/(^|\.)google\.[a-z.]+$/.test(h)){attribution.utm_source='google';attribution.utm_medium='organic';}
 else if(/(^|\.)bing\.com$/.test(h)){attribution.utm_source='bing';attribution.utm_medium='organic';}
 else if(/(^|\.)instagram\.com$/.test(h)){attribution.utm_source='instagram';attribution.utm_medium='social';}
 else if(/(^|\.)facebook\.com$/.test(h)){attribution.utm_source='facebook';attribution.utm_medium='social';}
 else if(/(^|\.)linkedin\.com$/.test(h)){attribution.utm_source='linkedin';attribution.utm_medium='social';}
 }}catch{}
 }
 document.querySelectorAll('a[href^="/"]').forEach(a=>{try{
 const u=new URL(a.getAttribute('href'),location.origin);
 if(u.origin!==location.origin||!knownPaths.includes(u.pathname))return;
 for(const [k,v] of Object.entries(attribution))if(!u.searchParams.has(k))u.searchParams.set(k,v);
 if(!u.searchParams.has('gh_entry')&&(entry!==u.pathname||requestedEntry))u.searchParams.set('gh_entry',entry);
 a.href=u.pathname+u.search+u.hash;
 }catch{}});
 const form=document.querySelector('#contact');
 if(form){
 const button=form.querySelector('button[type=submit]'),status=document.querySelector('#form-status'),confirmation=document.querySelector('#form-confirmation'),newRequest=document.querySelector('#new-request'),original=button.textContent,interest=form.querySelector('#interest'),labels={markkinointi:'Ulkoistettu markkinointi',some:'Somemarkkinointi',web:'Verkkosivut',google:'Google-näkyvyys ja SEO',muu:'En ole vielä varma'};
 const preset=q.get('interest');
 const applyPreset=()=>{if(interest&&Object.prototype.hasOwnProperty.call(labels,preset))interest.value=preset;else if(interest&&current==='/markkinointikumppanuus')interest.value='markkinointi';};
 applyPreset();
 const live=['www.ghoulhouse.fi','ghoulhouse.fi'].includes(location.hostname);
 let sending=false,submitted=false,started=false;
 button.disabled=false;
 if(!live){status.textContent='Testiversio: lomake ei lähetä oikeita yhteydenottopyyntöjä.';}
 form.addEventListener('focusin',()=>{if(started||submitted)return;started=true;window.dispatchEvent(new CustomEvent('gh:assessment_start',{detail:{page_path:current}}));});
 form.addEventListener('submit',async e=>{
 e.preventDefault();if(sending||submitted||!form.reportValidity())return;
 if(!live){status.textContent='Testiversio: tietoja ei lähetetty CRM:ään.';return}
 sending=true;button.disabled=true;button.textContent='Lähetetään…';status.dataset.state='';status.textContent='Tallennetaan kartoituspyyntöä.';
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
 try{
 const data=Object.fromEntries(new FormData(form));data.page=current==='/'?'/':'/markkinointikumppanuus';data.utm=attribution;
 const selected=Object.prototype.hasOwnProperty.call(labels,data.interest)?labels[data.interest]:'';
 data.message=[selected?'Palvelutarve: '+selected:'','Saapumissivu: '+entry,data.message||''].filter(Boolean).join('\n').trim().slice(0,1000);
 delete data.interest;
 const res=await fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:controller.signal});
 const payload=await res.json().catch(()=>({}));
 if(!res.ok||payload.ok!==true)throw new Error(res.status===429?'Liian monta lähetystä. Kokeile hetken kuluttua.':res.status===400?'Tarkista lomakkeen tiedot ja yritä uudelleen.':'Lähetys ei onnistunut. Yritä uudelleen tai ota yhteyttä sähköpostitse.');
 submitted=true;
 window.dispatchEvent(new CustomEvent('gh:generate_lead',{detail:{page_path:data.page}}));
 form.reset();status.dataset.state='success';status.textContent='Kiitos! Kartoituspyyntösi on vastaanotettu.';button.textContent='Pyyntö vastaanotettu';
 if(confirmation){confirmation.hidden=false;confirmation.focus({preventScroll:true});}
 }catch(err){
 status.dataset.state='error';status.textContent=(err.name==='AbortError'?'Yhteys aikakatkaistiin. Voit yrittää uudelleen.':err.message)+' Tarvittaessa: hello@ghoulhouse.fi.';button.textContent=original;
 }finally{clearTimeout(timer);sending=false;button.disabled=submitted;}
 });
 if(newRequest)newRequest.addEventListener('click',()=>{submitted=false;started=false;button.disabled=false;button.textContent=original;status.textContent='';status.dataset.state='';confirmation.hidden=true;applyPreset();form.querySelector('#company').focus();});
 const sticky=document.querySelector('.mobile-cta');if(sticky&&'IntersectionObserver'in window){new IntersectionObserver(es=>{sticky.style.visibility=es[0].isIntersecting?'hidden':''},{threshold:0.1}).observe(form);}
 }
 document.querySelectorAll('a[href*="#yhteys"]').forEach(a=>a.addEventListener('click',()=>window.dispatchEvent(new CustomEvent('gh:assessment_cta',{detail:{page_path:current}}))));
 document.querySelectorAll('.mobile-menu nav a').forEach(a=>a.addEventListener('click',()=>{a.closest('details').open=false;}));
 document.querySelectorAll('a[data-whatsapp]').forEach(a=>a.addEventListener('click',()=>window.dispatchEvent(new CustomEvent('gh:whatsapp_click',{detail:{page_path:current,placement:a.dataset.whatsapp}}))));
 document.querySelectorAll('a[href^="tel:"]').forEach(a=>a.addEventListener('click',()=>window.dispatchEvent(new CustomEvent('gh:phone_click',{detail:{page_path:current}}))));
})();