/* Miandry ny hydratation React vao manomboka (2 janv. 2027): manakana ny hadisoana React #418 */
(function(){
  function hasFiber(el){if(!el)return false;for(var k in el){if(k.indexOf('__reactFiber')===0)return true}return false}
  function hydrated(){var f=document.querySelectorAll('footer');var last=f.length?f[f.length-1]:null;if(!last){var b=document.body&&document.body.lastElementChild;last=b}return hasFiber(last)&&hasFiber(last.lastElementChild||last)}
  function run(){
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
  var NEWS=[
    {href:'/articles/firaisana-reseau-social-malagasy',title:"FIRAISANA : un réseau social pensé pour les Malagasy",date:'2 janvier 2027',min:2,
     text:"FIRAISANA veut dire « union » en malagasy : le projet de réseau social d'Ezekel RAHOVANIAINA, ses fonctionnalités prévues et où il en est.",tags:['FIRAISANA','réseausocial','Madagascar']},
    {href:'/articles/installer-pcg-2005-android',title:"Installer PCG 2005 Madagascar sur Android (APK) et l'utiliser hors ligne",date:'1er janvier 2027',min:3,
     text:"Télécharger et installer gratuitement l'APK Android de PCG 2005 Madagascar, puis consulter les 1846 comptes sans connexion.",tags:['PCG2005','APK','horsligne']},
    {href:'/articles/annee-2026-ezekel',title:"Mon année 2026 : PCG 2005, EZIA, FIRAISANA et mon stage",date:'31 décembre 2026',min:3,
     text:"Le bilan 2026 d'Ezekel RAHOVANIAINA : PCG 2005 Madagascar, l'assistante EZIA, le projet FIRAISANA et son stage chez SAMBOSERIE à Foulpointe.",tags:['bilan2026','PCG2005','Toamasina']}];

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
  function injectNew(){
    var ok=true,list=d.querySelector('.article-list'),grid=d.querySelector('.home-articles-grid');
    if(!list&&/^\/articles\/?$/.test(location.pathname))ok=false;
    if(!grid&&(location.pathname==='/'||location.pathname==='/index.html'))ok=false;
    NEWS.slice().reverse().forEach(function(N,i){var fresh=i===NEWS.length-1?' <b class="ez-new">Nouveau</b>':'';
      if(location.pathname.indexOf(N.href)===0)return;
      if(list&&!list.querySelector('a[href="'+N.href+'"]')){var a=d.createElement('a');a.href=N.href;a.className='article-card';
        a.innerHTML='<span class="article-card-date">'+N.date+' · '+N.min+' min'+fresh+'</span><strong>'+N.title+'</strong><span>'+N.text+'</span><span class="article-card-tags">'+N.tags.map(function(t){return '<i>#'+t+'</i>'}).join('')+'</span><span class="article-card-more">Lire l\'article <b aria-hidden="true">→</b></span>';
        list.insertBefore(a,list.firstChild);var c=d.querySelector('.article-count');if(c)c.textContent=list.querySelectorAll('.article-card').length+' articles'}
      if(grid&&!grid.querySelector('a[href="'+N.href+'"]')){var h=d.createElement('a');h.href=N.href;h.className='home-article';
        h.innerHTML='<span>'+N.date+' · '+N.min+' min'+fresh+'</span><strong>'+N.title+'</strong><em aria-hidden="true">→</em>';grid.insertBefore(h,grid.firstChild)}});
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

/* Fanatsarana 1er janv. 2027 — rf-ezekel.github.io */
(function(){
  var d=document,root=d.documentElement;
  var low=function(){return root.dataset.perf==='low'||matchMedia('(prefers-reduced-motion: reduce)').matches};
  var PAGES=[['Accueil — Portfolio','/'],['Qui est Ezekel ?','/qui-est-ezekel'],['À propos','/a-propos'],['Tous les projets','/projets'],['PCG 2005 Madagascar','/projets/pcg-2005'],['EZIA — assistante IA','/projets/ezia'],['FIRAISANA','/projets/firaisana'],['Services','/services'],['Galerie photos','/galerie'],['Contact','/contact'],['Tous les liens','/liens'],['Articles','/articles'],
    ['Installer PCG 2005 sur Android (APK)','/articles/installer-pcg-2005-android'],['Mon année 2026','/articles/annee-2026-ezekel'],['Comment j\'ai créé PCG 2005','/articles/creation-pcg-2005'],['EZIA : assistante IA comptable','/articles/ezia-assistante-ia-comptabilite'],['Calculer la TVA à Madagascar','/articles/calcul-tva-madagascar'],['Les 7 classes du PCG 2005','/articles/classes-pcg-2005']];
  function norm(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}

  /* 1. Recherche rapide des pages : touche « / » ou Ctrl+K */
  var pal,inp,ul,sel=0,last;
  function render(q){var n=norm(q||''),res=PAGES.filter(function(p){return !n||norm(p[0]).indexOf(n)>-1||p[1].indexOf(n)>-1});ul.innerHTML='';sel=0;
    if(!res.length){ul.innerHTML='<li class="ez-empty">Aucune page trouvée</li>';return}
    res.forEach(function(p,i){var li=d.createElement('li');li.setAttribute('role','option');li.id='ez-opt-'+i;if(!i)li.setAttribute('aria-selected','true');
      var a=d.createElement('a');a.href=p[1];a.textContent=p[0];var s=d.createElement('span');s.textContent=p[1];a.appendChild(s);li.appendChild(a);ul.appendChild(li)});inp.setAttribute('aria-activedescendant','ez-opt-0')}
  function move(k){var items=ul.querySelectorAll('li[role=option]');if(!items.length)return;items[sel].removeAttribute('aria-selected');sel=(sel+k+items.length)%items.length;items[sel].setAttribute('aria-selected','true');items[sel].scrollIntoView({block:'nearest'});inp.setAttribute('aria-activedescendant','ez-opt-'+sel)}
  function open(){if(!pal){pal=d.createElement('div');pal.className='ez-pal';pal.setAttribute('role','dialog');pal.setAttribute('aria-modal','true');pal.setAttribute('aria-label','Rechercher une page');
      pal.innerHTML='<div class="ez-pal-box"><input type="search" placeholder="Rechercher une page… (PCG, EZIA, contact)" aria-label="Rechercher une page" role="combobox" aria-expanded="true" aria-controls="ez-pal-list" autocomplete="off"/><ul id="ez-pal-list" role="listbox"></ul><p class="ez-pal-hint">↑ ↓ pour choisir · Entrée pour ouvrir · Échap pour fermer</p></div>';
      d.body.appendChild(pal);inp=pal.querySelector('input');ul=pal.querySelector('ul');
      inp.addEventListener('input',function(){render(inp.value)});
      inp.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();move(1)}else if(e.key==='ArrowUp'){e.preventDefault();move(-1)}else if(e.key==='Enter'){var a=ul.querySelectorAll('li[role=option] a')[sel];if(a){e.preventDefault();location.href=a.getAttribute('href')}}else if(e.key==='Escape'){close()}});
      pal.addEventListener('click',function(e){if(e.target===pal)close()})}
    last=d.activeElement;render('');inp.value='';pal.classList.add('is-on');setTimeout(function(){inp.focus()},20)}
  function close(){if(pal){pal.classList.remove('is-on');if(last&&last.focus)last.focus()}}
  d.addEventListener('keydown',function(e){if(!d.querySelector('.seo-page'))return;var t=e.target;var typing=t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    if((e.key==='k'||e.key==='K')&&(e.ctrlKey||e.metaKey)){e.preventDefault();open();return}
    if(e.key==='/'&&!typing&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();open()}});

  function boot(){
    var body=d.querySelector('.seo-body');
    /* 2. Bokotra fikarohana kely ao amin'ny header */
    var top=d.querySelector('.seo-top-links');if(top&&!top.querySelector('.ez-find')){var b=d.createElement('button');b.type='button';b.className='ez-find';b.setAttribute('aria-label','Rechercher une page');b.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';b.addEventListener('click',open);top.appendChild(b)}
    /* 3. Temps de lecture restant */
    if(body&&d.querySelector('.article-meta')){var words=(body.innerText||'').split(/\s+/).length,chip=d.createElement('div');chip.className='ez-left';chip.setAttribute('aria-hidden','true');d.body.appendChild(chip);var tk=0;
      var upd=function(){if(tk)return;tk=1;requestAnimationFrame(function(){tk=0;var r=body.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*0.5-r.top)/r.height)),m=Math.ceil(words*(1-p)/200);
        chip.textContent=p>=0.98?'Lecture terminée ✓':m+' min restante'+(m>1?'s':'');chip.classList.toggle('is-on',p>0.05)})};addEventListener('scroll',upd,{passive:true});upd()}
    /* 4. Partage natif (téléphone) */
    var share=d.querySelector('.seo-share');if(share&&navigator.share&&!share.querySelector('.ez-native')){var sb=d.createElement('button');sb.type='button';sb.className='seo-copy ez-native';sb.textContent='Partager…';
      sb.addEventListener('click',function(){navigator.share({title:d.title,url:location.origin+location.pathname}).catch(function(){})});share.insertBefore(sb,share.children[1]||null)}
    /* 5. Fisehoana moramora ny fizarana */
    if(body&&!low()&&'IntersectionObserver'in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
      body.querySelectorAll(':scope > h2, :scope > p, :scope > ul, :scope > ol, :scope > aside').forEach(function(el){if(el.getBoundingClientRect().top>innerHeight){el.classList.add('ez-rise');io.observe(el)}})}
    /* 6. Zoom sary lehibe */
    var hero=d.querySelector('.seo-hero img');if(hero&&!hero.dataset.zoom){hero.dataset.zoom='1';hero.style.cursor='zoom-in';hero.tabIndex=0;hero.setAttribute('role','button');hero.setAttribute('aria-label','Agrandir l\'image');
      var z=function(){var o=d.createElement('div');o.className='ez-zoom';o.setAttribute('role','dialog');o.setAttribute('aria-label',hero.alt||'Image');var im=d.createElement('img');im.src=hero.currentSrc||hero.src;im.alt=hero.alt;o.appendChild(im);
        var x=function(){o.remove();d.removeEventListener('keydown',k);hero.focus()},k=function(e){if(e.key==='Escape')x()};o.addEventListener('click',x);d.addEventListener('keydown',k);d.body.appendChild(o)};
      hero.addEventListener('click',z);hero.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();z()}})}
  }
  function whenReady(){var n=0;(function w(){if(root.hasAttribute('data-static')||!window.$_TSR||n++>60){setTimeout(boot,120)}else setTimeout(w,100)})()}
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',whenReady);else whenReady();
})();

