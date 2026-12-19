(()=>{
const base=new URL('.',document.currentScript.src);
if('serviceWorker' in navigator)navigator.serviceWorker.register(new URL('sw.js',base)).catch(()=>{});
const b=document.getElementById('install');let dp;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;if(b)b.hidden=false});
addEventListener('appinstalled',()=>{if(b)b.hidden=true});
if(b)b.onclick=async()=>{if(!dp)return;dp.prompt();await dp.userChoice;dp=null;b.hidden=true};
})();
