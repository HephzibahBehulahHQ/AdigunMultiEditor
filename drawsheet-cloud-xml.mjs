import {azureFamilies} from './drawsheet-azure.mjs';
import {microsoftCaeFamilies} from './drawsheet-microsoft-cae.mjs';

const azureFolders={
 identity:'identity',integration:'integration',intune:'intune',iot:'iot',
 'management-governance':'management_governance',migrate:'migrate','mixed-reality':'mixed_reality',
 mobile:'app_services',monitor:'monitor',networking:'networking','power-platform':'power_platform'
};
const azureOverrides={
 identity:{Azure_AD_Roles_and_Administrators:'intune',API_Proxy:'other'},
 integration:{API_Connections:'devops',Data_Factory:'databases',Azure_Stack_Edge:'storage',
   'Logic_Apps (2)':'internet_of_things',Power_Platform:'analytics',Data_Box_Edge:'storage',StorSimple_Device_Managers:'storage'},
 iot:{Azure_Cosmos_DB:'databases',Azure_Stack_Edge:'storage',Event_Grid_Domains:'integration',
   Event_Hub_Clusters:'analytics',Logic_Apps:'internet_of_things',Machine_Learning_Studio_Classic_Web_Services:'ai_machine_learning',
   Machine_Learning_Studio_Web_Service_Plans:'ai_machine_learning',Machine_Learning_Studio_Workspaces:'ai_machine_learning',
   Azure_Stack:'azure_stack',Time_Series_Insights_Access_Policies:'internet_of_things'},
 'management-governance':{Intune_Trends:'other'},
 migrate:{Azure_Database_Migration_Services:'databases',Azure_Stack_Edge:'storage'},
 mobile:{Power_Platform:'analytics'},
 monitor:{Activity_Log:'management_governance',Application_Insights:'devops',Change_Analysis:'devops',
   Diagnostics_Settings:'management_governance',Log_Analytics_Workspaces:'analytics',Metrics:'management_governance',
   Monitor:'management_governance',Network_Watcher:'networking',Scale:'general',Azure_Workbooks:'analytics'},
 networking:{Connected_Cache:'other'}
};
export const cloudXmlShapes=new Map();
const markers=new Map(),assets=new Map(),vectorShapes=new Map();
for(const [group,namespace,families] of [['Azure','azure',azureFamilies],['CAE','cae',microsoftCaeFamilies]]){
 for(const {slug,name,rows} of families)for(const [key,,,,,width,height,ports] of rows){
   const type='drawsheet:'+namespace+'-'+slug+':'+key;
   const marker=group+' / '+name+': '+key,assetKey=key.replace(/ \(\d+\)$/u,'');
   const folder=namespace==='azure'?(azureOverrides[slug]?.[key]??azureFolders[slug]):undefined;
   const asset=folder?'img/lib/azure2/'+folder+'/'+assetKey+'.svg':undefined;
   const shape=namespace==='cae'&&assetKey.startsWith('mxgraph.mscae.')?assetKey:undefined;
   const entry={type,marker,width,height,ports,asset,shape};
   cloudXmlShapes.set(type,entry);
   markers.set(marker,entry);
   if(asset){
     const assetId=asset.toLowerCase();
     if(!assets.has(assetId))assets.set(assetId,[]);
     assets.get(assetId).push(entry);
   }
   if(shape&&!vectorShapes.has(shape))vectorShapes.set(shape,entry);
 }
}

export function matchCloudXmlShape(style,shape,width,height){
 const marked=markers.get(style.get('adigunStencil'));
 if(marked)return marked;
 if(shape==='image'){
   const options=assets.get(style.get('image')?.toLowerCase());
   return options?.find(item=>item.width===width&&item.height===height)??options?.[0];
 }
 return vectorShapes.get(shape);
}
