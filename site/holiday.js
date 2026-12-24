/* Casey's Site, holiday layer 2026.
   A small glass banner with the elasticStage code, and snow that settles on top of the track list and stays there.
   Both end by themselves on the dates below. To take it out earlier: delete this file and its one line at the end of index.html. */
(()=>{
const CODE='XMAS26',
      VINYL='',                              /* page of the album on elasticStage. The banner stays away until this is filled in */
      BANNER_ENDS=Date.UTC(2027,0,1),        /* the code works through December 31, 2026 */
      SNOW_ENDS=Date.UTC(2027,0,3),
      KEY='casey-xmas26',
      FAST=+(document.currentScript&&document.currentScript.dataset.fast)||1;   /* data-fast="4" on the script line: quicker snow, for a look */
const d=document,root=d.documentElement,main=d.querySelector('.main'),list=d.querySelector('#orig'),now=Date.now(),
      still=matchMedia('(prefers-reduced-motion:reduce)').matches,
      el=(tag,cls,html)=>{const n=d.createElement(tag);if(cls)n.className=cls;if(html)n.innerHTML=html;return n},
      icon=(p,n)=>`<svg class="i ${n||''}" viewBox="0 0 256 256" aria-hidden="true"><path d="${p}"/></svg>`;
if(!main||!list||now>SNOW_ENDS)return;

const css=el('style');css.textContent=`
.main{isolation:isolate}
.xm{position:sticky;z-index:20;top:calc(.6rem + env(safe-area-inset-top,0px));display:flex;align-items:center;gap:.7rem;width:max-content;max-width:calc(100% - 1.5rem);height:0;margin:0 auto;padding:0 .3rem 0 1.15rem;border-radius:1.5rem;overflow:hidden;opacity:0;visibility:hidden;translate:0 -.75rem;
  background:linear-gradient(#ffffff26,#ffffff0d),#1c1c1e66;-webkit-backdrop-filter:blur(.5rem) saturate(1.7);backdrop-filter:blur(.5rem) saturate(1.7);box-shadow:0 .5rem 1.5rem #00000059,inset 0 0 0 1px #ffffff29,inset 0 1px 0 #ffffff4d;
  font:500 .9375rem/1 Poppins,Inter,-apple-system,"Segoe UI",sans-serif;letter-spacing:-.005em;color:#fff;white-space:nowrap;
  transition:height .55s var(--ease),margin .55s var(--ease),opacity .4s,translate .55s var(--ease),visibility 0s .55s}
.xm.on{height:2.75rem;margin-top:.7rem;opacity:1;visibility:visible;translate:0 0;transition-delay:0s}
.xm .i{fill:var(--acc)}
.xm a{display:inline-flex;align-items:center;gap:.3rem}.xm a .i{font-size:.8em}
.xc{position:relative;display:grid;grid-template-columns:auto auto;align-items:center;gap:.45rem;height:2rem;padding:0 .8rem 0 .95rem;border-radius:1rem;background:#ffffff24;font:600 .9375rem/1 Poppins,Inter,sans-serif;letter-spacing:.05em;color:#fff;transition:background .25s}
.xc .i{grid-area:1/2;font-size:1.05em;transition:opacity .2s,scale .3s var(--ease)}.xc .ok{opacity:0;scale:.4}
.xc.did .cp{opacity:0;scale:.4}.xc.did .ok{opacity:1;scale:1}
.xx{position:relative;display:grid;place-items:center;width:2rem;height:2rem;margin-left:-.35rem;border-radius:50%;color:#fff}
.xx .i{fill:currentColor;font-size:.8125rem}
.xc::before,.xx::before{content:"";position:absolute;inset:-.5rem -.15rem}
.air,.drift{position:absolute;z-index:-1;left:0;pointer-events:none}
.air{top:0;opacity:0;transition:opacity 2.5s}.air.on{opacity:1}
.drift{bottom:100%}
@media(hover:hover){.xc:hover{background:#ffffff3d}.xx:hover .i{fill:var(--acc)}}
@media(min-width:760px){.xm{top:1rem}.xm.on{margin-top:1rem}}
@media(prefers-reduced-motion:reduce){.xm{transition:none!important}}`;
d.head.append(css);

/* ---------- banner ---------- */
let shut=false;try{shut=localStorage.getItem(KEY)==='shut'}catch(e){}
if(!shut&&now<BANNER_ENDS&&(VINYL||FAST>1)){
  const f=el('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Poppins:wght@500;600&display=swap';d.head.append(f);
  const say="Up to 15% off Casey's vinyl",out=icon('M204,64V168a12,12,0,0,1-24,0V93L72.49,200.49a12,12,0,0,1-17-17L163,76H88a12,12,0,0,1,0-24H192A12,12,0,0,1,204,64Z'),
        link=t=>VINYL?`<a href="${VINYL}" target="_blank" rel="noopener">${t}${out}</a>`:t;
  const x=el('div','xm',`<span class="xt" aria-live="polite">${link(say)}</span>
    <button class="xc" aria-label="Copy the code ${CODE}"><span>${CODE}</span>${icon('M216,28H88A12,12,0,0,0,76,40V76H40A12,12,0,0,0,28,88V216a12,12,0,0,0,12,12H168a12,12,0,0,0,12-12V180h36a12,12,0,0,0,12-12V40A12,12,0,0,0,216,28ZM156,204H52V100H156Zm48-48H180V88a12,12,0,0,0-12-12H100V52H204Z','cp')}${icon('M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z','ok')}</button>
    <button class="xx" aria-label="Close">${icon('M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z')}</button>`);
  x.setAttribute('role','region');x.setAttribute('aria-label','Holiday offer');main.prepend(x);
  const [t,c,q]=x.children;let back;
  const did=()=>{c.classList.add('did');t.innerHTML=VINYL?link('Copied. Get the vinyl'):'Copied. Paste it at checkout';clearTimeout(back);back=setTimeout(()=>{c.classList.remove('did');t.innerHTML=link(say)},VINYL?9000:4000)};
  const old=()=>{const a=el('textarea');a.value=CODE;a.readOnly=true;a.style.cssText='position:fixed;top:0;left:0;opacity:0';d.body.append(a);a.select();let ok=false;try{ok=d.execCommand('copy')}catch(e){}a.remove();if(ok)did()};
  c.onclick=()=>{if(navigator.clipboard&&isSecureContext)navigator.clipboard.writeText(CODE).then(did,old);else old()};
  q.onclick=()=>{x.classList.remove('on');x.inert=true;try{localStorage.setItem(KEY,'shut')}catch(e){}};
  setTimeout(()=>x.classList.add('on'),still?0:900);
}

/* ---------- snow ----------
   Every flake falls once, lands on the list and becomes part of the drift. The drift slides off where it gets too steep,
   like real snow. When it is full, or after four minutes, the sky is empty and nothing runs any more. */
const air=el('canvas','air'),drift=el('canvas','drift'),A=air.getContext('2d'),D=drift.getContext('2d'),rnd=Math.random,TAU=Math.PI*2,BIN=2;
air.setAttribute('aria-hidden','true');drift.setAttribute('aria-hidden','true');
let W=0,G=0,k=1,H=0,dpr=1,x0=0,x1=0,n=0,h=null,full=1,rate=0,sky=[],clock=0,last=0,raf=0,seen=true,due=0,paint=0,done=false,img=null,star=null,dot=null;
const grain=Float32Array.from({length:65521},rnd);
const w=[1,2,3].map(()=>rnd()*TAU),g=[1,2].map(()=>rnd()*TAU);
const gain=x=>1+.24*Math.sin(x/(68*k)+g[0])+.14*Math.sin(x/(27*k)+g[1]);
function size(){
  const rem=parseFloat(getComputedStyle(root).fontSize),m=main.getBoundingClientRect(),l=list.getBoundingClientRect(),pad=parseFloat(getComputedStyle(list).paddingLeft),nw=Math.round(m.width),ng=Math.round(l.top-m.top);
  if(nw===W&&Math.abs(ng-G)<2)return;
  const wide=nw!==W;W=nw;G=ng;k=rem/12;dpr=Math.min(devicePixelRatio||1,2);x0=pad;x1=innerWidth<760?W+20:W-pad;H=Math.ceil(2.6*rem);full=1.2*rem;
  air.width=W*dpr;air.height=Math.max(1,G)*dpr;air.style.width=W+'px';air.style.height=G+'px';A.setTransform(dpr,0,0,dpr,0,0);
  if(wide){
    const was=h,wn=n;n=Math.ceil((x1-x0)/BIN);h=new Float32Array(n);if(was)for(let j=0;j<n;j++)h[j]=was[Math.min(wn-1,Math.round(j*wn/n))];
    drift.width=W*dpr;drift.height=H*dpr;drift.style.width=W+'px';drift.style.height=H+'px';
    img=D.createImageData(drift.width,drift.height);
    rate=Math.max(2.2,W/390*2.7);sprites();
  }
  show();
}
/* one soft dot and one six-armed crystal, drawn once */
function sprites(){
  const make=(s,f)=>{const c=el('canvas');c.width=c.height=s;f(c.getContext('2d'),s/2);return c};
  dot=make(32,(c,r)=>{const q=c.createRadialGradient(r,r,0,r,r,r);q.addColorStop(0,'#fff');q.addColorStop(.45,'#ffffffd9');q.addColorStop(1,'#fff0');c.fillStyle=q;c.fillRect(0,0,32,32)});
  star=make(48,(c,r)=>{c.translate(r,r);c.strokeStyle='#fff';c.lineWidth=2.4;c.lineCap='round';for(let j=0;j<6;j++){c.rotate(TAU/6);c.beginPath();c.moveTo(0,0);c.lineTo(0,-20);c.moveTo(0,-11);c.lineTo(5,-16);c.moveTo(0,-11);c.lineTo(-5,-16);c.stroke()}});
}
const top=x=>{const j=Math.round((x-x0)/BIN);return j<0||j>=n?-1:h[j]};
function flake(y){
  const z=rnd(),big=z>.88;
  sky.push({x:rnd()*(W+60*k)-30*k,y,r:(.6+z*z*1.5)*k,v:(12+z*24)*k,a:.2+z*.42,s:.18+rnd()*.35,p:rnd()*TAU,m:(3+rnd()*8)*k,z,big,q:rnd()*TAU,o:1});
}
function land(x,r){
  const vol=full*(x1-x0)/105/rate*(r*r/(1.32*k*k))*gain(x),s=(3+r*1.8)*k,c=(x-x0)/BIN,q=Math.ceil(s*2.4/BIN);let sum=0;
  for(let j=-q;j<=q;j++)sum+=Math.exp(-((j*BIN)**2)/(2*s*s));
  for(let j=-q;j<=q;j++){const e=Math.round(c)+j;if(e>=0&&e<n)h[e]+=vol/BIN*Math.exp(-((j*BIN)**2)/(2*s*s))/sum}
}
/* too steep slides, fresh bumps sink in, both ends of the list let it fall off */
function settle(){
  const lim=BIN*.5,m=innerWidth<760;let e;
  for(let j=0;j<n-1;j++){e=h[j]-h[j+1];if(e>lim){e=(e-lim)*.3;h[j]-=e;h[j+1]+=e}else if(e<-lim){e=(e+lim)*.3;h[j]-=e;h[j+1]+=e}}
  if(h[0]>lim)h[0]-=(h[0]-lim)*.3;if(!m&&h[n-1]>lim)h[n-1]-=(h[n-1]-lim)*.3;
  let a=h[0];for(let j=1;j<n-1;j++){const c=h[j];h[j]+=(a+h[j+1]-2*c)*.018;a=c}
}
/* the drift, pixel by pixel: brightest just under its surface, a little more on the side that faces the light, with a fine grain */
function show(){
  const P=drift.width,Q=drift.height,m=img.data;m.fill(0);
  for(let i=0;i<P;i++){
    const f=(i/dpr-x0)/BIN,j=Math.floor(f);if(j<0||j>=n-1)continue;
    const s=h[j]+(h[j+1]-h[j])*(f-j);if(s<.1)continue;
    const lit=1+Math.max(-.4,Math.min(.4,(h[Math.min(n-1,j+4)]-h[Math.max(0,j-4)])/(8*BIN)));
    for(let y=Math.max(0,Q-1-Math.ceil(s*dpr)-1);y<Q;y++){
      const deep=s-(Q-y-.5)/dpr;if(deep<-.5)continue;
      const e=Math.max(0,deep)/k,o=(y*P+i)*4;
      m[o]=232;m[o+1]=241;m[o+2]=255;m[o+3]=255*(.055+.15*Math.exp(-e/3.4)+.09*Math.exp(-e/.8))*lit*Math.min(1,deep+.5)*(.84+.32*grain[(y*P+i)%grain.length]);
    }
  }
  D.putImageData(img,0,0);
}
function step(t){
  raf=0;const dt=Math.min(.05,(t-last)/1000||.016)*FAST;last=t;clock+=dt;
  let sum=0;for(let j=0;j<n;j++)sum+=h[j];const fill=sum/n/full,open=!done&&clock<240&&fill<.97;if(!open)done=true;
  if(open){due+=dt*rate*Math.min(1,1.2-fill);while(due>1){due--;flake(-6*k)}}
  const wind=(7*Math.sin(clock*.13+w[0])+4*Math.sin(clock*.31+w[1])+2*Math.sin(clock*.8+w[2]))*k;
  A.clearRect(0,0,W,G);
  for(let i=sky.length;i--;){
    const f=sky[i];if(f.o===1){f.y+=f.v*dt;f.x+=wind*(.35+.65*f.z)*dt}
    const x=f.x+f.m*Math.sin(f.s*clock*TAU+f.p),s=top(x);
    if(f.o===1&&f.y>=G-Math.max(0,s)-f.r*.5){if(s>=0&&x>=x0)land(x,f.r);f.o=.98}
    if(f.o<1){f.o-=dt*2.2;if(f.o<=0){sky.splice(i,1);continue}}
    A.globalAlpha=f.a*f.o;
    if(f.big){const e=f.r*5.2;A.save();A.translate(x,f.y);A.rotate(f.q+clock*.25*(f.p>3?1:-1));A.drawImage(star,-e/2,-e/2,e,e);A.restore()}
    else{const e=f.r*2.6;A.drawImage(dot,x-e/2,f.y-e/2,e,e)}
  }
  A.globalAlpha=1;settle();
  if((paint+=dt)>.12){paint=0;show()}
  if(done&&!sky.length){show();air.remove();return}
  run();
}
function run(){if(!raf&&seen&&!d.hidden&&!(done&&!sky.length))raf=requestAnimationFrame(step)}
function begin(){
  main.prepend(air);list.parentElement.prepend(drift);size();if(!n||G<80)return;
  if(still){for(let j=0;j<n;j++){const x=x0+j*BIN;h[j]=full*.5*gain(x)}for(let j=0;j<400;j++)settle();show();air.remove();return}
  const first=Math.round(rate*G/(24*k)*.45);for(let j=0;j<first;j++)flake(rnd()*G*.8);
  requestAnimationFrame(()=>air.classList.add('on'));last=performance.now();run();
  new IntersectionObserver(e=>{seen=e[0].isIntersecting;last=performance.now();run()}).observe(air);
  d.addEventListener('visibilitychange',()=>{last=performance.now();run()});
  new ResizeObserver(size).observe(main);
}
const go=()=>root.classList.contains('load')?setTimeout(go,200):setTimeout(begin,500);
d.readyState==='complete'?go():addEventListener('load',go);
})();
