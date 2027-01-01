(function(){
 if(location.hostname!=='ghoulhouse.fi' && location.hostname!=='www.ghoulhouse.fi')return;
 const id=window.GH_ANALYTICS_ID;
 if(!/^G-[A-Z0-9]{6,20}$/.test(id||''))return;
 const key='gh_analytics_consent_v1',ttl=180*86400000;
 const allowedPaths=['/','/markkinointikumppanuus','/rakennusalan-markkinointi','/somepalvelut','/verkkosivut-rakennusyrityksille','/google-nakyvyys','/tietosuoja',"/lvi-yrityksille","/saneerausyrityksille","/oppaat/rakennusyrityksen-some","/oppaat/tyomaakuvat-sosiaaliseen-mediaan","/referenssit","/tyot/ghoulhouse-verkkosivut"];
 if(!allowedPaths.includes(location.pathname))return;
 let started=false,choice=null;
 try{const p=JSON.parse(localStorage.getItem(key)||'null');if(p&&['granted','denied'].includes(p.value)&&Date.now()-p.at<ttl&&p.at<=Date.now())choice=p.value}catch{}
 window.dataLayer=window.dataLayer||[];
 window.gtag=function(){window.dataLayer.push(arguments)};
 window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 function safeLocation(){const u=new URL(location.origin+location.pathname);const q=new URLSearchParams(location.search);for(const k of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term']){const v=q.get(k)||'';if(/^[a-zA-Z0-9_ .-]{1,80}$/.test(v)&&!/[0-9]{6,}/.test(v))u.searchParams.set(k,v)}return u.href}
 function safeReferrer(){try{return document.referrer?new URL(document.referrer).origin+'/':''}catch{return ''}}
 function start(){if(started||choice!=='granted')return;started=true;window['ga-disable-'+id]=false;
 window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 window.gtag('js',new Date());
 window.gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:safeLocation(),page_referrer:safeReferrer()});
 window.gtag('event','page_view',{page_location:safeLocation(),page_referrer:safeReferrer()});
 const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.appendChild(script);
 }
 const settings=document.getElementById('analytics-settings');
 const panel=document.createElement('section');panel.className='analytics-choice';panel.hidden=true;panel.setAttribute('aria-labelledby','analytics-choice-heading');panel.innerHTML='<h2 id="analytics-choice-heading">Evästeasetukset</h2><p>Vapaaehtoinen analytiikka auttaa meitä kehittämään sivustoa. Voit hyväksyä tai hylätä analytiikkaevästeet. Lomakkeet ja muut välttämättömät toiminnot toimivat kummassakin tapauksessa. <a href="/tietosuoja">Tietosuoja</a>.</p><div class="choice-buttons"><button type="button" data-choice="denied">Hylkää analytiikka</button><button type="button" data-choice="granted">Hyväksy analytiikka</button></div>';
 document.body.appendChild(panel);
 if(settings){settings.hidden=false;settings.addEventListener('click',()=>{panel.hidden=false;panel.querySelector('button').focus()})}
 function clearAnalyticsCookies(){const names=document.cookie.split(';').map(x=>x.trim().split('=')[0]).filter(n=>/^_ga(?:_|$)/.test(n)||n==='_gid');for(const n of names){for(const domain of ['',location.hostname,'.ghoulhouse.fi'])document.cookie=n+'=; Max-Age=0; Path=/; SameSite=Lax; Secure'+(domain?'; Domain='+domain:'')}}
 panel.addEventListener('click',e=>{const b=e.target.closest('button[data-choice]');if(!b)return;const next=b.dataset.choice,wasStarted=started;choice=next;let persisted=false;try{localStorage.setItem(key,JSON.stringify({value:next,at:Date.now()}));persisted=true}catch{}panel.hidden=true;
 if(next==='granted')start();else{window['ga-disable-'+id]=true;if(wasStarted){window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});clearAnalyticsCookies();if(persisted)location.reload()}else clearAnalyticsCookies()}
 if(settings)settings.focus({preventScroll:true});
 });
 if(choice==='granted')start();else if(choice===null)panel.hidden=false;
 window.addEventListener('gh:generate_lead',e=>{if(choice!=='granted'||!started)return;const p=e.detail?.page_path;if(p!=='/'&&p!=='/markkinointikumppanuus')return;window.gtag('event','generate_lead',{form_id:'marketing_assessment',page_path:p,page_location:safeLocation()})});
window.addEventListener('gh:assessment_start',e=>{if(choice==='granted'&&started&&allowedPaths.includes(e.detail?.page_path))window.gtag('event','gh_assessment_start',{page_path:e.detail.page_path})});window.addEventListener('gh:assessment_cta',e=>{if(choice==='granted'&&started&&allowedPaths.includes(e.detail?.page_path))window.gtag('event','gh_assessment_cta',{page_path:e.detail.page_path})});window.addEventListener('gh:whatsapp_click',e=>{const p=e.detail?.page_path,pos=e.detail?.placement;if(choice==='granted'&&started&&allowedPaths.includes(p)&&['hero','contact','footer','mobile_bar','floating','header'].includes(pos))window.gtag('event','gh_whatsapp_click',{page_path:p,placement:pos})});window.addEventListener('gh:phone_click',e=>{const p=e.detail?.page_path;if(choice==='granted'&&started&&allowedPaths.includes(p))window.gtag('event','gh_phone_click',{page_path:p})});})();