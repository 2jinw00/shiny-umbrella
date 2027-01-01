const root=document.documentElement,btn=document.getElementById('lang');
function setLang(l){root.dataset.lang=l;root.lang=l;btn.textContent=l==='ko'?'EN':'한국어';btn.setAttribute('aria-label',l==='ko'?'Switch to English':'한국어로 보기');try{localStorage.setItem('lang',l)}catch(e){}}
let saved;try{saved=localStorage.getItem('lang')}catch(e){}
setLang(saved==='ko'||saved==='en'?saved:(navigator.language||'').startsWith('ko')?'ko':'en');
btn.onclick=()=>setLang(root.dataset.lang==='ko'?'en':'ko');
// 링크로 이동하면 접혀 있던 항목을 펼칩니다.
function reveal(h){const el=h.length>1&&document.getElementById(h.slice(1));if(!el)return;const d=el.closest('details')||(el.tagName==='H2'&&el.nextElementSibling);if(d&&d.tagName==='DETAILS')d.open=true;el.scrollIntoView()}
addEventListener('hashchange',()=>reveal(location.hash));reveal(location.hash);

// 색 조합 고르기
(function(){
  const P=window.PAL;if(!P)return;
  const tools=document.querySelector('.tools'),wrap=document.createElement('div');wrap.style.position='relative';
  const dot=p=>`<span class="dot" style="--p:${p[0]};--b:${p[1]};--a:${p[2]}"></span>`;
  wrap.innerHTML=`<button class="pal-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Color palette"></button><div class="pal-panel" hidden><div class="pal-head"><span>Color · ${P.length}</span><button type="button" class="shuffle">Shuffle</button></div><div class="pal-grid">${P.map((p,i)=>`<button type="button" data-i="${i}" aria-label="Palette ${i+1}" aria-pressed="false">${dot(p)}</button>`).join('')}</div></div>`;
  tools.prepend(wrap);
  const btn=wrap.querySelector('.pal-btn'),panel=wrap.querySelector('.pal-panel');
  function apply(i){const p=P[i],s=root.style;s.setProperty('--paper',p[0]);s.setProperty('--ink',p[1]);s.setProperty('--hot',p[2]);root.dataset.pal=i;try{sessionStorage.setItem('pal',i)}catch(e){}
    btn.innerHTML=dot(p);panel.querySelectorAll('[data-i]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.i==i))}
  apply(+root.dataset.pal||0);
  const open=o=>{panel.hidden=!o;btn.setAttribute('aria-expanded',o)};
  btn.onclick=e=>{e.stopPropagation();open(panel.hidden)};
  panel.onclick=e=>{e.stopPropagation();const b=e.target.closest('[data-i]');if(b)apply(+b.dataset.i);
    if(e.target.closest('.shuffle')){let n;do{n=Math.floor(Math.random()*P.length)}while(n==root.dataset.pal);apply(n)}};
  document.addEventListener('click',()=>open(false));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){open(false);btn.focus()}});
})();
