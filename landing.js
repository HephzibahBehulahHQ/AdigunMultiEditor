const studioHash='#studio';
function route(){
 const open=location.hash===studioHash;
 document.documentElement.dataset.route=open?'studio':'landing';
 if(open){
   if(!document.querySelector('script[data-studio-entry]')){
     const entry=document.createElement('script');
     entry.type='module';entry.src='./editor.js?v=434';entry.dataset.studioEntry='';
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
