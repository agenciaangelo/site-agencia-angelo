{const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),css=getComputedStyle(document.documentElement),BG=css.getPropertyValue('--bg').trim(),AA=css.getPropertyValue('--aa').trim();
/* o A como janela */
const band=[...document.querySelectorAll('#A path')].map(p=>new Path2D(p.getAttribute('d'))),hull=new Path2D('M169 52A105 105 0 0 1 349 52L503.300 310A103 103 0 0 1 415 466H103A103 103 0 0 1 14.700 310Z');
const cv=$('cv'),x=cv.getContext('2d'),wc=[...$('wl').children];let vw=0,vh=0,last=-1;
const draw=()=>{const st=cv.parentNode,w=st.clientWidth,h=st.clientHeight,dp=Math.min(devicePixelRatio||1,2);if(w!==vw||h!==vh){vw=w;vh=h;cv.width=w*dp;cv.height=h*dp;last=-1}
 const run=$('topo').offsetHeight-h,p=run>0?cl(scrollY/run):0;if(p===last)return;last=p;
 const z=cl(p/.62),e=z*z*(3-2*z),mob=w<=820&&h>500;let s0,cx,cy;
 if(mob){const top=$('ht').querySelector('.tx').getBoundingClientRect().height+24,room=Math.max(h-top,150);s0=Math.min(w*.86/518,room*.98/467);if(room<230)s0=Math.max(s0,w*.62/518);cx=w/2;cy=top+Math.max(0,(room-467*s0)/2)+310*s0}
 else{s0=Math.min((h-110)*.84/467,Math.min(w,1290)*.43/518);cx=w-Math.max((w-1240)/2,20)-259*s0;cy=h*.54+77*s0}
 const s1=Math.max((w/2+.3*h)/60,h/2/48)*1.05,s=s0*Math.pow(s1/s0,e),X=cx+(w/2-cx)*e,Y=cy+(h/2-cy)*e;
 x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);
 if(z<1){x.fillStyle=BG;x.fillRect(0,0,cv.width,cv.height);x.setTransform(s*dp,0,0,s*dp,(X-259*s)*dp,(Y-310*s)*dp);x.globalCompositeOperation='destination-out';x.fill(hull);x.globalCompositeOperation='source-over';x.fillStyle=AA;band.forEach(b=>x.fill(b))}
 const t=cl(1-p/.16);$('ht').style.opacity=t;$('ht').style.visibility=t?'visible':'hidden';$('ht').style.transform=`translateY(${-p*220}px)`;const q=cl((p-.62)/.16);$('dk').style.opacity=q*.74;$('en').style.opacity=q;
 wc.forEach((c,i)=>c.style.transform=`translateY(${(i%2?-1:1)*(p-.5)*h*.22}px)`)};
/* cenas */
const N=[...document.querySelectorAll('.pn')],K=[...document.querySelectorAll('.pn article')],T=[...$('sv').children],im=$('lg'),box=im.parentNode;
$('fx').innerHTML='<div>'+'<svg viewBox="-4 -4 526 475"><use href="#A"/></svg>'.repeat(14)+'</div>';
const cena=()=>{draw();if(calm)return;const h=innerHeight;
 N.forEach((n,i)=>{n.style.setProperty('--tp',Math.min(90,h-n.offsetHeight-12)+'px');const x=N[i+1];if(x){const a=cl((h-x.getBoundingClientRect().top)/(h*.8));n.style.transform=a>0?`scale(${1-a*.06})`:''}});
 K.forEach(c=>c.style.setProperty('--d',cl((h*.95-c.getBoundingClientRect().top)/(h*.32)).toFixed(3)));
 const C=$('caso').getBoundingClientRect(),run=C.height-h,p=run>40?cl(-C.top/run):cl((h-C.top)/(h+C.height));im.style.transform=`translateY(${-p*Math.max(0,im.offsetHeight-box.clientHeight)}px)`;
 T.forEach(t=>{const a=cl((h-t.getBoundingClientRect().top)/(h*.42));t.style.transform=a<1?`translateY(${(1-a)*70}px) scale(${.93+a*.07})`:''});
 const F=$('fx').getBoundingClientRect(),z=(h-F.top)/(h+F.height);$('fx').firstChild.style.transform=`translateX(${-z*34-4}vw)`};
let k=0;const run=()=>{if(!k){k=1;requestAnimationFrame(()=>{k=0;cena()})}};addEventListener('scroll',run,{passive:true});addEventListener('resize',run);im.addEventListener('load',run);cena();document.fonts?.ready.then(()=>{last=-1;cena()});
/* menu */
const menu=o=>{$('nv').classList.toggle('on',o);$('mb').setAttribute('aria-expanded',o);$('mb').textContent=o?'✕':'☰';$('mb').setAttribute('aria-label',o?'Fechar menu':'Abrir menu')};$('mb').onclick=()=>menu(!$('nv').classList.contains('on'));$('nv').onclick=()=>menu(false);addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})}