/* Fanatsarana 1er janv. 2027 (andiany 2) */
(function(){
  var d=document,root=d.documentElement,APK='/articles/installer-pcg-2005-android';
  function boot(){
    /* Rohy mankany amin'ny guide APK ao amin'ny pejy PCG */
    if(/^\/(projets\/pcg-2005|articles\/creation-pcg-2005|articles\/classes-pcg-2005|articles\/calcul-tva-madagascar)\/?$/.test(location.pathname)&&!d.querySelector('.seo-body a[href="'+APK+'"]')){
      var next=d.querySelector('.article-next');
      if(next){var a=d.createElement('a');a.href=APK;a.className='article-card ez-added';a.innerHTML='<strong>Installer PCG 2005 Madagascar sur Android (APK) et l\'utiliser hors ligne</strong><span>3 min · 1er janvier 2027</span>';var p=next.querySelector('p');next.insertBefore(a,p?p.nextSibling:next.firstChild)}
      else{var h=[].slice.call(d.querySelectorAll('.seo-body h2')).filter(function(x){return /À lire/.test(x.textContent)})[0],ul=h&&h.nextElementSibling;
        if(ul&&ul.tagName==='UL'){var li=d.createElement('li');li.className='ez-added';li.innerHTML='<a href="'+APK+'">Installer PCG 2005 sur Android (APK, hors ligne)</a>';ul.insertBefore(li,ul.firstChild)}}}
    /* Sommaire : mampiseho ny fizarana vakiana */
    var toc=d.querySelector('.article-toc');if(toc&&'IntersectionObserver'in window){var links={};toc.querySelectorAll('a[href^="#"]').forEach(function(a){links[a.getAttribute('href').slice(1)]=a});
      var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&links[e.target.id]){for(var k in links){links[k].classList.remove('is-current');links[k].removeAttribute('aria-current')}links[e.target.id].classList.add('is-current');links[e.target.id].setAttribute('aria-current','true')}})},{rootMargin:'-20% 0px -70% 0px'});
      Object.keys(links).forEach(function(id){var t=d.getElementById(id);if(t)io.observe(t)})}
  }
  function whenReady(){var n=0;(function w(){if(root.hasAttribute('data-static')||!window.$_TSR||n++>60){setTimeout(boot,150)}else setTimeout(w,100)})()}
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',whenReady);else whenReady();
})();

