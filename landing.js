import './desktop-install.mjs';

const canvasControlsToggle=document.getElementById('canvasControlsToggle');
const canvasHud=canvasControlsToggle.parentElement;
canvasControlsToggle.addEventListener('click',()=>{
 const hidden=canvasHud.classList.toggle('canvas-controls-hidden');
 canvasControlsToggle.setAttribute('aria-pressed',String(hidden));
 canvasControlsToggle.textContent=hidden?'Show canvas controls':'Hide canvas controls';
});
canvasControlsToggle.disabled=false;

const studioHash='#studio';
function route(){
 const open=location.hash===studioHash||location.hash.startsWith(studioHash+'?circuit=');
 document.documentElement.dataset.route=open?'studio':'landing';
 if(open){
   if(!document.querySelector('script[data-studio-entry]')){
     const entry=document.createElement('script');
     entry.type='module';entry.src='./editor.js?v=609';entry.dataset.studioEntry='';
     document.head.append(entry);
   }else{
     dispatchEvent(new Event('resize'));
   }
 }
}
addEventListener('hashchange',route);
route();
const motion=document.getElementById('hero-motion');
motion.addEventListener('click',()=>{
 const hero=motion.closest('.landing-hero');
 const paused=hero.dataset.paused!=='true';
 hero.dataset.paused=String(paused);
 motion.setAttribute('aria-pressed',String(paused));
 motion.textContent=paused?'Play animation':'Pause animation';
});
