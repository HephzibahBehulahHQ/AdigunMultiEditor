import {connectNativeWorkspace} from './native-workspace-bridge.mjs?v=7e92f26e97a2b8b6';
import {accountEnabled} from './online-account.mjs?v=2f4b45dcab5d263c';
const enabled=accountEnabled()&&document.querySelector('meta[name=multieditor-verified-workspaces]')?.content==='enabled';
if(enabled&&!new URL(location.href).searchParams.has('hb-workspace')){const link=document.createElement('link');link.rel='stylesheet';link.href='./native-account-view.css?v=7e92f26e97a2b8b6';document.head.append(link);const {mountAccountWorkspaceShell}=await import('./native-workspace-host.mjs?v=7e92f26e97a2b8b6');mountAccountWorkspaceShell();}
else if(!enabled||!connectNativeWorkspace()){const {mountNativeLanding}=await import('./native-landing.mjs?v=4d3d9f8a461a2a07');mountNativeLanding({loadEditor:()=>import('./editor.js?v=392e62833472f41c')});}