/* Fanatsarana 2 janv. 2027 */
(function(){
  var d=document,root=d.documentElement,LS='ez-read-v1';
  var low=function(){return root.dataset.perf==='low'||matchMedia('(prefers-reduced-motion: reduce)').matches};
  var ORDER=[['/articles/firaisana-reseau-social-malagasy','FIRAISANA : un réseau social pensé pour les Malagasy'],['/articles/installer-pcg-2005-android','Installer PCG 2005 sur Android (APK)'],['/articles/annee-2026-ezekel','Mon année 2026'],['/articles/ezia-assistante-ia-comptabilite','EZIA : l\'assistante IA comptable'],['/articles/calcul-tva-madagascar','Calculer la TVA à Madagascar'],['/articles/classes-pcg-2005','Les 7 classes du PCG 2005'],['/articles/creation-pcg-2005','Comment j\'ai créé PCG 2005']];
  function readSet(){try{return JSON.parse(localStorage.getItem(LS)||'[]')}catch(e){return []}}
  function markRead(p){try{var s=readSet();if(s.indexOf(p)<0){s.push(p);localStorage.setItem(LS,JSON.stringify(s))}}catch(e){}}
  function path(){return location.pathname.replace(/\.html$/,'').replace(/\/$/,'')||'/'}
  function boot(){
    var body=d.querySelector('.seo-body'),P=path(),idx=-1;
    ORDER.forEach(function(o,i){if(o[0]===P)idx=i});
    /* 1. Article précédent / suivant */
    if(idx>-1&&body&&!d.querySelector('.ez-pn')){var nav=d.createElement('nav');nav.className='ez-pn';nav.setAttribute('aria-label','Articles précédent et suivant');
      var prev=ORDER[idx+1],next=ORDER[idx-1],h='';
      if(prev)h+='<a class="ez-pn-prev" rel="prev" href="'+prev[0]+'"><span>← Article précédent</span><strong>'+prev[1]+'</strong></a>';
      if(next)h+='<a class="ez-pn-next" rel="next" href="'+next[0]+'"><span>Article suivant →</span><strong>'+next[1]+'</strong></a>';
      nav.innerHTML=h;body.appendChild(nav);
      /* 2. Clavier ← → */
      d.addEventListener('keydown',function(e){var t=e.target;if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))))return;if(d.querySelector('.ez-pal.is-on,.ez-zoom'))return;
        if(e.key==='ArrowLeft'&&prev)location.href=prev[0];else if(e.key==='ArrowRight'&&next)location.href=next[0]})}
    /* 3. Fizarana mamirapiratra rehefa tsindriana ny sommaire */
    function flash(){var id=decodeURIComponent(location.hash.slice(1));if(!id)return;var t=d.getElementById(id);if(!t||low())return;t.classList.remove('ez-flash');void t.offsetWidth;t.classList.add('ez-flash')}
    addEventListener('hashchange',flash);if(location.hash)setTimeout(flash,300);
    /* 4. Lohateny kely ao amin'ny header */
    var h1=d.querySelector('.seo-hero h1'),top=d.querySelector('.seo-top');
    if(h1&&top&&idx>-1&&'IntersectionObserver'in window&&!top.querySelector('.ez-mini')){var mt=d.createElement('span');mt.className='ez-mini';mt.setAttribute('aria-hidden','true');mt.textContent=h1.textContent;mt.addEventListener('click',function(){scrollTo({top:0,behavior:low()?'auto':'smooth'})});
      var logo=top.firstElementChild;top.insertBefore(mt,logo?logo.nextSibling:null);
      new IntersectionObserver(function(es){mt.classList.toggle('is-on',!es[0].isIntersecting)}).observe(h1)}
    /* 5. Marque « Lu » */
    if(idx>-1&&body){var done=false,chk=function(){if(done)return;var r=body.getBoundingClientRect();if(r.bottom<innerHeight*1.15){done=true;markRead(P);removeEventListener('scroll',chk)}};addEventListener('scroll',chk,{passive:true})}
    var rs=readSet();if(rs.length)d.querySelectorAll('a.article-card[href],a.home-article[href]').forEach(function(a){var h=a.getAttribute('href').replace(/\/$/,'');if(rs.indexOf(h)>-1&&!a.querySelector('.ez-read')){var b=d.createElement('span');b.className='ez-read';b.textContent='Lu ✓';b.setAttribute('aria-label','Déjà lu');a.appendChild(b)}});
    /* 6. Faribolana fandrosoana amin'ny bokotra ↑ */
    var tt=d.querySelector('.seo-totop');if(tt&&!tt.querySelector('.ez-ring')){tt.insertAdjacentHTML('beforeend','<svg class="ez-ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/></svg>');var c=tt.querySelector('.ez-ring circle'),L=2*Math.PI*22,tk=0;c.style.strokeDasharray=L;
      var u=function(){if(tk)return;tk=1;requestAnimationFrame(function(){tk=0;var m=root.scrollHeight-innerHeight,p=m>0?Math.min(1,scrollY/m):0;c.style.strokeDashoffset=L*(1-p)})};addEventListener('scroll',u,{passive:true});u()}
    /* Rohy mankany amin'ny lahatsoratra FIRAISANA */
    if(P==='/projets/firaisana'&&body&&!body.querySelector('a[href="/articles/firaisana-reseau-social-malagasy"]')){var pp=d.createElement('p');pp.className='ez-added';pp.innerHTML='À lire : <a href="/articles/firaisana-reseau-social-malagasy">FIRAISANA : un réseau social pensé pour les Malagasy</a>';body.appendChild(pp)}
  }
  function whenReady(){var n=0;(function w(){if(root.hasAttribute('data-static')||!window.$_TSR||n++>60){setTimeout(boot,180)}else setTimeout(w,100)})()}
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',whenReady);else whenReady();
})();

