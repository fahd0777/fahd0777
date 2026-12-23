// Service worker, install prompt (Android) and Add to Home Screen hint (iOS)
{
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
let off=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;try{off||=localStorage.getItem('pwa-dismissed')=='1'}catch{}
if(!off){
 const en=()=>document.documentElement.lang=='en',ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1);let ask=null;
 const p=document.createElement('div');p.id='pill';p.setAttribute('role','dialog');document.body.append(p);
 const close=()=>{p.classList.remove('show');try{localStorage.setItem('pwa-dismissed','1')}catch{}};
 const show=()=>{p.innerHTML=`<img src="icon-192.png" alt=""><span>${ios?(en()?'To install: tap Share, then “Add to Home Screen”':'للتثبيت: دوس على زرار المشاركة ثم «إضافة إلى الشاشة الرئيسية»'):(en()?'Install the app on your phone':'ثبّت التطبيق على موبايلك')}</span>${ios?'':`<button class="btn">${en()?'Install':'تثبيت'}</button>`}<button class="x" aria-label="Close">×</button>`;p.classList.add('show');p.querySelector('.x').onclick=close;const b=p.querySelector('.btn');if(b)b.onclick=async()=>{ask?.prompt();try{await ask?.userChoice}catch{}close()}};
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;setTimeout(show,6000)});addEventListener('appinstalled',close);if(ios)setTimeout(show,8000);
}
}
