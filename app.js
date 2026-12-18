const install = document.querySelector('#install');
const hint = document.querySelector('#hint');
let promptEvent;
if (!matchMedia('(display-mode: standalone)').matches) hint.hidden = false;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  promptEvent = e;
  install.hidden = false;
  hint.hidden = true;
});
window.addEventListener('appinstalled', () => { install.hidden = true; hint.hidden = true; });
install.addEventListener('click', async () => {
  if (!promptEvent) return;
  const e = promptEvent;
  promptEvent = null;
  install.hidden = true;
  await e.prompt();
  const choice = await e.userChoice;
  if (choice.outcome !== 'accepted') hint.hidden = false;
});
document.querySelectorAll('.dates a').forEach(a => a.addEventListener('click', () => {
  document.querySelector('.dates [aria-current]')?.removeAttribute('aria-current');
  a.setAttribute('aria-current','location');
}));
document.querySelectorAll('.photo img').forEach(im => im.addEventListener('error', () => { im.hidden = true; }));
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('./sw.js').catch(() => {});

const share=document.querySelector('#share');const shared=document.querySelector('#shared');
if(share)share.addEventListener('click',async()=>{
 const url=new URL(location.pathname,location.origin).href;
 try{
  if(navigator.share){await navigator.share({title:'江南八日｜南京 · 上海 · 苏州',url});return;}
  await navigator.clipboard.writeText(url);
  shared.textContent='链接已复制，可以发给旅伴。';shared.hidden=false;
 }catch(e){if(e.name!=='AbortError'){shared.textContent='请复制浏览器地址栏中的链接。';shared.hidden=false;}}
});

const backTop = document.getElementById('back-top');
if (backTop) {
  const updateBackTop = () => { backTop.hidden = window.scrollY < 340; };
  window.addEventListener('scroll', updateBackTop, { passive: true });
  window.addEventListener('pageshow', updateBackTop);
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    document.getElementById('page-top').focus({ preventScroll: true });
  });
  updateBackTop();
}
