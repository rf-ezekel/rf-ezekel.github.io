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
