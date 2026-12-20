import './public-preference-bootstrap.mjs?v=2801d37320579bf7';
import {connectNativeWorkspace} from './native-workspace-bridge.mjs?v=424384adc1aea679';
import {accountEnabled} from './online-account.mjs?v=2f4b45dcab5d263c';
const enabled=accountEnabled()&&document.querySelector('meta[name=multieditor-verified-workspaces]')?.content==='enabled';
if(enabled&&!new URL(location.href).searchParams.has('hb-workspace')){const link=document.createElement('link');link.rel='stylesheet';link.href='./native-account-view.css?v=b9389abe0ce33fc6';document.head.append(link);const {mountAccountWorkspaceShell}=await import('./native-workspace-host.mjs?v=89148636b22874da');mountAccountWorkspaceShell();}
else if(!enabled||!connectNativeWorkspace()){const {mountNativeLanding}=await import('./native-landing.mjs?v=7e1d343a851cf16c');mountNativeLanding({loadEditor:()=>import('./editor.js?v=79bccde6a0f85aec')});}
