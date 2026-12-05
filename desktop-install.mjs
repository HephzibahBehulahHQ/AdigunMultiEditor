let installPrompt;
addEventListener('beforeinstallprompt',event=>{
 event.preventDefault();
 installPrompt=event;
});
addEventListener('appinstalled',()=>{installPrompt=undefined});

export async function installDesktopApp(){
 if(matchMedia('(display-mode: standalone)').matches)return 'installed';
 if(installPrompt){
   const prompt=installPrompt;
   installPrompt=undefined;
   const result=await prompt.prompt();
   return result.outcome==='accepted'?'installed':'dismissed';
 }
 if(typeof navigator.install==='function'){
   await navigator.install();
   return 'installed';
 }
 return 'browser-menu';
}