/* Fanatsarana 2 janv. 2027 (andiany 2) — Écouter l'article */
(function(){
  var d=document,root=d.documentElement;
  function boot(){
    var body=d.querySelector('.seo-body'),meta=d.querySelector('.article-meta');
    if(!body||!meta||!('speechSynthesis'in window)||d.querySelector('.ez-listen'))return;
    var b=d.createElement('button');b.type='button';b.className='ez-listen';b.setAttribute('aria-pressed','false');b.innerHTML='<span aria-hidden="true">🔊</span> Écouter l\'article';
    meta.appendChild(b);var on=false,ss=window.speechSynthesis;
    function stop(){ss.cancel();on=false;b.setAttribute('aria-pressed','false');b.classList.remove('is-on');b.innerHTML='<span aria-hidden="true">🔊</span> Écouter l\'article'}
    b.addEventListener('click',function(){if(on){stop();return}
      var parts=[];var h1=d.querySelector('.seo-hero h1');if(h1)parts.push(h1.textContent);
      body.querySelectorAll(':scope > h2, :scope > p:not(.article-meta), :scope > ul:not(.article-tags) > li, :scope > ol > li').forEach(function(el){var t=el.textContent.replace(/#$/,'').trim();if(t)parts.push(t)});
      ss.cancel();var voices=ss.getVoices(),fr=voices.filter(function(v){return /^fr/i.test(v.lang)})[0];
      parts.forEach(function(t,i){var u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';if(fr)u.voice=fr;u.rate=1;if(i===parts.length-1)u.onend=stop;ss.speak(u)});
      on=true;b.setAttribute('aria-pressed','true');b.classList.add('is-on');b.innerHTML='<span aria-hidden="true">■</span> Arrêter la lecture'});
    addEventListener('pagehide',function(){ss.cancel()});
  }
  function whenReady(){var n=0;(function w(){if(root.hasAttribute('data-static')||!window.$_TSR||n++>60){setTimeout(boot,200)}else setTimeout(w,100)})()}
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',whenReady);else whenReady();
})();

  }
  var t0=Date.now();(function w(){if(hydrated()||Date.now()-t0>6000){requestAnimationFrame(function(){setTimeout(run,60)})}else setTimeout(w,50)})();
})();
