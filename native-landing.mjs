import {workspaceBridge,mountNativeWorkspaceControls} from './native-workspace-bridge.mjs?v=424384adc1aea679';
import './landing-controls.mjs?v=5b85d7633814707e';
import './desktop-install.mjs';
import {mountCinematic} from './cinematic-landing.mjs';
export function mountNativeLanding({loadEditor}){
if(typeof loadEditor!=='function')throw Error('NATIVE_EDITOR_LOADER_REQUIRED');

const canvasControlsToggle=document.getElementById('canvasControlsToggle');
const canvasHud=canvasControlsToggle.parentElement;
canvasControlsToggle.addEventListener('click',()=>{
 const hidden=canvasHud.classList.toggle('canvas-controls-hidden');
 canvasControlsToggle.setAttribute('aria-pressed',String(hidden));
 canvasControlsToggle.textContent=hidden?'Show canvas controls':'Hide canvas controls';
});
canvasControlsToggle.disabled=false;

const studioHash='#studio';
let studioRequested=false;
function showStudioLoadError(error){
 console.error('Studio failed to start',error);
 const notice=document.getElementById('notice'),retry=document.createElement('button');
 retry.type='button';retry.textContent='Retry Studio';
 retry.onclick=()=>location.reload();
 notice.classList.add('glass');
 notice.replaceChildren('Studio could not load. ',retry);
 notice.hidden=false;
}
function route(){
 const open=location.hash===studioHash||location.hash.startsWith(studioHash+'?circuit=');
 document.documentElement.dataset.route=open?'studio':'landing';
 if(!open)return;
 if(workspaceBridge()&&!workspaceBridge().access().allowed)return;
 if(studioRequested){dispatchEvent(new Event('resize'));return}
 studioRequested=true;
 loadEditor().catch(showStudioLoadError);
}
addEventListener('hashchange',route);
route();

mountCinematic();

mountNativeWorkspaceControls();
workspaceBridge()?.subscribe(access=>{if(access.allowed&&!studioRequested)route();});
}
