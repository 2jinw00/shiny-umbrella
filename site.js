const root=document.documentElement,btn=document.getElementById('lang');
function setLang(l){root.dataset.lang=l;root.lang=l;btn.textContent=l==='ko'?'EN':'한국어';btn.setAttribute('aria-label',l==='ko'?'Switch to English':'한국어로 보기');try{localStorage.setItem('lang',l)}catch(e){}}
let saved;try{saved=localStorage.getItem('lang')}catch(e){}
setLang(saved==='ko'||saved==='en'?saved:(navigator.language||'').startsWith('ko')?'ko':'en');
btn.onclick=()=>setLang(root.dataset.lang==='ko'?'en':'ko');
// 링크로 이동하면 접혀 있던 항목을 펼칩니다.
function reveal(h){const el=h.length>1&&document.getElementById(h.slice(1));if(!el)return;const d=el.closest('details')||(el.tagName==='H2'&&el.nextElementSibling);if(d&&d.tagName==='DETAILS')d.open=true;el.scrollIntoView()}
addEventListener('hashchange',()=>reveal(location.hash));reveal(location.hash);
// 첫 화면의 색 막대
const keys=document.getElementById('keys');
if(keys){
const names=['C4', 'C♯4', 'D4', 'D♯4', 'E4', 'F4', 'F♯4', 'G4', 'G♯4', 'A4', 'A♯4', 'B4', 'C5'],out=document.getElementById('out');
let ctx,last=null,down=false;
function play(b){
  if(!b||b===last)return;last=b;const i=+b.dataset.i;
  keys.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));b.classList.add('on');
  root.style.setProperty('--h',i*30%360);out.textContent=i*30+'° '+names[i];
  ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();ctx.resume();
  const t=ctx.currentTime,g=ctx.createGain();
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.04);g.gain.exponentialRampToValueAtTime(.0001,t+1.1);g.connect(ctx.destination);
  [[1,1],[2,.22],[3,.07]].forEach(([m,a])=>{const o=ctx.createOscillator(),v=ctx.createGain();o.frequency.value=261.6256*2**(i/12)*m;v.gain.value=a;o.connect(v).connect(g);o.start(t);o.stop(t+1.15)});
}
const at=e=>{const r=keys.getBoundingClientRect();return keys.children[Math.min(12,Math.max(0,Math.floor((e.clientX-r.left)/r.width*13)))]};
keys.addEventListener('pointerdown',e=>{down=true;last=null;play(at(e))});
addEventListener('pointermove',e=>{if(down)play(at(e))});
['pointerup','pointercancel'].forEach(n=>addEventListener(n,()=>down=false));
keys.addEventListener('click',e=>{if(e.detail===0){last=null;play(e.target.closest('button'))}});
}
