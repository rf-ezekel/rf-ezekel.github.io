/* Fanatsarana 29 déc. 2026 — rf-ezekel.github.io */
(function(){
  var low=function(){return document.documentElement.dataset.perf==='low'||matchMedia('(prefers-reduced-motion: reduce)').matches};
  var ctx=null,an=null,srcMap=new WeakMap(),raf=0,audio=null,timeEl=null;
  function fmt(s){s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
  function btn(){return document.querySelector('.speak-button')}
  function aura(){var img=document.querySelector('img[src*="photo-profil"]');var t=img&&img.parentElement;if(t&&!t.hasAttribute('data-voice-aura'))t.setAttribute('data-voice-aura','');}
  function ensureTime(){var b=btn();if(!b)return null;if(timeEl&&timeEl.isConnected)return timeEl;timeEl=document.createElement('span');timeEl.className='speak-time';timeEl.setAttribute('aria-hidden','true');b.insertAdjacentElement('afterend',timeEl);return timeEl}
  function loop(){
    var b=btn(),d=document.documentElement;
    if(audio){var t=ensureTime();if(t&&audio.duration)t.textContent='-'+fmt(audio.duration-audio.currentTime);}
    if(an&&b){var arr=new Uint8Array(an.frequencyBinCount);an.getByteFrequencyData(arr);var bars=b.querySelectorAll('.speak-bars i'),sum=0;
      for(var i=0;i<arr.length;i++)sum+=arr[i];
      bars.forEach(function(el,k){var v=arr[2+k*4]/255;el.style.setProperty('--bar',v.toFixed(2))});
      b.classList.add('is-live');d.style.setProperty('--voice',Math.min(1,sum/arr.length/150).toFixed(2));}
    raf=requestAnimationFrame(loop);
  }
  function start(a){
    audio=a;aura();document.documentElement.classList.add('voice-on');var t=ensureTime();if(t)t.classList.add('is-on');
    if(!low()&&ctx&&ctx.state==='running'){try{if(!srcMap.get(a)){var s=ctx.createMediaElementSource(a);an=ctx.createAnalyser();an.fftSize=64;s.connect(an);an.connect(ctx.destination);srcMap.set(a,an)}else an=srcMap.get(a)}catch(e){an=null}}
    if('mediaSession'in navigator){try{navigator.mediaSession.metadata=new MediaMetadata({title:'Présentation — Ezekel RAHOVANIAINA',artist:'Ezekel RAHOVANIAINA',album:'rf-ezekel.github.io',artwork:[{src:'/icon-512.png',sizes:'512x512',type:'image/png'},{src:'/icon-192.png',sizes:'192x192',type:'image/png'}]});
      navigator.mediaSession.setActionHandler('pause',function(){var b=btn();b&&b.click()});navigator.mediaSession.setActionHandler('stop',function(){var b=btn();b&&b.click()});navigator.mediaSession.playbackState='playing'}catch(e){}}
    cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
  }
  function stop(){
    cancelAnimationFrame(raf);var b=btn();b&&b.classList.remove('is-live');var d=document.documentElement;d.classList.remove('voice-on');d.style.removeProperty('--voice');
    if(timeEl)timeEl.classList.remove('is-on');if('mediaSession'in navigator){try{navigator.mediaSession.playbackState='none'}catch(e){}}
  }
  document.addEventListener('click',function(e){
    if(!e.target.closest||!e.target.closest('.speak-button')||low())return;
    try{if(!ctx){var C=window.AudioContext||window.webkitAudioContext;if(C)ctx=new C()}ctx&&ctx.state!=='running'&&ctx.resume()}catch(err){ctx=null}
  },true);
  window.addEventListener('ezekel-voice',function(e){var a=e.detail;if(!a||a.__wired)return;a.__wired=1;
    a.addEventListener('play',function(){start(a)});a.addEventListener('pause',stop);a.addEventListener('ended',stop)});
  document.addEventListener('keydown',function(e){
    if(e.ctrlKey||e.metaKey||e.altKey)return;var t=e.target;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;
    if(e.key==='p'||e.key==='P'){var b=btn();if(b){e.preventDefault();b.scrollIntoView({behavior:low()?'auto':'smooth',block:'center'});b.click()}}
  });
})();

/* Fanatsarana 31 déc. 2026 — rf-ezekel.github.io */
(function(){
  var d=document,root=d.documentElement;
  var low=function(){return root.dataset.perf==='low'||matchMedia('(prefers-reduced-motion: reduce)').matches};
  var NEW={href:'/articles/annee-2026-ezekel',title:"Mon année 2026 : PCG 2005, EZIA, FIRAISANA et mon stage",date:'31 décembre 2026',min:3,
    text:"Le bilan 2026 d'Ezekel RAHOVANIAINA : PCG 2005 Madagascar, l'assistante EZIA, le projet FIRAISANA et son stage chez SAMBOSERIE à Foulpointe.",tags:['bilan2026','PCG2005','Toamasina']};

  /* 1. Toast */
  var toastEl,tt;
  function toast(msg){if(!toastEl){toastEl=d.createElement('div');toastEl.className='ez-toast';toastEl.setAttribute('role','status');d.body.appendChild(toastEl)}
    toastEl.textContent=msg;toastEl.classList.add('is-on');clearTimeout(tt);tt=setTimeout(function(){toastEl.classList.remove('is-on')},1800)}
  function copy(text,msg){var done=function(){toast(msg||'Lien copié')};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,function(){fallback(text);done()})}else{fallback(text);done()}}
  function fallback(text){var t=d.createElement('textarea');t.value=text;t.style.position='fixed';t.style.opacity='0';d.body.appendChild(t);t.select();try{d.execCommand('copy')}catch(e){}t.remove()}

  /* 2. Lien d'une section copié */
  d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.article-anchor');if(!a)return;
    var url=location.origin+location.pathname+a.getAttribute('href');copy(url,'Lien de la section copié')});

  /* 3. Rohy ivelany: marika ↗ sy fanazavana */
  function markExternal(){d.querySelectorAll('.seo-body a[href^="http"]').forEach(function(a){if(a.classList.contains('ez-ext')||a.hostname===location.hostname)return;
    a.classList.add('ez-ext');if(!a.target){a.target='_blank'}a.rel='noopener noreferrer';
    if(!a.querySelector('.ez-sr')){var s=d.createElement('span');s.className='ez-sr';s.textContent=' (nouvel onglet)';s.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)';a.appendChild(s)}})}

  /* 4. Sary miseho moramora */
  function fadeImages(){if(low())return;d.querySelectorAll('img[loading="lazy"]:not(.ez-fade)').forEach(function(img){if(img.complete&&img.naturalWidth)return;
    img.classList.add('ez-fade');var on=function(){img.classList.add('is-loaded')};img.addEventListener('load',on,{once:true});img.addEventListener('error',on,{once:true})})}

  /* 5. Hazavana manaraka ny curseur amin'ny cartes (desktop ihany) */
  if(matchMedia('(hover: hover) and (pointer: fine)').matches){d.addEventListener('pointermove',function(e){if(low())return;var c=e.target.closest&&e.target.closest('.article-card,.home-article');if(!c)return;
    var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true})}

  /* 6. Préchargement des pages internes (navigation plus rapide) */
  var pre={};var conn=navigator.connection||{};
  function prefetch(e){if(root.dataset.perf==='low'||conn.saveData)return;var a=e.target.closest&&e.target.closest('a[href^="/"]');if(!a)return;
    var h=a.getAttribute('href').split('#')[0];if(!h||h===location.pathname||pre[h]||/\.(mp3|mp4|jpg|png|webp|pdf|vcf)$/i.test(h))return;pre[h]=1;
    var l=d.createElement('link');l.rel='prefetch';l.href=h;d.head.appendChild(l)}
  d.addEventListener('pointerenter',prefetch,{capture:true,passive:true});d.addEventListener('touchstart',prefetch,{capture:true,passive:true});d.addEventListener('focusin',prefetch);

  /* 7. Citer / partager un passage sélectionné */
  var qb;
  function hideQ(){if(qb){qb.remove();qb=null}}
  d.addEventListener('selectionchange',function(){clearTimeout(hideQ.t);hideQ.t=setTimeout(function(){
    var sel=getSelection(),txt=sel&&String(sel).trim();if(!txt||txt.length<12||txt.length>400){hideQ();return}
    var node=sel.anchorNode&&(sel.anchorNode.nodeType===1?sel.anchorNode:sel.anchorNode.parentElement);if(!node||!node.closest('.seo-body')){hideQ();return}
    var r=sel.getRangeAt(0).getBoundingClientRect();if(!r.width){hideQ();return}
    hideQ();qb=d.createElement('div');qb.className='ez-quote';qb.setAttribute('role','toolbar');qb.setAttribute('aria-label','Partager la sélection');
    var url=location.origin+location.pathname,quote='« '+txt+' » — Ezekel RAHOVANIAINA '+url;
    var b1=d.createElement('button');b1.type='button';b1.textContent='Copier la citation';b1.onmousedown=function(e){e.preventDefault()};b1.onclick=function(){copy(quote,'Citation copiée');hideQ()};
    var b2=d.createElement('button');b2.type='button';b2.textContent='WhatsApp';b2.onmousedown=function(e){e.preventDefault()};b2.onclick=function(){window.open('https://wa.me/?text='+encodeURIComponent(quote),'_blank','noopener');hideQ()};
    qb.appendChild(b1);qb.appendChild(b2);qb.style.left=(r.left+r.width/2+scrollX)+'px';qb.style.top=(r.top+scrollY)+'px';d.body.appendChild(qb)},250)});
  d.addEventListener('scroll',function(){if(qb&&!String(getSelection()).trim())hideQ()},{passive:true});

  /* 8. Lahatsoratra vaovao ao amin'ny lisitra (aorian'ny hydration) */
  function tagsHtml(){return NEW.tags.map(function(t){return '<i>#'+t+'</i>'}).join('')}
  function injectNew(){
    if(location.pathname.indexOf(NEW.href)===0)return true;
    var ok=true,list=d.querySelector('.article-list');
    if(list&&!list.querySelector('a[href="'+NEW.href+'"]')){var a=d.createElement('a');a.href=NEW.href;a.className='article-card';
      a.innerHTML='<span class="article-card-date">'+NEW.date+' · '+NEW.min+' min <b class="ez-new">Nouveau</b></span><strong>'+NEW.title+'</strong><span>'+NEW.text+'</span><span class="article-card-tags">'+tagsHtml()+'</span><span class="article-card-more">Lire l\'article <b aria-hidden="true">→</b></span>';
      list.insertBefore(a,list.firstChild);var c=d.querySelector('.article-count');if(c){var n=list.querySelectorAll('.article-card').length;c.textContent=n+' articles'}}
    else if(!list&&/^\/articles\/?$/.test(location.pathname))ok=false;
    var grid=d.querySelector('.home-articles-grid');
    if(grid&&!grid.querySelector('a[href="'+NEW.href+'"]')){var h=d.createElement('a');h.href=NEW.href;h.className='home-article';
      h.innerHTML='<span>'+NEW.date+' · '+NEW.min+' min <b class="ez-new">Nouveau</b></span><strong>'+NEW.title+'</strong><em aria-hidden="true">→</em>';grid.insertBefore(h,grid.firstChild)}
    else if(!grid&&(location.pathname==='/'||location.pathname==='/index.html'))ok=false;
    return ok}

  /* 9. Pejy statika: progression, retour en haut, copier le lien */
  function staticPage(){if(!root.hasAttribute('data-static'))return;
    var bar=d.querySelector('.seo-progress'),top=d.querySelector('.seo-totop'),tick=0;
    function onScroll(){if(tick)return;tick=1;requestAnimationFrame(function(){tick=0;var h=d.documentElement.scrollHeight-innerHeight,p=h>0?Math.min(1,scrollY/h):0;
      if(bar)bar.style.setProperty('--ez-p',p.toFixed(3));if(top){var v=scrollY>500;top.classList.toggle('is-visible',v);top.tabIndex=v?0:-1}})}
    addEventListener('scroll',onScroll,{passive:true});onScroll();
    if(top)top.addEventListener('click',function(){scrollTo({top:0,behavior:low()?'auto':'smooth'})});
    var cp=d.querySelector('.seo-copy');if(cp)cp.addEventListener('click',function(){copy(location.origin+location.pathname)});}

  function run(){markExternal();fadeImages()}
  function boot(){staticPage();run();var tries=0;(function again(){var ok=injectNew();run();if(!ok&&tries++<20)setTimeout(again,300)})();
    if('MutationObserver'in window){var mt;new MutationObserver(function(){clearTimeout(mt);mt=setTimeout(function(){injectNew();run()},200)}).observe(d.body,{childList:true,subtree:true})}}
  /* Miandry ny hydration React (tsy misy fifanoherana) */
  function whenReady(){var n=0;(function w(){if(root.hasAttribute('data-static')||!window.$_TSR||n++>60){setTimeout(boot,60)}else setTimeout(w,100)})()}
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',whenReady);else whenReady();
})();
