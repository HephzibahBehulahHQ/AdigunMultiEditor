import {connectNativeWorkspace} from './native-workspace-bridge.mjs?v=0b988f8deacaf095';
import {accountEnabled} from './online-account.mjs?v=2f4b45dcab5d263c';
const enabled=accountEnabled()&&document.querySelector('meta[name=multieditor-verified-workspaces]')?.content==='enabled';
if(enabled&&!new URL(location.href).searchParams.has('hb-workspace')){const link=document.createElement('link');link.rel='stylesheet';link.href='./native-account-view.css?v=0b988f8deacaf095';document.head.append(link);const {mountAccountWorkspaceShell}=await import('./native-workspace-host.mjs?v=0b988f8deacaf095');mountAccountWorkspaceShell();}
else if(!enabled||!connectNativeWorkspace()){const {mountNativeLanding}=await import('./native-landing.mjs?v=cad709012c809d1d');mountNativeLanding({loadEditor:()=>import('./editor.js?v=bebb506b7cb96a78')});}
