import {openNamedProjectSave} from './named-project-save.mjs?v=424384adc1aea679';
import {saveNativeProjectFile} from './native-project-file.mjs?v=424384adc1aea679';
import {workspaceBridge,projectStorage,mountNativeWorkspaceControls,awaitNativeStudioAccess} from './native-workspace-bridge.mjs?v=424384adc1aea679';
import {mountCircuitCopilot} from './circuit-copilot.mjs';
import {mountOnlineAccount} from './online-account.mjs?v=2f4b45dcab5d263c';
import {mountStudioTrial} from './studio-trial.mjs?v=05857ab68b034cd9';
import {processBarType,processStepType,processStepOffsets} from './drawsheet-process-bar.mjs';
import {assignContainer,containerMembers,isContainer,orderedContainers} from './drawsheet-containers.mjs?v=3';
import {autosizeTextType,autosizeTextLayout,linkAnnotationType,defaultLinkUrl,linkAnnotationUrl} from './drawsheet-general-shapes.mjs?v=15';
import {csvTableType,sqlTableType} from './drawsheet-misc-tables.mjs?v=3';
import {linkRailPath} from './drawsheet-link-connector.mjs';
import {taperedArrowPath} from './drawsheet-tapered-arrow.mjs';
import {drawsheetElbows} from './drawsheet-elbows.mjs';
import {aws18Arrows} from './drawsheet-aws18-arrows.mjs';
import {ibmConnectors} from './drawsheet-ibm-connectors.mjs';
import {cumulusConnectors} from './drawsheet-cumulus.mjs?v=2';
import {sysmlNoteConnectors} from './drawsheet-sysml.mjs';
import {veeamConnectors} from './drawsheet-veeam-connectors.mjs';
import {googleCloudPaths} from './drawsheet-google-cloud-paths.mjs';
import {bpmnConnectors} from './drawsheet-bpmn-connectors.mjs';
import {archimateRelationships} from './drawsheet-archimate-relationships.mjs';
import {createLibraryGroups} from './catalog-template.mjs?v=43';
import {solveDC,solveAcSweep,solveRcTransient,solveRlcTransient,isDcSource,dcSimulationSupport,evaluateControl,evaluateSensors,evaluateMotors,evaluateOverloadCurrents,createThermalRun,advanceThermalRun,scanSafetyReset,formatOnboardAnalogInputs} from './simulation.mjs?v=436d73303864476d';
import {linkedSimulationCircuit} from './linked-simulation.mjs?v=436d73303864476d';
import {readSpsElectricalProject} from './sps-project-import.mjs?v=459a097c814bd0e9';
import {solveOhmsLaw} from './powerlab-ohms-law.mjs';
import {readSimulatorSchematic} from './simulator-project-import.mjs?v=27690ddeadea46df';
import {panelDrawing} from './electrocad-panel.mjs?v=1';
import {menus} from './menus.mjs?v=20';
import {readGliffy,readGliffyFile} from './gliffy-import.mjs?v=2';
import {readVisioFile} from './visio-import.mjs';
import {readLucidFile} from './lucid-import.mjs';
import {readAutoCadProject} from './autocad-project-import.mjs?v=3';
import {componentInventory,inventoryCsv} from './component-bom.mjs';
import {validateSchematic} from './circuit-validation.mjs?v=029e89db62cb7314';
import {collectWiringNets,collectCrossSheetLinks} from './wiring-reference.mjs?v=fd82e099df5e3eac';
import {wireJunctionGroups,wireTranslationPlan,translateWireRoutes} from './wire-translation.mjs?v=3';
import {studioLanguages,menuWords} from './studio-menu-language.mjs?v=266752e9f6f1fe70';
import {installDesktopApp} from './desktop-install.mjs';
import {readDrawSheetXml,writeDrawSheetXml} from './drawsheet-xml-import.mjs?v=13';
import {parts,sourceParts,isSpsAuxiliaryCoil,pin,pinOffsets,snapped,route,endpoint,geometry,nets,normalizeCircuit,importCircuit,backplaneCpuCandidates,resolveBackplaneCpu,contactsClosed,relayEnergized,windingConnection,switchedContactState,fusePoleClosed,linearDimensionType} from './circuit.mjs?v=4e052340c0bf76de';
await awaitNativeStudioAccess();
const $=id=>document.getElementById(id);
const canvas=$('canvas'),world=$('world'),studio=$('studio'),form=$('inspector'),flyout=$('flyout');
const svgNS='http://www.w3.org/2000/svg';
const id=()=>crypto.randomUUID();
const clone=structuredClone;
const projectPrefix='adigun-circuit:';
const legacyProjectKey='adigun-circuit';
const recentProjectStorageKey='adigun-multi-editor:recent-projects';
const scratchpadStorageKey='adigun-multi-editor:scratchpad';
const sharedCircuitPrefix='#studio?circuit=';
const maxSharePayload=32000;
const drawingReports=new Set([
 'Electrical nets','Schematic validation','Hardware inventory','Off-page wiring',
 'AC Frequency Sweep Results','RC Transient Analysis','RLC Transient Analysis'
]);
const emptyPage=()=>({parts:[],wires:[]});
let projectKey=null,cloudProject=null,pages=[emptyPage()];
const pageHistories=[];
const sheetInsertionCommand=Symbol('sheet insertion');
let workspaceActive=false,workspaceDirty=false;
let savedProjectState;
if(!workspaceBridge())clearAutomaticProjectSaves();
let page=0,doc=pages[0],selection=new Set(),undo=[],redo=[],clipboard,clipboardSheetHistory,placement,drag,pending,bend=false,hover,cursor,space=false,spacePanned=false,mode='Select',run=false,inspectedPart;
let lastPartClick; let view=centeredView();
let placementProperties,placementFragment;
let refreshSimulationPanel;
let lastMenuTrigger;
let measurement,measurementLayer;
let wireInteractionLayer;
let waypointLayer,lastWaypointClick;
const waypointHandles=new WeakMap();
let editingGroup;
let tagFilter='';
let freehandBrush={color:'#22c55e',width:2,opacity:100,erase:false};
function warnUnsaved(event){event.preventDefault();event.returnValue=true}
function setWorkspaceDirty(dirty){
 if(dirty)workspaceBridge()?.dirty();
 if(dirty===workspaceDirty)return;
 workspaceDirty=dirty;
 if(dirty)window.addEventListener('beforeunload',warnUnsaved);
 else window.removeEventListener('beforeunload',warnUnsaved);
 refreshBrowserWorkspaceStatus();
}
function markWorkspaceEdited(){
 workspaceActive=true;
 setWorkspaceDirty(true);
 updatePagePicker();
}
function checkSavedProjectState(){
 if(savedProjectState?.title===$('title').value&&savedProjectState.pages===JSON.stringify(pages))setWorkspaceDirty(false);
}
function canReplaceWorkspace(){
 cancelDrag();
 return !workspaceDirty||confirm('Discard unsaved changes in this workspace?');
}
function recentProjectKeys(){
 try{
   const keys=JSON.parse(projectStorage().getItem(recentProjectStorageKey)??'[]');
   return Array.isArray(keys)?keys.filter(key=>typeof key==='string'&&(key===legacyProjectKey||key.startsWith(projectPrefix))):[];
 }catch{return []}
}
function rememberProject(key){
 try{
   projectStorage().setItem(recentProjectStorageKey,JSON.stringify([key,...recentProjectKeys().filter(item=>item!==key)].slice(0,20)));
 }catch{}
}
function savedProjectKeys(recent=false){
 return (recent?recentProjectKeys():projectStorage().keys())
   .filter(key=>key===legacyProjectKey||key.startsWith(projectPrefix));
}
function deleteSavedProject(key){
 projectStorage().removeItem(key);
 if(key===projectKey){projectKey=null;savedProjectState=undefined;markWorkspaceEdited()}
}
function pruneRecentProjects(){
 try{
   const keys=recentProjectKeys().filter(key=>projectStorage().getItem(key)!==null);
   projectStorage().setItem(recentProjectStorageKey,JSON.stringify(keys));
 }catch{}
}
function readSavedProject(key){
 try{
   const saved=JSON.parse(projectStorage().getItem(key));
   return Array.isArray(saved?.pages)&&saved.pages.length?saved:null;
 }catch{return null}
}
function clearAutomaticProjectSaves(){
 try{
   projectStorage().removeItem('adigun-multi-editor:autosave');
   for(const key of savedProjectKeys()){
     const saved=readSavedProject(key);
     if(saved?.saveMode==='auto'||saved?.saveMode==='autosave')projectStorage().removeItem(key);
   }
   if(projectStorage().getItem(recentProjectStorageKey)!==null)pruneRecentProjects();
 }catch{}
}
function store(key=projectKey||projectPrefix+id(),title=$('title').value){
 cancelDrag();
 try{
   projectStorage().setItem(key,JSON.stringify({pages,title,saveMode:'manual'}));
   savedProjectState={title,pages:JSON.stringify(pages)};
   if(key!==projectKey||recentProjectKeys()[0]!==key)rememberProject(key);
   $('title').value=title;
   projectKey=key;workspaceActive=true;setWorkspaceDirty(false);
   updatePagePicker();
   return true;
 }catch{notice('Could not save this project in the browser');return false}
}
function openProject(key){
 try{
   const saved=readSavedProject(key);
   const loaded=saved.pages.map(normalizeCircuit);
   if(!loaded.length)throw Error('Empty project');
   if(!canReplaceWorkspace())return;
   rememberProject(key);
   cloudProject=null;projectKey=key;pages=loaded;pageHistories.length=0;workspaceActive=true;setWorkspaceDirty(false);
   view=centeredView();
   $('title').value=saved.title||'Untitled Circuit';
   savedProjectState={title:$('title').value,pages:JSON.stringify(pages)};
   setPage(0,false);
   flyout.hidden=true;
 }catch{notice('Could not open this saved project')}
}
function newProject(){
 if(!canReplaceWorkspace())return;
 cloudProject=null;projectKey=null;pages=[emptyPage()];pageHistories.length=0;
 savedProjectState=undefined;
 workspaceActive=false;setWorkspaceDirty(false);
 $('title').value='Untitled Circuit';
 view=centeredView();
 setPage(0,false);
}
function replace(next){if(run)toggleRun(false);if(drawingReports.has(flyout.dataset.name)||['Canvas layers','Settings','Grid settings'].includes(flyout.dataset.name))closePanels();editingGroup=undefined;doc=next;pages[page]=doc;if(tagFilter&&!doc.parts.some(part=>componentTags(part).includes(tagFilter)))tagFilter='';markWorkspaceEdited();draw()}
function record(before){if(run)toggleRun(false);if(drawingReports.has(flyout.dataset.name))closePanels();undo.push(before);redo.length=0;markWorkspaceEdited();draw()}
function edit(fn){const before=clone(doc);fn();record(before)}
function history(from,to){
 cancelDrag();
 if(!from.length)return;
 const entry=from.pop();
 if(entry[sheetInsertionCommand]){
   if(from===redo)insertSheets(entry);
   else undoSheetInsertion(entry);
   checkSavedProjectState();
   return;
 }
 to.push(clone(doc));selection.clear();pending=null;hover=null;
 replace(entry);checkSavedProjectState();
}
function element(type,attributes,parent=world){
 const node=document.createElementNS(svgNS,type);
 for(const [key,value] of Object.entries(attributes))node.setAttribute(key,value);
 parent.append(node);return node;
}
const pathData=points=>points.map(({x,y},i)=>(i?'L':'M')+x+' '+y).join(' ');
const isImageStencil=type=>type.startsWith('drawsheet:stencil-misc-images:');
const equationSymbols={alpha:'α',beta:'β',gamma:'γ',delta:'δ',Delta:'Δ',theta:'θ',lambda:'λ',mu:'μ',pi:'π',rho:'ρ',
 sigma:'σ',Sigma:'Σ',tau:'τ',phi:'φ',omega:'ω',Omega:'Ω',cdot:'·',times:'×',pm:'±',le:'≤',ge:'≥',neq:'≠',infty:'∞'};
function setCanvasText(node,value,typeset){
 if(!typeset||typeof value!=='string'||!value.includes('\\(')){node.textContent=value;return}
 const translate=text=>text.replace(/\\([A-Za-z]+)/g,(command,key)=>Object.hasOwn(equationSymbols,key)?equationSymbols[key]:command);
 let offset=0;
 for(const match of value.matchAll(/\\\((.*?)\\\)/g)){
   const [full,equation]=match;
   node.append(value.slice(offset,match.index));
   const formula=element('tspan',{'aria-label':equation},node);
   let start=0;
   for(const script of equation.matchAll(/([_^])(?:\{([^{}]*)\}|(\\[A-Za-z]+|[\p{L}\d]))/gu)){
     formula.append(translate(equation.slice(start,script.index)));
     element('tspan',{'baseline-shift':script[1]==='^'?'super':'sub','font-size':'72%'},formula)
       .textContent=translate(script[2]??script[3]);
     start=script.index+script[0].length;
   }
   formula.append(translate(equation.slice(start)));
   offset=match.index+full.length;
 }
 node.append(value.slice(offset));
}
function symbol(parent,type,properties,active,simulationResult,typeset=false){
 const source=sourceParts[type];
 const group=source?.transform?element('g',{transform:source.transform},parent):parent;
 if(type==='simulator:output.boost-converter-report'){
   const probe=element('g',{},group);
   element('path',{d:parts[type][2],stroke:'currentColor','stroke-width':2.5,fill:'none'},probe);
   const reading=simulationResult?.active?Number(simulationResult.voltage.toPrecision(4))+' V':'V / ripple';
   element('text',{x:0,y:8,'text-anchor':'middle',fill:'currentColor','font-size':14},probe).textContent=reading;
   if(simulationResult?.active)element('text',{x:0,y:-16,'text-anchor':'middle',fill:'currentColor','font-size':12},probe).textContent=
     Number((simulationResult.outputRipplePpV*1000).toPrecision(3))+' mV p-p';
   return;
 }
 if(type==='simulator:output.kingbright-dc10ewa'){
   const bargraph=element('g',{},group);
   element('path',{d:parts[type][2],stroke:'currentColor','stroke-width':2.5,fill:'none'},bargraph);
   for(let i=0;i<10;i++){
     const lit=simulationResult?.segments?.[i]===true;
     element('rect',{x:-107+i*20,y:-21,width:14,height:42,rx:2,fill:lit?'#ff3b48':'none',
       stroke:lit?'#ff3b48':'currentColor','data-segment-lit':String(lit)},bargraph);
   }
   return;
 }
 if(type===linearDimensionType){
   // Adapt the AiAutoCad dimension tick marks to MultiEditor component geometry.
   const offset=key=>{
     const value=Number(properties?.[key]??source.fields[key].default);
     return Number.isFinite(value)?Math.max(-100000,Math.min(100000,value)):source.fields[key].default;
   };
   const x=offset('deltaX'),y=offset('deltaY'),span=Math.hypot(x,y),length=Math.max(1,span);
   const tx=y*7/length,ty=-x*7/length;
   const shape=element('g',{},group);
   element('path',{d:`M0 0L${x} ${y}`,fill:'none',stroke:'transparent','stroke-width':14,'pointer-events':'stroke'},shape);
   element('path',{d:`M0 0L${x} ${y}M${-tx} ${-ty}L${tx} ${ty}M${x-tx} ${y-ty}L${x+tx} ${y+ty}`,
     fill:'none',stroke:'currentColor','stroke-width':2,'vector-effect':'non-scaling-stroke'},shape);
   const caption=String(properties?.Caption??'').trim().slice(0,80);
   element('text',{x:x/2,y:y/2-14,'text-anchor':'middle',fill:'currentColor','font-size':15},shape).textContent=
     (caption?caption+' ':'')+Number(span.toFixed(2))+' px';
   return;
 }
 if(source?.image){
   const {href,width,height}=source.image;
   element('image',{href,width,height,'aria-hidden':'true'},group);
   return;
 }
 if(source?.nativeSchematicArt){
   const {path,shapes,transform}=source.nativeSchematicArt;
   const art=element('g',{transform},group);
   element('path',{d:path,stroke:'currentColor',fill:'none','stroke-width':2,'vector-effect':'non-scaling-stroke'},art);
   for(const [kind,cx,cy,...sizes] of shapes){
     const filled=sizes.pop();
     const geometry=kind==='circle'?{r:sizes[0]}:{rx:sizes[0],ry:sizes[1]};
     element(kind,{cx,cy,...geometry,fill:filled?'currentColor':'none',stroke:'currentColor','vector-effect':'non-scaling-stroke'},art);
   }
 }
 if(Array.isArray(source?.artwork)){
   const paint=token=>{
     if(!source.colors||!Object.hasOwn(source.colors,token))return token;
     const value=properties?.[token];
     return typeof value==='string'&&/^(?:#[0-9a-f]{3,8}|none|currentColor)$/i.test(value)?value:source.colors[token];
   };
   const gradientFills=new Map();
   if(source.gradient){
     const defs=element('defs',{},group);
     const gradients=Array.isArray(source.gradient[0])?source.gradient:[source.gradient];
     for(const [from,to,direction,coordinates,opacity=[1,1]] of gradients){
       const [x1,y1,x2,y2]={north:[0,1,0,0],south:[0,0,0,1],east:[0,0,1,0],west:[1,0,0,0]}[direction];
       const gradientId='stencil-gradient-'+id();
       const gradient=element('linearGradient',{id:gradientId,x1,y1,x2,y2,...coordinates},defs);
       for(const [offset,token] of [[0,from],[1,to]]){
         const color=paint(token);
         element('stop',{offset,'stop-color':color==='none'?'#000000':color,'stop-opacity':color==='none'?0:opacity[offset]},gradient);
       }
       gradientFills.set(from,'url(#'+gradientId+')');
     }
   }
   const artwork=source.renderArtwork?.(properties)??(active?source.energizedArtwork:undefined)??
     source.switchingArtwork?.[Number(properties?.switchingStep??1)-1]??source.artwork;
   for(const [tag,shape,content] of artwork){
     const attrs={...shape};
     if(tag==='image'&&isImageStencil(type)){
       const replacement=backgroundImageUrl(properties?.Image);
       if(replacement){
         attrs.href=replacement;
         if(!type.endsWith(':variable-aspect'))attrs.preserveAspectRatio='xMidYMid meet';
       }
     }
     if(!source.logical&&tag!=='text'){
       attrs.fill??='none';
       attrs.stroke??='currentColor';
       attrs['stroke-width']??=2;
     }
     if(attrs.fill!==undefined)attrs.fill=gradientFills.get(attrs.fill)??paint(attrs.fill);
     if(attrs.stroke!==undefined)attrs.stroke=paint(attrs.stroke);
     if(content?.sketchPattern&&attrs.fill!=='none'){
       const kind=content.sketchPattern,patternId='stencil-sketch-'+id();
       const pattern=element('pattern',{id:patternId,width:8,height:8,patternUnits:'userSpaceOnUse',
         ...(kind==='dots'?{}:{patternTransform:'rotate(45)'})},element('defs',{},group));
       if(kind==='dots')element('circle',{cx:4,cy:4,r:1,fill:attrs.fill},pattern);
       else element('path',{d:kind==='cross'?'M0 4H8 M4 0V8':'M0 4H8',
         stroke:attrs.fill,'stroke-width':kind==='cross'?1:4},pattern);
       attrs.fill='url(#'+patternId+')';
     }
     const artworkShape=element(tag,attrs,group);
     if(tag==='text'){
       const value=content?.field?String(properties?.[content.field]??source.fields[content.field]?.default??(source.inlineLabel?parts[type][1]:'')):content;
       if(content?.baselinePath){
         const pathId='stencil-text-path-'+id();
         element('path',{id:pathId,d:content.baselinePath},element('defs',{},group));
         setCanvasText(element('textPath',{href:'#'+pathId,startOffset:'50%','text-anchor':'middle'},artworkShape),value,typeset);
       }else if(content?.wrap){
         const lines=[];
         for(const paragraph of value.split('\n')){
           let line='';
           const words=typeset?(paragraph.match(/\\\(.*?\\\)|\S+/g)??[]):paragraph.split(/\s+/);
           for(let word of words){
             if(line&&line.length+word.length+1>content.wrap){lines.push(line);line='';}
             while(content.breakLongWords&&word.length>content.wrap){
               lines.push(word.slice(0,content.wrap));word=word.slice(content.wrap);
             }
             line+=(line?' ':'')+word;
           }
           lines.push(line);
         }
         const visible=lines.slice(0,content.maxLines);
         visible.forEach((line,index)=>{
           const offset=index-(content.center?(visible.length-1)/2:0);
           setCanvasText(element('tspan',{x:attrs.x,y:attrs.y+offset*content.leading},artworkShape),line,typeset);
         });
       }else setCanvasText(artworkShape,value,typeset);
       artworkShape.style.fontSize=attrs['font-size']+'px';
       artworkShape.style.fill=attrs.fill;
     }
   }
   return;
 }
 if(source?.valveTopology)element('rect',{x:active?-34:2,y:-20,width:36,height:40,fill:'#93c5fd','fill-opacity':0.28},group);
 const panel=source?.panelSymbol?panelDrawing(source.panelSymbol,source.specifications,properties):undefined;
 let symbolPath=panel?.path??(source?.switchedPath&&String(properties?.switchingStep)==='2'?source.switchedPath:parts[type][2]);
 const step=source?.fields?.linkedCoilId&&properties?.linkedCoilId?(active?2:1):Number(properties?.switchingStep??1);
 symbolPath=source?.switchingPaths?.[step-1]??symbolPath;
 if(active&&source?.energizedPath)symbolPath=source.energizedPath;
 if(source?.modelId==='indicator-lamp-v1'){
   element('circle',{cx:0,cy:0,r:12,stroke:'currentColor',fill:colorValue(properties?.color,source.fields.color?.default??'#64748b'),'fill-opacity':active?1:.32},group);
   for(const [index,x] of [[1,-43],[2,43]]){
     const label=String(properties?.['terminalLabel'+index]??source.fields['terminalLabel'+index]?.default??'T'+index).slice(0,8);
     element('text',{x,y:14,'text-anchor':'middle',class:'source-pin-label'},group).textContent=label;
   }
   const indication=String(properties?.indication??'').trim();
   if(indication&&indication!=='Unassigned'){
     element('text',{x:0,y:29,'text-anchor':'middle',class:'source-pin-label'},group).textContent=indication;
   }
 }
 if(source?.knife)symbolPath+=' '+source.knife[contactsClosed(source,properties,active)?'closed':'open'];
 if(source?.modelId==='catalog-fuse-switch'){
   for(const [i,x] of [-40,0,40].entries()){
     symbolPath+=fusePoleClosed(properties,i+1)?` M ${x} -10 V 10`:` M ${x} -10 V -3 M ${x} 3 V 10`;
   }
 }
 if(source?.modelId==='catalog-selector-switch'){
   const positions=Math.max(2,Math.min(4,Math.round(Number(properties?.positions)||2)));
   for(let i=0;i<positions;i++){
     const angle=(-45+i*90/(positions-1))*Math.PI/180;
     const x=Math.sin(angle),y=-Math.cos(angle);
     symbolPath+=` M ${x*12} ${-16+y*12} L ${x*16} ${-16+y*16}`;
   }
 }
 if(source?.changeover)symbolPath+=` M 20 -2 L ${(active??relayEnergized(properties))?35:5} 17`;
 if(source?.fuseIndicator)symbolPath+=` M 0 46 L ${String(properties?.switchingStep)==='2'?16:-16} 38`;
 if(source?.contactPaths){
   const logicContact=source.modelId==='logic-no'||source.modelId==='logic-nc';
   const switched=logicContact
     ?active??((source.modelId==='logic-nc')!==(String(properties?.input)==='true'))
     :switchedContactState(source,properties,active);
   symbolPath+=' '+source.contactPaths[switched?'energized':'released'];
   if(source.contactStateProperty==='tripped')element('circle',{cx:19,cy:18,r:3,fill:switched?'#c62828':'#16824a'},group);
 }
 element('path',{d:symbolPath,stroke:'currentColor','stroke-width':2.5,'stroke-linejoin':'round',fill:'none'},group);
 if(source?.filledPath)element('path',{d:source.filledPath,fill:'currentColor'},group);
 if(source?.modelId==='catalog-solenoid-actuator'){
   const plunger=(active??String(properties?.energized)==='true')?24:12;
   const spring=String(properties?.returnSpring??source.fields.returnSpring.default)==='true';
   const d=`M 0 0 H ${plunger} M ${plunger} -8 V 8`+(spring?' M 27 -10 l 4 5 -8 5 8 5 -4 5':'');
   element('path',{d,stroke:'currentColor',fill:'none'},group);
 }
 if(source?.modelId==='catalog-panel-meter'){
   const kind=properties?.measurementKind??source.fields.measurementKind.default;
   const value=simulationResult?.meterValue??Number(properties?.measuredValue??0);
   const scale=Number(properties?.scaleMaximum??source.fields.scaleMaximum.default);
   const valid=simulationResult?.valid!==false&&Number.isFinite(value)&&scale>0;
   const angle=(-140+Math.max(0,Math.min(1,value/scale))*100)*Math.PI/180;
   const d=valid?`M 0 5 L ${Math.cos(angle)*11} ${Math.sin(angle)*11}`:'M -4 -5 L 4 3 M 4 -5 L -4 3';
   element('path',{d,stroke:'currentColor',fill:'none'},group);
   element('text',{x:0,y:19,'text-anchor':'middle',class:'source-pin-label'},group).textContent=({Voltage:'V',Current:'A',Power:'W',Frequency:'Hz'})[kind]??'';
 }
 if(source?.modelId==='panel-stack-light'){
   for(const [channel,color,y] of [['red','#d5242a',-16],['yellow','#d39700',0],['green','#18865d',16]]){
     const lit=String(properties?.[channel]??source.fields[channel].default)==='true';
     element('circle',{cx:0,cy:y,r:4,fill:color,'fill-opacity':lit?1:.22},group);
   }
 }
 if(source?.damperBlades){
   const position=simulationResult?.positionPercent??Number(properties?.positionPercent??source.fields.positionPercent.default);
   const rise=position>=0&&position<=100?8*(1-position/100):4;
   for(const offset of [-9,0,9])element('path',{d:`M -20 ${offset+rise} L 20 ${offset-rise}`,stroke:'currentColor',fill:'none'},group);
 }
 if(source?.dashedPath)element('path',{d:source.dashedPath,stroke:'currentColor','stroke-width':2.5,'stroke-dasharray':'3 4',fill:'none'},group);
 if(source?.windingStart){
   element('circle',{cx:source.windingStart[0],cy:source.windingStart[1],r:1.5,fill:'currentColor'},group);
   source.pinLabels.forEach(([x,y],i)=>element('text',{x,y,fill:'currentColor',class:'source-pin-label'},group).textContent=String(i+1));
 }
 for(const [x,y,r,fill='none'] of panel?.circles??source?.circles??[])element('circle',{cx:x,cy:y,r,fill,stroke:'currentColor','stroke-width':1.4},group);
 for(const [label,x,y,anchor='middle'] of source?.labels||[])element('text',{x,y,'text-anchor':anchor,class:'source-pin-label'},group).textContent=label;
 for(const [key,x,y] of source?.voltageLabels||[]){
   const voltage=Number(properties?.[key]??source.fields[key].default);
   if(Number.isFinite(voltage)&&voltage>0)element('text',{x,y,'text-anchor':'middle',class:'source-pin-label'},group).textContent=voltage+' V';
 }
}
function applyView(){
 const {x,y,k}=view,size=20*k;
 world.setAttribute('transform','translate('+x+' '+y+') scale('+k+')');
 const grid=$('grid');
 grid.setAttribute('x',x);grid.setAttribute('y',y);grid.setAttribute('width',size);grid.setAttribute('height',size);
 const setDot=(dot,column,row)=>{
   dot.setAttribute('cx',size*column);dot.setAttribute('cy',size*row);
 };
 setDot($('major'),.25,.25);
 const minor=$('minor').children;
 setDot(minor[0],.75,.25);
 setDot(minor[1],.25,.75);
 setDot(minor[2],.75,.75);
 grid.setAttribute('x',x-size/4);grid.setAttribute('y',y-size/4);
 $('minor').setAttribute('opacity',doc.format?.minorGrid===false?0:Math.max(0,Math.min(1,(k-.35)/.65)));
 const zoom=toolbarZoom,value=Math.round(k*100)+'%';
 zoom.querySelector('[data-current]')?.remove();
 if(!Array.from(zoom.options).some(o=>o.value===value)){const option=new Option(value,value);option.dataset.current='';zoom.add(option)}
 zoom.value=value;
 updateOutlineViewport();
 renderMeasurement();
 renderWaypointHandles();
}
function updateOutlineViewport(){
 const frame=flyout.querySelector('[data-outline-viewport]');
 if(!frame||flyout.hidden)return;
 const {width,height}=canvas.getBoundingClientRect();
 for(const [name,value] of Object.entries({x:-view.x/view.k,y:-view.y/view.k,width:width/view.k,height:height/view.k}))
   frame.setAttribute(name,value);
}
function renderOutline(){
 const map=flyout.querySelector('[data-outline-map]');
 if(!map||flyout.hidden)return;
 const box=world.getBBox();
 const {width,height}=canvas.getBoundingClientRect();
 const left=Math.min(box.x,-view.x/view.k),top=Math.min(box.y,-view.y/view.k);
 const right=Math.max(box.x+box.width,(width-view.x)/view.k),bottom=Math.max(box.y+box.height,(height-view.y)/view.k);
 map.setAttribute('viewBox',`${left-24} ${top-24} ${right-left+48} ${bottom-top+48}`);
 map.replaceChildren();
 const items=visibleCanvasItems();
 for(const wire of items.wires)element('path',{d:pathData(geometry(doc,wire)),stroke:'var(--green)',fill:'none','vector-effect':'non-scaling-stroke'},map);
 for(const part of items.parts){
   const points=pinOffsets(part).map((_,index)=>pin(part,index));
   const left=Math.min(part.x-30,...points.map(point=>point.x)),right=Math.max(part.x+30,...points.map(point=>point.x));
   const top=Math.min(part.y-20,...points.map(point=>point.y)),bottom=Math.max(part.y+20,...points.map(point=>point.y));
   element('rect',{x:left,y:top,width:right-left,height:bottom-top,fill:'var(--edge)'},map);
 }
 element('rect',{'data-outline-viewport':'',fill:'none',stroke:'var(--ink)','vector-effect':'non-scaling-stroke'},map);
 updateOutlineViewport();
}
function openOutline(){
 openMenuPanel('Canvas outline');
 const map=element('svg',{'data-outline-map':'',width:230,height:150,tabindex:0,role:'group','aria-label':'Diagram overview'},flyout);
 map.style.touchAction='none';
 const move=(x,y)=>{view.x=x;view.y=y;applyView();applyDiagramFormat();updateCanvasScrollbars()};
 const navigate=event=>{
   const matrix=map.getScreenCTM();
   if(!matrix)return;
   const point=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
   const {width,height}=canvas.getBoundingClientRect();
   move(width/2-point.x*view.k,height/2-point.y*view.k);
 };
 map.onpointerdown=event=>{if(event.button===0){map.setPointerCapture(event.pointerId);navigate(event)}};
 map.onpointermove=event=>{if(map.hasPointerCapture(event.pointerId))navigate(event)};
 map.onkeydown=event=>{
   const delta={ArrowLeft:[40,0],ArrowRight:[-40,0],ArrowUp:[0,40],ArrowDown:[0,-40]}[event.key];
   if(!delta)return;
   event.preventDefault();event.stopPropagation();move(view.x+delta[0],view.y+delta[1]);
 };
 const fitButton=document.createElement('button');fitButton.textContent='Fit to Screen';fitButton.onclick=fit;
 flyout.append(fitButton);renderOutline();map.focus();
}
let canvasScrollbars;
function updateCanvasScrollbars(){
 if(!canvasScrollbars||canvasScrollbars[0].hidden)return;
 const bounds=world.getBBox();
 for(const [index,axis,size] of [[0,'x','width'],[1,'y','height']]){
   const input=canvasScrollbars[index];
   const half=canvas.getBoundingClientRect()[size]/2;
   const origin=(half-view[axis])/view.k;
   const inset=half/view.k;
   input.min=Math.min(origin,bounds[axis]-inset);
   input.max=Math.max(origin,bounds[axis]+bounds[size]+inset);
   input.value=origin;
 }
}
function toggleCanvasScrollbars(){
 if(!canvasScrollbars){
   canvasScrollbars=['x','y'].map((axis,index)=>{
     const input=document.createElement('input');
     input.type='range';input.step='any';input.className='canvas-scrollbar '+axis;
     input.setAttribute('aria-label',index?'Scroll canvas vertically':'Scroll canvas horizontally');
     input.oninput=()=>{
       const size=canvas.getBoundingClientRect()[index?'height':'width'];
       view[axis]=size/2-input.valueAsNumber*view.k;
       applyView();applyDiagramFormat();
     };
     input.hidden=true;studio.querySelector('.hud').append(input);
     return input;
   });
 }
 const show=canvasScrollbars[0].hidden;
 for(const input of canvasScrollbars)input.hidden=!show;
 updateCanvasScrollbars();
}
const gridLayer=()=>canvas.querySelector(':scope > rect');
const colorValue=(value,fallback='')=>typeof value==='string'&&/^#[a-f0-9]{6}$/i.test(value)?value:fallback;
import {entityConnectors} from "./drawsheet-entity-connectors.mjs";
import {sapConnectors} from './drawsheet-sap-connectors.mjs';
import {workzoneAssemblies,workzoneConnectors} from './drawsheet-sap-workzone.mjs?v=3';
const drawsheetLineStyles={
 'drawsheet-link-connector':{name:'Link Connector',category:'DrawSheet',width:1,style:{linkRails:true}},
 'drawsheet-tapered-arrow':{name:'Tapered Arrow',category:'DrawSheet',width:1,style:{tapered:true}},
 'drawsheet-manual-line':{name:'Manual Line',category:'DrawSheet',style:{endArrow:'manualLine',endFill:'1'}},
 'drawsheet-filled-edge':{name:'Filled Edge',category:'DrawSheet',width:10,style:{double:true,insetColor:'#ffffff',insetRatio:.8}}
};
import {umlConnectors} from './drawsheet-uml-connectors.mjs';
const wireRelationships={...umlConnectors,...drawsheetLineStyles,...workzoneConnectors,...entityConnectors,...sapConnectors,...archimateRelationships,...bpmnConnectors,...drawsheetElbows,...aws18Arrows,...googleCloudPaths,...veeamConnectors,...ibmConnectors,...cumulusConnectors,...sysmlNoteConnectors};
const relationshipShapes={umlOpen:'M4 2L10 6L4 10',
 interfaceOval:'M2 6A4 4 0 1 0 10 6A4 4 0 1 0 2 6Z',
 interfaceSocket:'M5 1A5 5 0 0 1 5 11',umlPort:'M2 2H10V10H2Z',manualLine:'M10 6L2 0L4.4 6L2 11.2Z',elbowHorizontal:'M10 6L1 2L3.5 6L1 10Z',elbowVertical:'M10 6L2 0L4.5 6L2 12Z',open:'M 2 2 L 10 6 L 2 10',openAsync:'M 2 2 L 10 6',block:'M 2 2 L 10 6 L 2 10 Z',
 openThin:'M 2 3 L 10 6 L 2 9',blockThin:'M 2 3 L 10 6 L 2 9 Z',dash:'M 4 2 L 8 10',
 diamond:'M 0 6 L 5 1 L 10 6 L 5 11 Z',diamondThin:'M 0 6 L 5 3 L 10 6 L 5 9 Z',oval:'M 3 6 A 3.5 3.5 0 1 0 10 6 A 3.5 3.5 0 1 0 3 6 Z'};
const erMarkerShapes={
 ERmany:'M2 2L10 6L2 10',ERone:'M8 2V10',ERmandOne:'M5 2V10M9 2V10',
 ERzeroToOne:'M2 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M9 2V10',
 ERzeroToMany:'M0 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M5 2L10 6L5 10',
 ERoneToMany:'M3 2V10M5 2L10 6L5 10'
};
const wirePatterns={Solid:'',Dashed:'8 5',Dotted:'2 5'};
function wireAppearance(style={}){
 const preset=Object.hasOwn(wireRelationships,style.relationship)?wireRelationships[style.relationship]:null;
 const relationship=preset?.style;
 const width=style.width??preset?.width;
 return {
   stroke:colorValue(style.color,preset?.color??''),
   strokeWidth:Number.isFinite(width)&&width>=1&&width<=12?String(width):'',
   strokeDasharray:Object.hasOwn(wirePatterns,style.pattern)?wirePatterns[style.pattern]:
     relationship?.dashed==='1'?(relationship.dashPattern??wirePatterns.Dashed):'',relationship,decorator:preset?.decorator
 };
}
function applyRelationshipMarkers(line,style,defs){
 if(!style)return;
 for(const [end,position] of [['start','start'],['end','end']]){
   const type=style[end+'Arrow'];
   const caption=type?.startsWith('er-label-')?type.slice(9):'';
   const path=relationshipShapes[type]??erMarkerShapes[type];
   if(!path&&!caption)continue;
   const filled=style[end+'Fill']==='1';
   const size=Math.max(4,Math.min(18,Number(style[end+'Size'])||12));
   const markerId='relation-'+type+'-'+Number(filled)+'-'+size;
   if(!defs.querySelector('#'+markerId)){
     const marker=element('marker',{id:markerId,viewBox:'0 0 12 12',refX:10,refY:6,
       markerWidth:size,markerHeight:size,markerUnits:'userSpaceOnUse',orient:'auto-start-reverse'},defs);
     const closed=['block','blockThin','diamond','diamondThin','oval','elbowHorizontal','elbowVertical','manualLine','interfaceOval','umlPort'].includes(type);
     if(caption){
       element('text',{x:6,y:4,fill:'context-stroke','font-size':6,'text-anchor':'middle'},marker).textContent=caption;
     }else{
       const shape=element('path',{d:path,stroke:'context-stroke','stroke-width':1.25,
         fill:closed?(filled?'context-stroke':'var(--canvas)'):'none'},marker);
       shape.style.strokeLinejoin='round';
     }
   }
   line.setAttribute('marker-'+position,'url(#'+markerId+')');
 }
}
function drawMessageDecorator(line,decorator){
 if(!decorator)return;
 const length=line.getTotalLength();
 if(length<=0)return;
 const {x,y}=line.getPointAtLength(length/2);
 const {width,height,fill}=decorator,left=x-width/2,top=y-height/2;
 const selected=line.classList.contains('selected');
 const stroke=selected?'#76dfff':'var(--wire-color,var(--green))';
 const envelope=element('g',{'pointer-events':'none','aria-hidden':'true'});
 envelope.style.setProperty('--wire-color',line.style.getPropertyValue('--wire-color'));
 element('rect',{x:left,y:top,width,height,fill,stroke},envelope);
 element('path',{d:'M '+left+' '+top+' L '+x+' '+(y+1)+' L '+(left+width)+' '+top,fill:'none',stroke},envelope);
}
const labelFonts={System:'system-ui',Arial:'Arial, sans-serif',Georgia:'Georgia, serif',Monospace:'monospace'};
function componentLabelStyle(style={}){
 const size=Number(style.size);
 return {
   fontFamily:Object.hasOwn(labelFonts,style.font)?labelFonts[style.font]:'',
   fontSize:Number.isFinite(size)&&size>=10&&size<=72?size+'px':'',
   fontWeight:style.bold===true?'700':'',
   fontStyle:style.italic===true?'italic':'',
   textDecoration:[style.underline===true?'underline':'',style.strikethrough===true?'line-through':''].filter(Boolean).join(' '),
   fill:colorValue(style.color)
 };
}
function componentSymbolStyle(style={}){
 const opacity=style.opacity;
 return {
   color:colorValue(style.color),
   opacity:Number.isFinite(opacity)&&opacity>=0.2&&opacity<=1?String(opacity):''
 };
}
const paperSizes={A4:[210,297],A3:[297,420],Letter:[215.9,279.4],Legal:[215.9,355.6]};
function paperScale(format){
 const value=format?.pageScale;
 return Number.isFinite(value)&&value>=.25&&value<=4?value:1;
}
function paperDimensions(format){
 const dimension=(value,fallback)=>Number.isFinite(value)&&value>=25&&value<=2000?value:fallback;
 const size=format.paper==='Custom'
   ?[dimension(format.paperWidth,210),dimension(format.paperHeight,297)]
   :Object.hasOwn(paperSizes,format.paper)?paperSizes[format.paper]:paperSizes.A4;
 const [short,long]=[Math.min(...size),Math.max(...size)];
 return format.orientation==='Landscape'?[long,short]:[short,long];
}
function backgroundImageUrl(value){
 return typeof value==='string'&&value.length<=1400100&&/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value)?value:'';
}
function setDiagramFormat(key,value){
 edit(()=>{doc.format={...doc.format,[key]:value}});
}
let rulerLayer,rulerViewKey;
function updateRulers(visible){
 if(!visible){if(rulerLayer)rulerLayer.style.display='none';return}
 if(!rulerLayer)rulerLayer=element('g',{'pointer-events':'none','aria-hidden':'true','data-canvas-rulers':''},canvas);
 rulerLayer.style.display='';
 const width=canvas.clientWidth,height=canvas.clientHeight,{x,y,k}=view;
 const key=[width,height,x,y,k].join(',');
 if(key===rulerViewKey)return;
 rulerViewKey=key;rulerLayer.replaceChildren();
 const thickness=17;
 element('path',{d:'M0 0H'+width+'V'+thickness+'H'+thickness+'V'+height+'H0Z',
   fill:'var(--canvas)',opacity:.9,stroke:'var(--ink)','stroke-opacity':.25},rulerLayer);
 const step=20*2**Math.max(0,Math.ceil(Math.log2(60/(20*k))));
 for(const [horizontal,length,offset] of [[true,width,x],[false,height,y]]){
   const first=Math.ceil((thickness-offset)/(step*k))*step;
   for(let mark=first,position=offset+first*k;position<=length;mark+=step,position=offset+mark*k){
     const stroke=horizontal?'M'+position+' 11V17':'M11 '+position+'H17';
     element('path',{d:stroke,fill:'none',stroke:'var(--ink)','stroke-opacity':.65},rulerLayer);
     const label=element('text',horizontal?{x:position+3,y:9}:{x:9,y:position-3,transform:'rotate(-90 9 '+(position-3)+')'},rulerLayer);
     label.setAttribute('fill','var(--ink)');label.setAttribute('font-size','9');
     label.textContent=String(mark);
   }
 }
}
function applyDiagramFormat(){
 const format=doc.format??{};
 gridLayer().toggleAttribute('hidden',format.grid===false);
 canvas.classList.toggle('hide-pin-marks',format.connectionPoints===false);
 canvas.style.backgroundColor=colorValue(format.background);
 for(const [id,fallback] of [['major','#49718b'],['minor','#335670']]){
   $(id).setAttribute('fill',colorValue(format.gridColor,fallback));
 }
 const outline=$('paperOutline');
 outline.toggleAttribute('hidden',format.pageView!==true);
 updateRulers(format.ruler===true);
 const image=$('diagramBackgroundImage'),imageUrl=backgroundImageUrl(format.backgroundImage);
 image.toggleAttribute('hidden',!imageUrl);
 if(imageUrl){
   if(image.getAttribute('href')!==imageUrl)image.setAttribute('href',imageUrl);
 }else image.removeAttribute('href');
 if(format.pageView===true||imageUrl){
   const [width,height]=paperDimensions(format).map(mm=>mm*96/25.4*view.k*paperScale(format));
   const bounds={x:view.x-width/2,y:view.y-height/2,width,height};
   for(const [key,value] of Object.entries(bounds)){
     outline.setAttribute(key,value);
     if(imageUrl)image.setAttribute(key,value);
   }
 }
}
function drawGraphics(graphics,artwork){
  for(const graphic of graphics){
    const {kind,x1,y1,x2,y2}=graphic;
    const width=Math.abs(x2-x1),height=Math.abs(y2-y1);
    const style={stroke:colorValue(graphic.color,'currentColor'),fill:colorValue(graphic.fillColor,'none'),
      'stroke-width':Number.isFinite(graphic.strokeWidth)&&graphic.strokeWidth>0?graphic.strokeWidth:2,
      ...(graphic.freehand===true?{'stroke-linecap':'round','stroke-linejoin':'round',
        'stroke-opacity':Number.isFinite(graphic.opacity)?Math.max(0,Math.min(1,graphic.opacity)):1}:{})};
    if(kind==='line')element('line',{...style,x1,y1,x2,y2},artwork);
    else if(kind==='rectangle')element('rect',{...style,x:Math.min(x1,x2),y:Math.min(y1,y2),width,height},artwork);
    else if(kind==='ellipse')element('ellipse',{...style,cx:(x1+x2)/2,cy:(y1+y2)/2,rx:width/2,ry:height/2},artwork);
    else element(kind,{...style,points:(graphic.points??[{x:x1,y:y1},{x:x2,y:y2}]).map(({x,y})=>x+','+y).join(' ')},artwork);
  }
}
function componentTags(part){
 return Array.isArray(part.tags)?part.tags.filter(tag=>typeof tag==='string'&&tag.length>0&&tag.length<=60):[];
}
function visibleCanvasItems(){
 const hidden=new Set((doc.layers??[]).filter(layer=>layer.hidden).map(layer=>layer.id));
 if(!tagFilter&&!hidden.size)return {parts:doc.parts,wires:doc.wires};
 const parts=doc.parts.filter(part=>!hidden.has(part.layerId)&&(!tagFilter||componentTags(part).includes(tagFilter)));
 const visible=new Set(parts.map(part=>part.id));
 const wires=doc.wires.filter(wire=>!hidden.has(wire.layerId)&&[wire.a,wire.b].every(end=>!end.part||visible.has(end.part)));
 return {parts,wires};
}
function draw({showAll=false}={}){
 if(inspectedPart&&!visibleCanvasItems().parts.includes(inspectedPart))closeInspector();
 updatePropertyPanel();
 world.replaceChildren();applyView();applyDiagramFormat();
 if(doc.graphics?.length)drawGraphics(doc.graphics.filter((_,index)=>!drag?.erased?.has(index)),element('g',{'pointer-events':'none'}));
 if(drag?.kind==='freehand'&&!drag.erased)renderFreehandPreview(drag);
 const containerLayer=element('g',{});
 const junctions=new Map(),relationshipDefs=element('defs',{}),workzoneLines=[];
 const visible=showAll?doc:visibleCanvasItems();
 for(const w of visible.wires){
   const points=geometry(doc,w),d=pathData(points);
   const line=element('path',{d,class:'wire'+(selection.has(w.id)?' selected':''),'vector-effect':'non-scaling-stroke'});
   const {stroke,strokeWidth,strokeDasharray,relationship,decorator}=wireAppearance(w.style??{});
   if(relationship?.tapered){
     const outline=taperedArrowPath(points);
     if(outline){
       line.setAttribute('d',outline);
       line.style.fill='var(--surface)';
     }
   }
   if(relationship?.linkRails)line.setAttribute('d',linkRailPath(points)||d);
   applyRelationshipMarkers(line,relationship,relationshipDefs);
   line.style.setProperty('--wire-color',stroke);
   Object.assign(line.style,{strokeWidth,strokeDasharray});
   if(relationship?.double){
     const width=Math.max(3,Number(strokeWidth)||4);
     line.style.strokeWidth=String(width);
     element('path',{d,fill:'none',stroke:relationship.insetColor??'var(--canvas)','stroke-width':width*(relationship.insetRatio??1/3),
       'stroke-dasharray':strokeDasharray,'vector-effect':'non-scaling-stroke','pointer-events':'none'});
   }
   drawMessageDecorator(line,decorator);
   const caption=w.style?.caption??umlConnectors[w.style?.relationship]?.caption;
   if(caption){
     const {x,y}=line.getPointAtLength(line.getTotalLength()/2);
     element('text',{x,y:y-7,fill:'var(--ink)','text-anchor':'middle','font-size':12,
       'pointer-events':'none'}).textContent=caption;
   }
   const hit=element('path',{d,class:'wire-hit','data-wire':w.id,'vector-effect':'non-scaling-stroke'});
   if(w.style?.relationship?.startsWith('sap-workzone:'))workzoneLines.push(line,hit);
   for(const a of [w.a,w.b,...(w.via||[])])if(a.j){const junction=junctions.get(a.j)||{point:a,wires:new Set()};junction.wires.add(w.id);junctions.set(a.j,junction);}
   for(const link of w.continuations??[]){
     const {x,y}=endpoint(doc,w[link.side]),direction=link.direction==='left'?-1:1;
     const mark=element('g',{'pointer-events':'none','data-cross-sheet-link':link.id});
     element('path',{d:`M${x} ${y}h${direction*14}m${-direction*5} -4 ${direction*5} 4 ${-direction*5} 4`,
       fill:'none',stroke:'var(--green)','stroke-width':2,'vector-effect':'non-scaling-stroke'},mark);
     element('text',{x:x+direction*19,y:y-7,fill:'var(--ink)','font-size':14,'text-anchor':direction<0?'end':'start'},mark).textContent=
       link.targetRef?link.name+' · '+link.targetRef:link.name;
   }
 }
 for(const {point:a,wires} of junctions.values())if(wires.size>1)element('circle',{cx:a.x,cy:a.y,r:4.5,class:'junction'});
 for(const p of [...orderedContainers(visible.parts),...visible.parts.filter(p=>!isContainer(p))]){
   const group=element('g',{transform:'translate('+p.x+' '+p.y+')',class:'part'+(selection.has(p.id)?' selected':''),'data-part':p.id},isContainer(p)?containerLayer:world);
   if(doc.format?.tooltips!==false&&typeof p.tooltip==='string'&&p.tooltip){
     element('title',{},group).textContent=p.tooltip;
   }
   const shape=element('g',{transform:'rotate('+(p.r||0)+') scale('+(p.fx||1)+' '+(p.fy||1)+')'},group);
   if(!isContainer(p))shape.classList.add('part-body');
   Object.assign(shape.style,componentSymbolStyle(p.symbolStyle??{}));
   const simulationResult=run?dcResults.find(result=>result.id===p.id||result.displayId===p.id):undefined;
   const coilId=sourceParts[p.type]?.fields?.linkedCoilId&&p.properties?.linkedCoilId;
   const active=run?(coilId?relayStates.get(coilId)===true:(relayStates.get(p.id)??simulationResult?.active)):undefined;
   if(p.type==='electrocad:user.drawn-symbol'){
     const artwork=element('g',{class:'part-symbol'},shape);
     drawGraphics(p.customSymbolGraphics,artwork);
   }else{
     const properties=sourceParts[p.type]?.inlineLabel?{Caption:p.value}:p.properties;
     symbol(shape,p.type,properties,active,simulationResult,doc.format?.mathematicalTypesetting===true);
     shape.firstChild.setAttribute('class','part-symbol');
   }
   if(doc.format?.shadow===true)shape.style.filter='drop-shadow(3px 4px 2px #00000080)';
   if(p.type!=='G'&&p.type!==linearDimensionType&&!sourceParts[p.type]?.inlineLabel&&!p.type.startsWith('drawsheet:sap-workzone-cells:')&&!p.type.startsWith('drawsheet:stencil-general-text:')&&!p.type.startsWith('drawsheet:stencil-misc-images:')&&p.type!==processBarType&&p.type!==processStepType){
     const vertical=(p.r||0)%180!==0;
     const label=element('text',{x:vertical?43:0,y:vertical?-8:-54,'text-anchor':vertical?'start':'middle'},group);
     const style=componentLabelStyle(p.labelStyle??{});
     Object.assign(label.style,style);
     label.textContent=p.designator;
     if(p.value)element('tspan',{x:vertical?43:0,dy:style.fontSize?`${parseFloat(style.fontSize)*1.125}px`:27},label).textContent=p.value;
   }
   for(let i=0;i<pinOffsets(p).length;i++){
     const a=pin(p,i);
     element('circle',{cx:a.x-p.x,cy:a.y-p.y,r:2.5,fill:'currentColor',class:'pin-mark','pointer-events':'none'},group);
     if(p.type==='electrocad:user.drawn-symbol')element('text',{x:a.x-p.x,y:a.y-p.y-7,'text-anchor':'middle'},group).textContent=p.customTerminals[i].label;
   }
 }
 world.append(...workzoneLines);
 updateCanvasScrollbars();
 if(!showAll)renderOutline();
 wireInteractionLayer=element('g',{'pointer-events':'none','data-wire-interaction':''});
 renderWireInteraction();
 $('partCount').textContent=doc.parts.length+' components';
 $('netCount').textContent=new Set(nets(doc,run?relayStates:undefined).values()).size+' nets';
 refreshSimulationPanel?.();
}
function renderWireInteraction(){
 wireInteractionLayer.replaceChildren();
 if(drag?.wireEndpoint&&drag.dropTarget){
   const {x,y}=drag.dropTarget.position;
   element('circle',{cx:x,cy:y,r:9/view.k,class:'ring'},wireInteractionLayer);
 }
 if(pending&&cursor){
   const target=hover?.part?null:wireTarget(cursor);
   const end=hover?.part?endpoint(doc,hover):target?.hit.target||snapped(cursor);
   if(doc.format?.guides===true){
     const reach=18/view.k;
     element('path',{d:`M ${end.x-reach} ${end.y} H ${end.x+reach} M ${end.x} ${end.y-reach} V ${end.y+reach}`,class:'ring','stroke-dasharray':'2 4','vector-effect':'non-scaling-stroke'},wireInteractionLayer);
   }
   element('path',{d:pathData(geometry(doc,{a:pending.start,b:end,via:pending.via,bend})),class:'wire wire-preview','stroke-dasharray':'6 4'},wireInteractionLayer);
 }
 if(hover?.part){
   const a=endpoint(doc,hover);
   element('circle',{cx:a.x,cy:a.y,r:9/view.k,class:'ring'},wireInteractionLayer);
   if(doc.format?.connectionArrows===true){
     const scale=1/view.k;
     element('path',{d:'M -17 -4 L -12 0 L -17 4 M 17 -4 L 12 0 L 17 4',transform:`translate(${a.x} ${a.y}) scale(${scale})`,class:'ring'},wireInteractionLayer);
   }
 }
 canvas.style.cursor=hover||placement||placementFragment||pending||mode==='Freehand'||isMeasurementMode()?'crosshair':mode==='Pan'?'grab':'';
}
function canvasPoint(clientX,clientY){
 const {left,top}=canvas.getBoundingClientRect();
 return {x:clientX-left,y:clientY-top};
}
function point(e){
 const {x,y}=canvasPoint(e.clientX,e.clientY);
 return {x:(x-view.x)/view.k,y:(y-view.y)/view.k};
}
const isMeasurementMode=(value=mode)=>value==='Measure Distance'||value==='Add Dimension';
function measurementPoint(position){
 const terminal=atPin(position);
 return terminal?endpoint(doc,terminal):snapped(position);
}
function measurementText(a,b){
 const dx=b.x-a.x,dy=b.y-a.y,distance=Number(Math.hypot(dx,dy).toFixed(2));
 return `${distance} px · ΔX ${dx} · ΔY ${dy}`;
}
function renderMeasurement(){
 if(!measurement){measurementLayer?.remove();measurementLayer=undefined;return}
 if(!measurementLayer)measurementLayer=element('g',{'pointer-events':'none','aria-hidden':'true','data-measurement':''},canvas);
 const screen=point=>({x:point.x*view.k+view.x,y:point.y*view.k+view.y});
 const a=screen(measurement.start),b=screen(measurement.end);
 measurementLayer.replaceChildren();
 element('path',{d:`M${a.x} ${a.y}L${b.x} ${b.y}`,stroke:'var(--green)','stroke-width':2,'stroke-dasharray':'5 3'},measurementLayer);
 for(const point of [a,b])element('circle',{cx:point.x,cy:point.y,r:4,fill:'var(--green)'},measurementLayer);
 const label=element('text',{
   x:Math.max(108,Math.min(canvas.clientWidth-108,(a.x+b.x)/2)),
   y:Math.max(17,Math.min(canvas.clientHeight-12,(a.y+b.y)/2-12)),
   'text-anchor':'middle','font-size':14,fill:'var(--ink)',stroke:'var(--canvas)','stroke-width':5,'stroke-linejoin':'round',
   'paint-order':'stroke', 'data-measurement-label':''
 },measurementLayer);
 label.textContent=measurementText(measurement.start,measurement.end);
}
function renderWaypointHandles(){
 if(mode!=='Edit Waypoints'){waypointLayer?.remove();waypointLayer=undefined;return}
 if(!waypointLayer)waypointLayer=element('g',{'pointer-events':'none','aria-hidden':'true','data-waypoint-handles':''},canvas);
 waypointLayer.replaceChildren();
 const seen=new Set();
 for(const wire of visibleCanvasItems().wires){
   if(!selection.has(wire.id))continue;
   const positions=[...((wire.via??[]).map((point,index)=>({point,index}))),
     ...[wire.a,wire.b].filter(point=>!point.part).map(point=>({point}))];
   for(const {point,index} of positions){
     if(point.j&&seen.has(point.j))continue;
     if(point.j)seen.add(point.j);
     const x=point.x*view.k+view.x,y=point.y*view.k+view.y;
     const handle=element('rect',{x:x-6,y:y-6,width:12,height:12,rx:point.j?6:2,
       fill:'var(--canvas)',stroke:'var(--green)','stroke-width':2,'pointer-events':'all',
       'data-waypoint-handle':point.j?'junction':index===undefined?'endpoint':'bend',style:'cursor:move'},waypointLayer);
     waypointHandles.set(handle,{wire,point,index});
   }
 }
}
function atPin(a){
 let best=14/view.k,result;
 for(const p of visibleCanvasItems().parts)for(let i=0;i<pinOffsets(p).length;i++){
   const b=pin(p,i),distance=Math.hypot(a.x-b.x,a.y-b.y);
   if(distance<=best){best=distance;result={part:p.id,pin:i}}
 }
 return result;
}
function atWire(w,a){
 const junctions=[w.a,w.b,...(w.via??[])].filter(anchor=>anchor.j);
 let junctionHit;
 for(const junction of junctions){
   const distance=Math.hypot(junction.x-a.x,junction.y-a.y);
   if(distance<9/view.k&&(!junctionHit||distance<junctionHit.distance)){
     junctionHit={target:junction,junction,distance};
   }
 }
 if(junctionHit)return junctionHit;
 const points=geometry(doc,w);let best=9/view.k,result;
 const start=points[0],end=points.at(-1);
 for(const [key,point] of [['a',start],['b',end]]){
   if(w[key].part)continue;
   const distance=Math.hypot(point.x-a.x,point.y-a.y);
   if(distance<best){best=distance;result={target:point,distance,endpointKey:key}}
 }
 for(let i=1;i<points.length;i++){
   const s=points[i-1],t=points[i],vertical=s.x===t.x;
   if(s.x===t.x&&s.y===t.y)continue;
   const between=(v,b,c)=>Math.max(Math.min(b,c),Math.min(Math.max(b,c),v));
   const close=vertical?{x:s.x,y:between(a.y,s.y,t.y)}:{x:between(a.x,s.x,t.x),y:s.y};
   const distance=Math.hypot(close.x-a.x,close.y-a.y);
   if(distance>=best)continue;
   const target=snapped(close);
   if((target.x===start.x&&target.y===start.y)||(target.x===end.x&&target.y===end.y))continue;
   best=distance;
   result={target,i,distance};
 }
 return result;
}
function wireTarget(a,excludedWire){
 let closest;
 for(const wire of visibleCanvasItems().wires){
   if(wire===excludedWire)continue;
   const hit=atWire(wire,a);
   if(!hit)continue;
   const preferred=Boolean(hit.junction),previous=Boolean(closest?.hit.junction);
   if(!closest||(preferred===previous?hit.distance<closest.hit.distance:preferred))closest={wire,hit};
 }
 return closest;
}
function wireEndpointTarget(wire,key,position){
 const terminal=atPin(position);
 if(terminal){
   const opposite=wire[key==='a'?'b':'a'];
   if(terminal.part===opposite.part&&terminal.pin===opposite.pin)return;
   return {terminal,position:endpoint(doc,terminal)};
 }
 const target=wireTarget(position,wire);
 if(target)return {...target,position:target.hit.target};
}
function join(w,hit){
 if(hit.junction)return hit.junction;
 if(hit.endpointKey){
   const end=w[hit.endpointKey];
   return end.j?end:(w[hit.endpointKey]={...end,j:id()});
 }
 const junction={...hit.target,j:id()};
 const existing=[w.a,w.b,...(w.via||[])].find(a=>a.j&&a.x===junction.x&&a.y===junction.y);
 if(existing)return existing;
 insertWireStop(w,hit,junction);
 return junction;
}
function insertWireStop(w,hit,stop){
 const points=geometry(doc,w);
 const same=(a,b)=>a.x===b.x&&a.y===b.y;
 if(!w.via?.length&&Object.hasOwn(drawsheetElbows,w.style?.relationship)){
   // A DrawSheet elbow has three segments and becomes an explicit route once branched.
   const stops=points.slice(1,-1);
   stops.splice(hit.i-1,0,stop);
   w.via=stops.filter((point,index)=>point===stop||
     (!same(point,points[0])&&!same(point,points.at(-1))&&!same(point,stop)&&!same(point,stops[index-1]??points[0])));
   return;
 }
 // Each stop-to-stop leg contributes two segments, including degenerate ones.
 const leg=Math.floor((hit.i-1)/2);
 const [start,elbow,end]=points.slice(leg*2,leg*2+3);
 const stops=[stop];
 if(!same(elbow,start)&&!same(elbow,end)&&!same(elbow,stop)){
   if(hit.i%2)stops.push(elbow);
   else stops.unshift(elbow);
 }
 (w.via??=[]).splice(leg,0,...stops);
}
function place(type,a,properties){
 tagFilter='';
 const assembly=workzoneAssemblies.get(type);
 if(assembly){
   const {width,height,cells,edges}=assembly;
   const position=p=>snapped({x:a.x-width/2+p.x,y:a.y-height/2+p.y});
   edit(()=>{
     const ids=new Map(),names=new Set(doc.parts.map(p=>p.designator));
     let number=1;
     for(const cell of cells){
       const component=id();
       while(names.has('SAP'+number))number++;
       doc.parts.push({id:component,type:cell.type,...position(cell),designator:'SAP'+number++,value:''});
       ids.set(cell.cell,component);
     }
     const anchor=p=>p.cell?{part:ids.get(p.cell),pin:p.pin}:position(p);
     const wires=edges.map(edge=>({id:id(),a:anchor(edge.a),b:anchor(edge.b),via:edge.via.map(position),style:{relationship:edge.relationship}}));
     doc.wires.push(...wires);
     selection=new Set([...ids.values(),...wires.map(w=>w.id)]);
   });
   return;
 }
 const names=new Set(doc.parts.map(p=>p.designator)),designator=nextDesignator(type,names);
 edit(()=>{
   const p={id:id(),type,...snapped(a),designator,value:parts[type][1]};
   if(properties)p.properties=properties;
   assignContainer(doc.parts,p);
   doc.parts.push(p);
   if(type===processBarType){
     names.add(p.designator);
     for(const [i,offset] of processStepOffsets.entries()){
       const designator=nextDesignator(processStepType,names);
       names.add(designator);
       doc.parts.push({id:id(),type:processStepType,...snapped({x:p.x+offset.x,y:p.y+offset.y}),
         containerId:p.id,designator,value:'',properties:{Caption:'Step '+(i+1)}});
     }
   }
   selection=new Set([p.id]);
 });
}
function nextDesignator(type,names){
 const prefix=sourceParts[type]?.prefix||type;
 let number=1;
 while(names.has(prefix+number))number++;
 return prefix+number;
}
function connectToCopy(position){
 const {start,via}=pending;
 const source=doc.parts.find(part=>part.id===start.part);
 if(!source)return;
 const copy={...clone(source),...snapped(position),id:id(),
   designator:nextDesignator(source.type,new Set(doc.parts.map(part=>part.designator)))};
 delete copy.groupId;delete copy.containerId;delete copy.locked;
 const previous=via.at(-1)??endpoint(doc,start);
 const nearest=pinOffsets(copy).reduce((best,_,index)=>{
   const location=pin(copy,index);
   const distance=Math.abs(location.x-previous.x)+Math.abs(location.y-previous.y);
   return distance<best.distance?{index,distance}:best;
 },{index:start.pin,distance:Infinity});
 edit(()=>{
   assignContainer(doc.parts,copy);
   doc.parts.push(copy);
   doc.wires.push({id:id(),a:start,b:{part:copy.id,pin:nearest.index},via,bend});
   pending=null;selection=new Set([copy.id]);
 });
}
function notice(value){const n=$('notice');n.textContent=value;n.hidden=false;clearTimeout(notice.timer);notice.timer=setTimeout(()=>n.hidden=true,4200)}
function setPlacement(type,properties){
 placement=type;placementProperties=properties;placementFragment=null;pending=null;
 document.querySelectorAll('#dock button').forEach(button=>button.classList.toggle('active',button.dataset.partType===type));
}
function choose(type,properties){setPlacement(type,properties);selectMode('Select');draw()}
const componentPanel=$('componentPanel'), propertyPanel=$('propertyPanel');
const componentSearch=$('componentSearch'), componentDetails=$('componentDetails'), propertyFields=$('propertyFields');
let displayedPart=null,displayedFormat,displayedWire,displayedDiagram;
const libraryGroups=createLibraryGroups(sourceParts);
const librarySearchIndex=new Map(),libraryAliases=new Map();
for(const [type,source] of Object.entries(sourceParts)){
 const canonical=source.libraryAliasOf;
 if(!canonical||!Object.hasOwn(sourceParts,canonical))continue;
 if(!libraryAliases.has(canonical))libraryAliases.set(canonical,[]);
 libraryAliases.get(canonical).push(type,type.split(':').at(-1),source.short,source.model);
}
const librarySearchText=value=>String(value??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const compactPartNumber=value=>librarySearchText(value).replace(/[^a-z0-9]/g,'');
const orderCodeFields=new Set([
 'ordercode','ordernumber','shortordercode','articlenumber','partnumber',
 'manufacturerpartnumber','mpn','catalogcode','catalognumber','cataloguecode','cataloguenumber'
]);
function componentOrderCodes(source){
 return Object.entries(source?.specifications??{})
   .filter(([key])=>orderCodeFields.has(compactPartNumber(key)))
   .map(([,entry])=>entry&&typeof entry==='object'?entry.value:entry)
   .filter(value=>typeof value==='string'||typeof value==='number');
}
function renderLibrary(){
 const target=$('componentGroups'),query=librarySearchText(componentSearch.value.trim());
 const searchTerms=query.split(/\s+/).filter(Boolean).map(term=>({term,compact:compactPartNumber(term)}));
 const compactQuery=compactPartNumber(query);
 target.replaceChildren();componentDetails.hidden=true;
 const branches=new Map();
 for(const [category,types] of libraryGroups){
   const matching=searchTerms.length?types.filter(type=>{
     if(!librarySearchIndex.has(type)){
       const source=sourceParts[type];
       const orderCodes=componentOrderCodes(source);
       const identifiers=[type.split(':').at(-1),source?.short,source?.model,source?.orderCode,source?.partNumber,...orderCodes,...(libraryAliases.get(type)??[])];
       const name=[
         type,category,...parts[type].slice(0,2),source?.short,source?.model,source?.manufacturer,source?.package,
         source?.source,source?.secondarySource?.name,source?.keywords,source?.orderCode,source?.partNumber,...orderCodes,...(libraryAliases.get(type)??[]),...(source?.pins||[])
       ].join(' ');
       librarySearchIndex.set(type,{text:librarySearchText(name),ids:identifiers.map(compactPartNumber).filter(Boolean)});
     }
     const {text,ids}=librarySearchIndex.get(type);
     return searchTerms.every(({term,compact})=>text.includes(term)||compact.length>=4&&ids.includes(compact))||
       compactQuery.length>=4&&ids.includes(compactQuery);
   }):types;
   if(!matching.length)continue;
   const exact=query&&compactQuery.length>=4?matching.findIndex(type=>librarySearchIndex.get(type).ids.includes(compactQuery)):-1;
   if(exact>0)matching.unshift(matching.splice(exact,1)[0]);
   const group=document.createElement('details'),heading=document.createElement('summary'),tiles=document.createElement('div');
   const labels=category.split(' / ');
   let parent=target,path='';
   for(const label of labels.slice(0,-1)){
     path+='/'+label;
     if(!branches.has(path)){
       const branch=document.createElement('details'),summary=document.createElement('summary');
       summary.textContent=label;branch.open=Boolean(query);branch.append(summary);parent.append(branch);branches.set(path,branch);
     }
     parent=branches.get(path);
   }
   heading.textContent=labels.at(-1)+' ('+matching.length+')';
   tiles.className='component-tiles';group.append(heading,tiles);parent.append(group);
   let rendered=0;
   const more=document.createElement('button');
   more.type='button';
   more.textContent='Show more';
   const appendBatch=()=>{
     const batch=matching.slice(rendered,rendered+24);
     for(const type of batch){
     const [name,value]=parts[type];
     const source=sourceParts[type]; const tile=button(tiles,source?.short||type,name);tile.dataset.partType=type;
     const dcSupport=dcSimulationSupport({type});
     const simulationNote=source?.acTransformer?'Ideal AC transformer · 230 V or 400 V primary and available correction taps':
       source?.modelId==='eti-delta-capacitor'?'AC delta capacitance · discharge resistors excluded':
       source?.modelId==='simulator-xgl-winding'?'DC and RLC transient · no frequency-dependent AC model':
       dcSupport==='unavailable'?'No DC simulation model':dcSupport==='drawing'?'Drawing symbol':
       dcSupport==='manual-contact'?'Ideal manual contacts · automatic tripping and protection dynamics are excluded':
       dcSupport==='manual-coil-contact'?'Ideal manual contacts · coil current and automatic operation are excluded':
       dcSupport==='manual-surge-alarm'?'Manual remote alarm · surge clamping is excluded':
       dcSupport==='steady-state-surge-device'?'Open surge path in steady-state analysis':'';
     tile.draggable=true;tile.title=[name,value,source?.package,source?.tolerance!=null?'Tolerance ±'+source.tolerance+'%':'',source?.pins.join(' / '),simulationNote].filter(Boolean).join(' · ');
     const preview=element('svg',{viewBox:source?.previewBounds||'-65 -45 130 90','aria-hidden':'true'},tile);
     symbol(preview,type);
     if(type===processBarType)for(const [i,{x,y}] of processStepOffsets.entries()){
       const step=element('g',{transform:'translate('+x+' '+y+')'},preview);
       symbol(step,processStepType,{Caption:'Step '+(i+1)});
     }
     tile.addEventListener('dragstart',e=>e.dataTransfer.setData('application/x-adigun-part',type));
     const reveal=()=>{componentDetails.textContent=tile.title;componentDetails.hidden=false};
     tile.addEventListener('mouseenter',reveal);tile.addEventListener('focus',reveal);
     tile.addEventListener('mouseleave',()=>{if(document.activeElement!==tile)componentDetails.hidden=true});
     tile.addEventListener('blur',()=>{if(!tile.matches(':hover'))componentDetails.hidden=true});
     }
     rendered+=batch.length;
     if(rendered<matching.length)group.append(more);else more.remove();
   };
   group.addEventListener('toggle',()=>{if(group.open&&!rendered)appendBatch()});
   more.addEventListener('click',appendBatch);
   if(query&&(matching.length===1||exact>=0))group.open=true;
 }
 if(!target.childElementCount)target.textContent='No matching components';
}
function toggleLibrary(open=componentPanel.hidden){
 componentPanel.hidden=!open;
 if(!componentPanel.hidden){renderLibrary();componentSearch.focus()}
}
function renderSpecifications(source,title='Source specifications'){
 const details=document.createElement('details'),heading=document.createElement('summary'),list=document.createElement('dl');
 heading.textContent=title;details.append(heading,list);
 function addSpecifications(record,prefix=''){
   for(const [name,entry] of Object.entries(record)){
     if(entry==null)continue;
     const label=prefix+name.replace(/[A-Z]/g,letter=>' '+letter.toLowerCase());
     if(Array.isArray(entry)&&entry.length&&entry.every(item=>item&&typeof item==='object'&&!Array.isArray(item))){
       entry.forEach((item,index)=>addSpecifications(item,`${label} ${index+1} / `));
       continue;
     }
     if(typeof entry==='object'&&!Array.isArray(entry)&&!Object.hasOwn(entry,'value')&&!Object.hasOwn(entry,'minimum')){
       addSpecifications(entry,label+' / ');
       continue;
     }
     const term=document.createElement('dt'),description=document.createElement('dd');
     term.textContent=label;
     const value=entry.value??(Object.hasOwn(entry,'minimum')?entry.minimum+'–'+entry.maximum:entry);
     const values=Array.isArray(value)?value:[value];
     values.forEach((item,index)=>{
       if(index)description.append(', ');
       const raw=typeof item==='object'?JSON.stringify(item):String(item);
       if(/^https:\/\//i.test(raw)){
         const link=document.createElement('a');link.href=raw;link.textContent='Source document';link.target='_blank';link.rel='noopener noreferrer';description.append(link);
       }else description.append(raw);
     });
     if(entry.unit)description.append(' '+entry.unit);
     list.append(term,description);
   }
 }
 addSpecifications(source.specifications);
 return details;
}
function updateSimulationReadout(){
 const readout=propertyFields.querySelector('[data-simulation-readout]');
 if(!readout)return;
 const partId=displayedPart?.id;
 const readings=run&&partId?dcResults.filter(result=>result.id===partId||result.displayId===partId).map(labeledSimulationReading):[];
 const value=[...new Set(readings.filter(Boolean))].join(' · ');
 readout.hidden=!value;
 if(readout.textContent!==value)readout.textContent=value;
}
function updatePropertyPanel(){
 if(propertyPanel.hidden)return;
 const part=doc.parts.find(item=>selection.has(item.id));
 const wire=part?undefined:doc.wires.find(item=>selection.has(item.id));
 if(part===displayedPart&&wire===displayedWire&&propertyFields.childElementCount&&(part||wire||
   (displayedDiagram===doc&&displayedFormat===doc.format))){
   if(part){
     syncPropertyGeometry(part);
     syncPropertyField(propertyPanel.elements.namedItem('designator'),part.designator);
     syncPropertyField(propertyPanel.elements.namedItem('value'),part.value);
     const caption=propertyPanel.elements.namedItem('source:Caption');
     if(caption&&caption.tagName!=='SELECT')syncPropertyField(caption,part.properties?.Caption??sourceParts[part.type].fields.Caption.default??'');
   }
   if(!part&&!wire){
     const nameField=propertyFields.querySelector('[data-sheet-name]');
     if(nameField)syncPropertyField(nameField,sheetName(doc,page));
   }
   const winding=propertyFields.querySelector('[data-winding-connection]');
   if(winding)winding.textContent='Winding connection · '+windingConnection(doc,part.id,run?relayStates:undefined);
   updateSimulationReadout();
   const liveVoltage=propertyFields.querySelector('[data-live-voltage]');
   if(liveVoltage){
     liveVoltage.closest('label').hidden=!setRunVoltage;
     if(!setRunVoltage)liveVoltage.value=liveVoltage.dataset.liveVoltage;
   }
   const momentary=propertyFields.querySelector('[data-momentary]');
   if(momentary)momentary.disabled=!run;
   const safety=propertyFields.querySelector('[data-safety-controls]');
   if(safety){
     safety.disabled=!run;
     for(const input of safety.querySelectorAll('input'))input.checked=safetyInput(part,input.dataset.safetyKey);
     safety.querySelector('output').textContent=run&&relayStates?.get(part.id)?'Enabled':'Inhibited';
   }
   return;
 }
 displayedPart=part;displayedWire=wire;displayedFormat=doc.format;displayedDiagram=doc;propertyFields.replaceChildren();
 if(wire){
   const heading=document.createElement('strong');heading.textContent='Wire style';propertyFields.append(heading);
   const width=document.createElement('input'),pattern=document.createElement('select'),relation=document.createElement('select');
   const custom=document.createElement('input'),color=document.createElement('input');
   width.type='number';width.min=1;width.max=12;width.step='any';width.placeholder='Default';width.name='wireWidth';
   width.value=wire.style?.width===undefined?'':wireAppearance(wire.style).strokeWidth;
   pattern.name='wirePattern';
   pattern.add(new Option('Relationship default',''));
   for(const option of Object.keys(wirePatterns))pattern.add(new Option(option,option));
   pattern.value=Object.hasOwn(wirePatterns,wire.style?.pattern)?wire.style.pattern:'';
   relation.name='wireRelationship';
   relation.add(new Option('None',''));
   const duplicates=new Map();
   for(const [key,{name,version,category}] of Object.entries(wireRelationships)){
     const caption=(category??(version?'ArchiMate '+version:'BPMN'))+' · '+name;
     const count=(duplicates.get(caption)??0)+1;
     duplicates.set(caption,count);
     relation.add(new Option(caption+(count>1?' ('+count+')':''),key));
   }
   relation.value=wire.style?.relationship??'';
   const wireCaption=document.createElement('input'),captionLabel=document.createElement('label');
   wireCaption.name='wireCaption';wireCaption.maxLength=160;
   function showCaption(value){
     const preset=Object.hasOwn(umlConnectors,relation.value)?umlConnectors[relation.value]:null;
     captionLabel.hidden=!preset;
     wireCaption.disabled=!preset;
     wireCaption.value=value??preset?.caption??'';
   }
   captionLabel.append('Wire caption',wireCaption);
   showCaption(wire.style?.caption);
   relation.onchange=()=>showCaption(relation.value===wire.style?.relationship?wire.style?.caption:undefined);
   color.type='color';color.name='wireColor';color.value=colorValue(wire.style?.color,'#09ed43');
   custom.type='checkbox';custom.name='wireCustomColor';custom.checked=Boolean(colorValue(wire.style?.color));
   color.oninput=()=>{custom.checked=true};
   for(const [caption,input] of [['Relationship',relation],['Line width (px)',width],['Line pattern',pattern],['Custom color',custom],['Line color',color]]){
     const label=document.createElement('label');label.append(caption,input);propertyFields.append(label);
   }
   propertyFields.append(captionLabel);
   if(wire.sourceConductor){
     const {sizeMm2,gaugeAwg}=wire.sourceConductor;
     propertyFields.append(renderSpecifications({specifications:{'Cross section':{value:sizeMm2,unit:'mm²'},
       'Wire gauge':gaugeAwg===undefined?null:{value:gaugeAwg,unit:'AWG'}}},'Source conductor'));
   }
   const apply=document.createElement('button');apply.textContent='Apply';propertyFields.append(apply);
   return;
 }
 if(!part){
   const heading=document.createElement('strong');heading.textContent='Diagram';propertyFields.append(heading);
   const nameLabel=document.createElement('label'),nameField=document.createElement('input');
   nameField.type='text';nameField.maxLength=80;nameField.dataset.sheetName='';
   nameField.defaultValue=sheetName(doc,page);
   nameField.onchange=()=>{
     const name=nameField.value.trim();
     nameField.value=name||sheetName(doc,page);
     if(name&&name!==sheetName(doc,page))edit(()=>{doc.name=name});
   };
   nameField.onkeydown=event=>{
     if(event.key==='Enter'){event.preventDefault();nameField.blur()}
   };
   nameLabel.append('Sheet name',nameField);propertyFields.append(nameLabel);
   const hint=document.createElement('p');
   hint.textContent='Select a component or wire to edit its properties.';
   propertyFields.append(hint);
   for(const [key,caption,defaultValue] of [['grid','Grid',true],['minorGrid','Minor grid dots',true],['connectionPoints','Connection points',true],['connectionArrows','Connection arrows',false],['guides','Routing guides',false],['pageView','Page view',false]]){
     const label=document.createElement('label'),input=document.createElement('input');
     input.type='checkbox';input.checked=doc.format?.[key]??defaultValue;
     input.onchange=()=>setDiagramFormat(key,input.checked);
     label.append(caption,input);propertyFields.append(label);
   }
   const background=colorValue(getComputedStyle(studio).getPropertyValue('--canvas').trim(),'#070e1f');
   for(const [key,caption,fallback] of [['gridColor','Grid color','#49718b'],['background','Background',background]]){
     const label=document.createElement('label'),input=document.createElement('input');
     input.type='color';input.value=colorValue(doc.format?.[key],fallback);
     input.onchange=()=>setDiagramFormat(key,input.value);
     label.append(caption,input);propertyFields.append(label);
   }
   for(const [key,caption,choices] of [
     ['paper','Paper size',[...Object.keys(paperSizes),'Custom']],
     ['orientation','Orientation',['Portrait','Landscape']]
   ]){
     const label=document.createElement('label'),field=document.createElement('select');
     field.dataset.diagramField=key;
     for(const choice of choices)field.add(new Option(choice,choice));
     field.value=choices.includes(doc.format?.[key])?doc.format[key]:choices[0];
     field.onchange=()=>setDiagramFormat(key,field.value);
     label.append(caption,field);propertyFields.append(label);
   }
   if(doc.format?.paper==='Custom'){
     for(const [key,caption,fallback] of [['paperWidth','Paper width (mm)',210],['paperHeight','Paper height (mm)',297]]){
       const label=document.createElement('label'),input=document.createElement('input');
       input.type='number';input.min=25;input.max=2000;input.step='any';input.required=true;
       input.value=doc.format[key]??fallback;
       input.onchange=()=>{if(input.reportValidity())setDiagramFormat(key,input.valueAsNumber)};
       label.append(caption,input);propertyFields.append(label);
     }
   }
   const imageLabel=document.createElement('label'),image=document.createElement('input');
   image.type='file';image.accept='image/png,image/jpeg,image/webp';
   image.onchange=()=>{
     const file=image.files?.[0];
     if(!file)return;
     if(file.size>1048576){notice('Choose a background image up to 1 MiB');return}
     const currentPage=doc,currentFormat=doc.format,reader=new FileReader();
     reader.onerror=()=>notice('Could not read the background image');
     reader.onload=()=>{
       if(doc!==currentPage||doc.format!==currentFormat||image.files?.[0]!==file)return;
       const url=backgroundImageUrl(reader.result);
       if(url)setDiagramFormat('backgroundImage',url);
       else notice('Choose a PNG, JPEG, or WebP image');
     };
     reader.readAsDataURL(file);
   };
   imageLabel.append('Background image',image);propertyFields.append(imageLabel);
   if(backgroundImageUrl(doc.format?.backgroundImage)){
     const remove=document.createElement('button');remove.type='button';remove.textContent='Remove background image';
     remove.onclick=()=>edit(()=>{doc.format={...doc.format};delete doc.format.backgroundImage});
     propertyFields.append(remove);
   }
   const reset=document.createElement('button');reset.type='button';reset.textContent='Reset diagram appearance';
   reset.onclick=()=>edit(()=>{delete doc.format});propertyFields.append(reset);
   propertyFields.append('Snap grid · 20 px');
   return;
 }
 const heading=document.createElement('strong');heading.textContent=parts[part.type][0];propertyFields.append(heading);
 const readout=document.createElement('output');
 readout.dataset.simulationReadout='';
 readout.setAttribute('aria-label','Simulation result');
 propertyFields.append(readout);
 updateSimulationReadout();
 const source=sourceParts[part.type];
 const numericVoltage=String(part.value).trim().match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*V?$/i);
 if(isDcSource(part)&&numericVoltage){
   const label=document.createElement('label'),input=document.createElement('input');
   label.hidden=!setRunVoltage;
   input.type='number';input.step='any';input.required=true;
   input.dataset.liveVoltage=String(Number(numericVoltage[1]));
   input.value=String(runVoltages.get(part.id)??input.dataset.liveVoltage);
   input.onchange=()=>{
     if(!setRunVoltage||!input.reportValidity())return;
     try{setRunVoltage(part.id,input.valueAsNumber)}
     catch(error){input.value=String(runVoltages.get(part.id)??Number(numericVoltage[1]));notice(error.message)}
   };
   label.append('Run voltage (V)',input);propertyFields.append(label);
 }
 if(source){
   if(['catalog-safety-relay','safety-dual-relay'].includes(source.modelId)){
     const controls=document.createElement('fieldset'),legend=document.createElement('legend');
     controls.dataset.safetyControls='';controls.disabled=!run;legend.textContent='Operate during Run';controls.append(legend);
     for(const [key,caption] of [['channelAClosed','Channel A closed'],['channelBClosed','Channel B closed'],['reset','Reset pressed']]){
       const label=document.createElement('label'),input=document.createElement('input');
       input.type='checkbox';input.dataset.safetyKey=key;input.checked=safetyInput(part,key);
       input.onchange=()=>{
         if(!run||!recalculateRun)return;
         const overrides=safetyInputs.get(part.id)??{};
         safetyInputs.set(part.id,{...overrides,[key]:input.checked});
         try{recalculateRun();draw()}
         catch(error){toggleRun(false);notice(error.message)}
       };
       label.append(caption,input);controls.append(label);
     }
     const result=document.createElement('output');
     result.textContent=run&&relayStates?.get(part.id)?'Enabled':'Inhibited';
     controls.append(result);propertyFields.append(controls);
   }
   if(source.normallyClosed!==undefined){
     const momentary=document.createElement('button');
     momentary.type='button';momentary.dataset.momentary='';momentary.textContent='Hold '+source.short;
     momentary.disabled=!run;
     const setPressed=pressed=>{
       if(!run||!recalculateRun)return;
       if(pressed)relayStates.set(part.id,true);
       else relayStates.delete(part.id);
       try{recalculateRun();draw()}
       catch(error){toggleRun(false);notice(error.message)}
     };
     momentary.onpointerdown=event=>{
       if(event.button!==0)return;
       momentary.setPointerCapture(event.pointerId);setPressed(true);
     };
     momentary.onlostpointercapture=()=>setPressed(false);
     momentary.onkeydown=event=>{
       if(event.key!==' '&&event.key!=='Enter')return;
       event.preventDefault();event.stopPropagation();
       if(!event.repeat)setPressed(true);
     };
     momentary.onkeyup=event=>{
       if(event.key!==' '&&event.key!=='Enter')return;
       event.preventDefault();event.stopPropagation();setPressed(false);
     };
     momentary.onblur=()=>{if(relayStates?.get(part.id))setPressed(false)};
     propertyFields.append(momentary);
   }
   if(['six-terminal-windings','sew-documented-induction-motor','sps-weg-motor'].includes(source.modelId)){
     const winding=document.createElement('p');
     winding.dataset.windingConnection='';
     winding.textContent='Winding connection · '+windingConnection(doc,part.id,run?relayStates:undefined);
     propertyFields.append(winding);
   }
   const specs=document.createElement('p');specs.textContent=[source.source,source.manufacturer,source.model,source.package].filter(Boolean).join(' · ');propertyFields.append(specs);
   if(source.secondarySource){const provenance=document.createElement('p');provenance.textContent='Catalog: '+source.secondarySource.name+' · Drawing and continuity: '+source.source;propertyFields.append(provenance)}
   if(source.numberingNote){const note=document.createElement('p');note.textContent=source.numberingNote;propertyFields.append(note)}
   if(source.documentation){const note=document.createElement('p');note.textContent=source.documentation;propertyFields.append(note)}
   if(source.tolerance!=null){
   const tolerance=document.createElement('label'),input=document.createElement('input');
   tolerance.textContent='Tolerance (%)';input.name='tolerance';input.type='number';input.min=0;input.max=100;input.step='any';input.value=part.tolerance??source.tolerance;tolerance.append(input);propertyFields.append(tolerance);}
   if(isImageStencil(part.type)){
     const label=document.createElement('label'),input=document.createElement('input');
     input.type='file';input.accept='image/png,image/jpeg,image/webp';
     input.onchange=()=>{
       const file=input.files?.[0];
       if(!file)return;
       if(file.size>1048576){notice('Choose an image up to 1 MiB');return}
       const currentPage=doc,reader=new FileReader();
       reader.onerror=()=>notice('Could not read the image');
       reader.onload=()=>{
         if(doc!==currentPage||displayedPart!==part||!input.isConnected||input.files?.[0]!==file)return;
         const url=backgroundImageUrl(reader.result);
         if(!url){notice('Choose a PNG, JPEG, or WebP image');return}
         edit(()=>{part.properties={...part.properties,Image:url};displayedPart=null});
       };
       reader.readAsDataURL(file);
     };
     label.append('Replace image',input);propertyFields.append(label);
     if(backgroundImageUrl(part.properties?.Image)){
       const reset=document.createElement('button');reset.type='button';reset.textContent='Restore source image';
       reset.onclick=()=>edit(()=>{delete part.properties.Image;displayedPart=null});
       propertyFields.append(reset);
     }
   }
   for(const [key,schema] of Object.entries(source.fields||{})){
     if(!['string','choice','number'].includes(schema.type))continue;
     const label=document.createElement('label');
     const cpuSelection=key==='backplaneCpu'&&(source.inputModule||source.outputModule||source.analogModule||source.thermalModule);
     const coilSelection=key==='linkedCoilId';
     const field=document.createElement(schema.type==='choice'||cpuSelection||coilSelection?'select':schema.multiline?'textarea':'input');
     if(schema.multiline){field.rows=5;field.spellcheck=false}
     const caption=key.replace(/[A-Z]/g,char=>' '+char.toLowerCase());
     label.textContent=schema.label??(caption[0].toUpperCase()+caption.slice(1));field.name='source:'+key;
     if(schema.type==='number'){field.type='number';field.step=schema.integer?'1':'any';if(schema.min!==undefined)field.min=schema.min;if(schema.max!==undefined)field.max=schema.max}
     if(schema.type==='choice')for(const [value,text] of Object.entries(schema.choices))field.add(new Option(text,value));
     if(cpuSelection){
       field.add(new Option('Select compatible CPU',''));
       for(const cpu of backplaneCpuCandidates(doc,part)){
         field.add(new Option(cpu.designator+' · '+parts[cpu.type][1],'id:'+cpu.id));
       }
       const linked=resolveBackplaneCpu(doc,part),stored=part.properties?.backplaneCpu;
       if(stored&&!linked)field.add(new Option('Unavailable CPU',stored));
       field.value=linked?'id:'+linked.id:stored??'';
     }else if(coilSelection){
       field.add(new Option('Manual contact',''));
       for(const coil of doc.parts.filter(isSpsAuxiliaryCoil))field.add(new Option(coil.designator,coil.id));
       const stored=part.properties?.linkedCoilId??'';
       if(stored&&![...field.options].some(option=>option.value===stored))field.add(new Option('Unavailable coil',stored));
       field.value=stored;
     }else field.value=part.properties?.[key]??schema.default??'';
     field.dataset.initialSourceValue=field.value;
     if(key==='Caption'&&field.tagName!=='SELECT')field.defaultValue=field.value;
     if(Number.isInteger(schema.maximumLength))field.maxLength=schema.maximumLength;
     if(source.logical&&/^(?:#[0-9a-f]{3,8}|none|currentColor)$/i.test(schema.default))field.pattern='(?:#[0-9a-fA-F]{3,8}|none|currentColor)';
     label.append(field);propertyFields.append(label);
   }
 }
 for(const [label,key] of [['Designator','designator'],['Value','value']]){
   const field=document.createElement('label'),input=document.createElement('input');
   field.textContent=label;input.name=key;input.defaultValue=part[key];input.required=key==='designator'&&Boolean(part.designator);
   field.append(input);propertyFields.append(field);
 }
 const submit=document.createElement('button');submit.textContent='Apply';propertyFields.append(submit);
 const symbolFields=document.createElement('details'),symbolHeading=document.createElement('summary');
 symbolHeading.textContent='Style';symbolFields.append(symbolHeading);propertyFields.insertBefore(symbolFields,submit);
 const symbolColor=document.createElement('input'),customSymbolColor=document.createElement('input'),opacity=document.createElement('input');
 symbolColor.type='color';symbolColor.name='symbolColor';symbolColor.value=colorValue(part.symbolStyle?.color,'#f3f7ff');
 customSymbolColor.type='checkbox';customSymbolColor.name='customSymbolColor';customSymbolColor.checked=Boolean(colorValue(part.symbolStyle?.color));
 symbolColor.oninput=()=>{customSymbolColor.checked=true};
 opacity.type='number';opacity.name='symbolOpacity';opacity.min=20;opacity.max=100;opacity.step='any';
 const currentOpacity=componentSymbolStyle(part.symbolStyle??{}).opacity;
 opacity.value=currentOpacity?Number(currentOpacity)*100:'';
 opacity.placeholder='100';
 for(const [caption,field] of [['Custom symbol color',customSymbolColor],['Symbol color',symbolColor],['Symbol opacity (%)',opacity]]){
   const label=document.createElement('label');label.append(caption,field);symbolFields.append(label);
 }
 const style=document.createElement('details'),styleHeading=document.createElement('summary');
 styleHeading.textContent='Text';style.append(styleHeading);propertyFields.insertBefore(style,submit);
 const fontLabel=document.createElement('label'),font=document.createElement('select');
 font.name='labelFont';
 for(const option of Object.keys(labelFonts))font.add(new Option(option,option));
 font.value=Object.hasOwn(labelFonts,part.labelStyle?.font)?part.labelStyle.font:'System';
 fontLabel.append('Font',font);style.append(fontLabel);
 const sizeLabel=document.createElement('label'),size=document.createElement('input');
 size.type='number';size.name='labelSize';size.min=10;size.max=72;size.step='any';
 size.value=part.labelStyle?.size??'';size.placeholder='Default';
 sizeLabel.append('Size (px)',size);style.append(sizeLabel);
 for(const [key,caption] of [['bold','Bold'],['italic','Italic'],['underline','Underline'],['strikethrough','Strikethrough'],['customColor','Custom color']]){
   const label=document.createElement('label'),field=document.createElement('input');
   field.type='checkbox';field.name='label:'+key;
   field.checked=key==='customColor'?Boolean(colorValue(part.labelStyle?.color)):part.labelStyle?.[key]===true;
   label.append(caption,field);style.append(label);
 }
 const colorLabel=document.createElement('label'),color=document.createElement('input');
 color.type='color';color.name='labelColor';color.value=colorValue(part.labelStyle?.color,'#f3f7ff');
 color.oninput=()=>{style.querySelector('[name="label:customColor"]').checked=true};
 colorLabel.append('Font color',color);style.append(colorLabel);
 const arrange=document.createElement('details'),arrangeHeading=document.createElement('summary');
 arrangeHeading.textContent='Arrange';arrange.append(arrangeHeading);propertyFields.insertBefore(arrange,submit);
 for(const [key,caption,value,step] of [['x','X',part.x,20],['y','Y',part.y,20],['r','Angle',part.r??0,90]]){
   const input=document.createElement('input'),label=document.createElement('label');
   input.type='number';input.name=key;input.defaultValue=String(value);input.step=step;input.required=true;
   input.disabled=part.locked===true;
   label.append(caption,input);arrange.append(label);
 }
 for(const [key,caption] of [['fx','Flip horizontal'],['fy','Flip vertical']]){
   const input=document.createElement('input'),label=document.createElement('label');
   input.type='checkbox';input.name=key;input.defaultChecked=part[key]===-1;
   input.disabled=part.locked===true;
   label.append(caption,input);arrange.append(label);
 }
 if(part.type==='electrocad:user.drawn-symbol'){
   part.customTerminals.forEach((terminal,index)=>{
     const label=document.createElement('label'),input=document.createElement('input');
     input.name='terminal:'+index;input.value=terminal.label;
     label.append('Terminal '+terminal.id,input);propertyFields.insertBefore(label,submit);
   });
 }
 if(source?.pins?.length){
   const terminals=Object.fromEntries(source.pins.map((pin,index)=>{
     const terminal=source.terminals?.[index];
     const details=new Set([terminal?.name??terminal?.description,terminal?.label,terminal?.id,
       terminal?.kind??terminal?.electricalType,terminal?.direction,terminal?.leadColor].filter(value=>value&&value!==pin));
     return [`${index+1}. ${pin}`,[...details].join(' · ')||'Connection point'];
   }));
   propertyFields.append(renderSpecifications({specifications:terminals},'Terminals'));
 }
 if(source?.specifications)propertyFields.append(renderSpecifications(source));
 if(source){
   const evidence={
     revision:source.revision,
     datasheet:source.datasheet,
     license:source.license,
     catalogInductance:source.inductance===undefined?undefined:{value:source.inductance,unit:'µH'},
     modelStatus:source.modelStatus,
     schematic:source.schematic,
     references:source.evidence
   };
   if(Object.values(evidence).some(value=>value!=null)){
     propertyFields.append(renderSpecifications({specifications:evidence},'Source references'));
   }
   const connections=(source.wiring??[]).map(group=>group.map(index=>source.pins[index]).join(' ↔ '));
   if(source.changeover){
     const {common,normallyClosed,normallyOpen}=source.changeover;
     connections.push(`Released: ${source.pins[common]} ↔ ${source.pins[normallyClosed]}`,
       `Energized: ${source.pins[common]} ↔ ${source.pins[normallyOpen]}`);
   }
   if(source.switchedContacts){
     for(const [state,groups] of Object.entries(source.switchedContacts)){
       const label=source.contactStateProperty==='tripped'?(state==='released'?'healthy':'tripped'):state;
       for(const group of groups)connections.push(label+' · '+group.map(index=>source.pins[index]).join(' ↔ '));
     }
   }
   if(connections.length){
     const specifications={paths:connections};
     if(source.knife)specifications.condition='Contacts closed';
     propertyFields.append(renderSpecifications({specifications},'Internal connections'));
   }
 }
}
function syncPropertyField(field,current){
 const value=String(current??'');
 if(field.defaultValue===value)return;
 const pristine=field.value===field.defaultValue&&!field.validity.badInput;
 field.defaultValue=value;
 if(field.dataset.initialSourceValue!==undefined)field.dataset.initialSourceValue=value;
 if(pristine)field.value=value;
}
function setComponentDesignator(part,value){
 const next=value.trim();
 if(!next||next===part.designator)return;
 for(const module of doc.parts){
   const reference=String(module.properties?.backplaneCpu??'').trim();
   if(!reference||reference.startsWith('id:')||(reference!==part.designator&&reference!==next))continue;
   const cpu=resolveBackplaneCpu(doc,module);
   if(cpu)module.properties={...module.properties,backplaneCpu:'id:'+cpu.id};
 }
 part.designator=next;
}
function syncPropertyGeometry(part){
 for(const key of ['x','y','r'])syncPropertyField(propertyPanel.elements.namedItem(key),part[key]??0);
 for(const key of ['fx','fy']){
   const field=propertyPanel.elements.namedItem(key);
   const checked=part[key]===-1;
   if(field.defaultChecked===checked)continue;
   const pristine=field.checked===field.defaultChecked;
   field.defaultChecked=checked;
   if(pristine)field.checked=checked;
 }
}
function toggleProperties(open=propertyPanel.hidden){
 propertyPanel.hidden=!open;
 const launcher=$('showProperties');
 launcher.hidden=open;
 launcher.setAttribute('aria-expanded',String(open));
 if(open)updatePropertyPanel();
 layoutHud();
}
componentSearch.addEventListener('input',renderLibrary);
$('collapseLibrary').onclick=()=>{componentPanel.hidden=true};
$('showProperties').onclick=()=>{toggleProperties(true);$('collapseProperties').focus()};
$('collapseProperties')?.addEventListener('click',()=>{toggleProperties(false);$('showProperties').focus()});
propertyPanel.addEventListener('submit',e=>{
 e.preventDefault();
 const values=new FormData(propertyPanel);
 if(displayedWire){
   const wire=displayedWire;
   edit(()=>{
     const style={};
     if(values.get('wireWidth'))style.width=Number(values.get('wireWidth'));
     if(Object.hasOwn(wireRelationships,values.get('wireRelationship')))style.relationship=values.get('wireRelationship');
     if(Object.hasOwn(umlConnectors,style.relationship)&&values.has('wireCaption'))style.caption=String(values.get('wireCaption')).slice(0,160);
     if(values.get('wirePattern'))style.pattern=values.get('wirePattern');
     if(values.has('wireCustomColor'))style.color=colorValue(values.get('wireColor'));
     if(Object.keys(style).length)wire.style=style;
     else delete wire.style;
     displayedWire=null;
   });
   return;
 }
 if(!displayedPart)return;
 const part=displayedPart;
 const target=snapped({x:Number(values.get('x')),y:Number(values.get('y'))});
 const orientation={r:((Number(values.get('r'))%360)+360)%360,fx:values.has('fx')?-1:1,fy:values.has('fy')?-1:1};
 const members=movableGroupMembers();
 const geometryChanged=(
   target.x!==part.x||target.y!==part.y||orientation.r!==(part.r??0)||orientation.fx!==(part.fx??1)||orientation.fy!==(part.fy??1)
 );
 if(!part.locked&&!members.has(part.id)&&geometryChanged){notice('Unlock the components before editing their geometry');return}
 const before=clone(doc),previous=JSON.stringify(part);
 setComponentDesignator(part,String(values.get('designator')));
 part.value=String(values.get('value')).trim();
 const symbolStyle={};
 if(values.has('customSymbolColor'))symbolStyle.color=colorValue(values.get('symbolColor'));
 if(values.get('symbolOpacity')&&Number(values.get('symbolOpacity'))!==100)symbolStyle.opacity=Number(values.get('symbolOpacity'))/100;
 if(Object.keys(symbolStyle).length)part.symbolStyle=symbolStyle;
 else delete part.symbolStyle;
 const labelStyle={font:values.get('labelFont')};
 if(values.get('labelSize'))labelStyle.size=Number(values.get('labelSize'));
 if(values.has('label:customColor'))labelStyle.color=colorValue(values.get('labelColor'));
 for(const key of ['bold','italic','underline','strikethrough'])if(values.has('label:'+key))labelStyle[key]=true;
 if(labelStyle.font==='System'&&Object.keys(labelStyle).length===1)delete part.labelStyle;
 else part.labelStyle=labelStyle;
 if(members.has(part.id)&&geometryChanged)applyComponentGeometry(part,target,orientation,members);
 if(values.has('tolerance')){
   const tolerance=Number(values.get('tolerance'));
   if(tolerance!==(part.tolerance??sourceParts[part.type]?.tolerance))part.tolerance=tolerance;
 }
 if(part.type==='electrocad:user.drawn-symbol')part.customTerminals.forEach((terminal,index)=>{
   terminal.label=String(values.get('terminal:'+index)).trim()||terminal.id;
 });
 const properties=Object.fromEntries([...values].filter(([key,value])=>
   key.startsWith('source:')&&value!==propertyPanel.elements.namedItem(key).dataset.initialSourceValue
 ).map(([key,value])=>[key.slice(7),value]));
 if(Object.keys(properties).length)part.properties={...part.properties,...properties};
 if(JSON.stringify(part)!==previous){displayedPart=null;record(before)}
});
function closeInspector(){
 if(form.contains(document.activeElement))document.activeElement.blur();
 form.hidden=true;
 inspectedPart=undefined;
}
function closePanels(){
 const focused=document.activeElement;
 if(flyout.contains(focused))focused.blur();
 document.querySelector('#toolbar [data-action="More tools"]')?.setAttribute('aria-expanded','false');
 flyout.hidden=true;closeInspector();
 refreshSimulationPanel=undefined;
}
const popoverOrigins=new WeakMap();
function positionPopover(el){
 const {x,y}=popoverOrigins.get(el);
 el.style.left=Math.max(4,Math.min(innerWidth-el.offsetWidth-6,x))+'px';
 if(el===flyout){
   const top=Math.max(4,Math.min(innerHeight-126,y));
   el.style.top=top+'px';
   el.style.maxHeight=Math.max(0,innerHeight-top-6)+'px';
 }else el.style.top=Math.max(4,Math.min(innerHeight-el.offsetHeight-6,y))+'px';
}
function popover(el,x,y){
 popoverOrigins.set(el,{x,y});
 el.hidden=false;
 positionPopover(el);
}
function renderFreehandPreview(stroke){
 const {points,brush}=stroke;
 if(!stroke.preview?.isConnected){
   stroke.preview=element('polyline',{fill:'none',stroke:brush.color,'stroke-width':brush.width,
     'stroke-opacity':brush.opacity/100,'stroke-linecap':'round','stroke-linejoin':'round','pointer-events':'none',
     'data-freehand-preview':''});
 }
 stroke.preview.setAttribute('points',points.map(({x,y})=>x+','+y).join(' '));
}
function sampleFreehand(stroke,position){
 const point={x:Math.round(position.x*10)/10,y:Math.round(position.y*10)/10};
 if(stroke.erased){
   const last=stroke.last??point;
   const distance=Math.hypot(point.x-last.x,point.y-last.y);
   const steps=Math.max(1,Math.min(64,Math.ceil(distance*view.k/6)));
   const previousCount=stroke.erased.size;
   for(const [index,graphic] of (doc.graphics??[]).entries()){
     if(graphic.freehand!==true||stroke.erased.has(index))continue;
     const radius=7/view.k+(graphic.strokeWidth??2)/2,points=graphic.points??[];
     for(let step=0;step<=steps&&!stroke.erased.has(index);step++){
       const x=last.x+(point.x-last.x)*step/steps,y=last.y+(point.y-last.y)*step/steps;
       for(let i=1;i<points.length;i++){
         const a=points[i-1],b=points[i],dx=b.x-a.x,dy=b.y-a.y,length=dx*dx+dy*dy;
         const t=length?Math.max(0,Math.min(1,((x-a.x)*dx+(y-a.y)*dy)/length)):0;
         if(Math.hypot(x-a.x-t*dx,y-a.y-t*dy)<=radius){stroke.erased.add(index);break}
       }
     }
   }
   stroke.last=point;
   if(stroke.erased.size!==previousCount)draw();
 }else{
   const last=stroke.points.at(-1);
   if(last&&Math.hypot(point.x-last.x,point.y-last.y)*view.k<1)return;
   if(stroke.points.length>=2048)return;
   stroke.points.push(point);renderFreehandPreview(stroke);
 }
}
canvas.addEventListener('pointerdown',e=>{
 if(drag||(e.button!==0&&e.button!==1))return;
 closePanels();
 const a=point(e),partId=e.target.closest('[data-part]')?.dataset.part,wireId=e.target.dataset.wire;
 const linkedPart=(e.ctrlKey||e.metaKey)&&partId?doc.parts.find(p=>p.id===partId):null;
 const destination=linkedPart?.type===linkAnnotationType?linkedPart.properties?.Destination??defaultLinkUrl:linkedPart?.link;
 if(e.button===1||space||mode==='Pan'){
   e.preventDefault();
   if(space)spacePanned=true;
   drag={kind:'pan',x:e.clientX-view.x,y:e.clientY-view.y};
 }
 else if(mode==='Edit Waypoints'){
   const handle=waypointHandles.get(e.target);
   if(!handle){
     if(!e.shiftKey)selection.clear();
     if(wireId)selection.add(wireId);
     const now=performance.now(),previous=lastWaypointClick;
     lastWaypointClick=wireId?{wireId,x:a.x,y:a.y,time:now}:undefined;
     if(wireId&&previous?.wireId===wireId&&now-previous.time<420&&Math.hypot(previous.x-a.x,previous.y-a.y)*view.k<9){
       lastWaypointClick=undefined;
       const wire=doc.wires.find(wire=>wire.id===wireId),stop=wire&&atWire(wire,a);
       if(stop&&!stop.junction&&!stop.endpointKey&&!wire.via?.some(point=>point.x===stop.target.x&&point.y===stop.target.y)){
         edit(()=>insertWireStop(wire,stop,stop.target));return;
       }
     }
     draw();return;
   }
   lastWaypointClick=undefined;
   const {wire,point,index}=handle;
   if(e.altKey){
     if(!point.j&&index!==undefined)edit(()=>wire.via.splice(index,1));
     return;
   }
   const anchors=point.j?doc.wires.flatMap(wire=>[wire.a,wire.b,...(wire.via??[])].filter(anchor=>anchor.j===point.j)):[point];
   const key=point===wire.a?'a':'b';
   const wireEndpoint=index===undefined&&!point.j&&!wire.continuations?.some(link=>link.side===key)?{wire,key}:null;
   e.preventDefault();
   drag={kind:'waypoint',a,origin:{x:point.x,y:point.y},anchors,wireEndpoint,before:clone(doc)};
 }
 else if(isMeasurementMode()){
   const end=measurementPoint(a);
   if(!measurement||measurement.complete){measurement={start:end,end,complete:false};notice('Click the second measurement point')}
   else if(mode==='Add Dimension'){
     const start=measurement.start,deltaX=end.x-start.x,deltaY=end.y-start.y;
     if(!deltaX&&!deltaY){notice('Choose a different endpoint');return}
     measurement=undefined;
     place(linearDimensionType,start,{deltaX,deltaY});
     notice('Dimension added');
   }else{measurement={...measurement,end,complete:true};notice(measurementText(measurement.start,end))}
   renderMeasurement();
   return;
 }
 else if(mode==='Freehand'){
   e.preventDefault();
   drag={kind:'freehand',brush:freehandBrush,points:[],...(freehandBrush.erase?{erased:new Set()}:{})};
   sampleFreehand(drag,a);
 }
 else if(placementFragment){
   const fragment=placementFragment,target=snapped(a);
   const anchor=snapped(fragment.parts.reduce((sum,part)=>({
     x:sum.x+part.x/fragment.parts.length,y:sum.y+part.y/fragment.parts.length
   }),{x:0,y:0}));
   choose(null);duplicate(fragment,{x:target.x-anchor.x,y:target.y-anchor.y});return;
 }
 else if(placement){place(placement,a,placementProperties);choose(null);return}
 else if(pending){
   const destination=atPin(a),target=wireTarget(a);
   const {start,via}=pending;
   if(destination?.part===start.part&&destination.pin===start.pin)return;
   if(destination||target){
     edit(()=>{doc.wires.push({id:id(),a:start,b:destination||join(target.wire,target.hit),via,bend});pending=null});
   }else if(e.altKey&&!partId&&doc.format?.copyOnConnect===true){
     e.preventDefault();connectToCopy(a);
   }else{
     const previous=via.at(-1)||endpoint(doc,start);
     for(const next of route(previous,snapped(a),bend).slice(1)){
       const last=via.at(-1)||previous;
       if(last.x!==next.x||last.y!==next.y)via.push(next);
     }
     cursor=a;draw();
   }
   return;
 }
 else if(destination){
   const url=linkAnnotationUrl(destination);
   if(url)window.open(url,'_blank','noopener,noreferrer');
   else notice('Enter an HTTP or HTTPS destination.');
   return;
 }
 else if(e.detail<2&&atPin(a)){hover=atPin(a);pending={start:hover,via:[]};cursor=a;draw();return}
 else if(partId){ const now=performance.now(); if(lastPartClick?.id===partId&&now-lastPartClick.time<420){lastPartClick=null;openInspector(doc.parts.find(p=>p.id===partId),e.clientX,e.clientY);return} lastPartClick={id:partId,time:now};
   if(!selection.has(partId)){if(!e.shiftKey)selection.clear();addSelectedPart(doc.parts.find(part=>part.id===partId))}
   draw();
   const members=movableGroupMembers();
   if(!members.has(partId))return;
   drag=selectionDrag(a,members);
 }
 else if(wireId){
   if(!selection.has(wireId)&&!e.shiftKey)selection.clear();
   selection.add(wireId);draw();
   drag=selectionDrag(a,movableGroupMembers(),wireId);
   if(!drag)return;
 }
 else{if(!e.shiftKey)selection.clear();drag={kind:'box',a,x:e.clientX,y:e.clientY};draw()}
 drag.pointerId=e.pointerId;
 canvas.setPointerCapture(e.pointerId);
});
function selectionDrag(a,members,requiredWireId){
 const movingParts=doc.parts.filter(part=>members.has(part.id));
 const originalPositions=new Map(movingParts.map(part=>[part.id,{x:part.x,y:part.y}]));
 // The plan uses a unit shift to distinguish movable routes. Pointer movement supplies the actual offset.
 const freeShift={x:1,y:0};
 const movement=new Map([...members].map(id=>[id,freeShift]));
 const selected=new Set(visibleCanvasItems().wires.filter(wire=>selection.has(wire.id)).map(wire=>wire.id));
 const wirePlan=wireTranslationPlan(doc.wires,movement,{selected,freeShift});
 if(requiredWireId&&!wirePlan.some(({index})=>doc.wires[index].id===requiredWireId))return null;
 return {kind:'move',a,before:clone(doc),members,movingParts,originalPositions,wirePlan};
}
canvas.addEventListener('pointermove',e=>{
 if(drag&&e.pointerId!==drag.pointerId)return;
 cursor=point(e);
 if(drag?.kind==='pan'){
   view.x=e.clientX-drag.x;view.y=e.clientY-drag.y;
   cursor=point(e);hover=atPin(cursor);
   applyView();applyDiagramFormat();updateCanvasScrollbars();renderWireInteraction();return;
 }
 if(drag?.kind==='waypoint'||drag?.kind==='move'){
   const delta=snapped({x:cursor.x-drag.a.x,y:cursor.y-drag.a.y});
   if(drag.wireEndpoint){
     const {wire,key}=drag.wireEndpoint;
     drag.dropTarget=Math.hypot(cursor.x-drag.a.x,cursor.y-drag.a.y)*view.k>=3?wireEndpointTarget(wire,key,cursor):null;
   }
   if(delta.x===(drag.delta?.x??0)&&delta.y===(drag.delta?.y??0)){
     if(drag.wireEndpoint)renderWireInteraction();
     return;
   }
   drag.delta=delta;
   if(drag.kind==='waypoint'){
     const next={x:drag.origin.x+delta.x,y:drag.origin.y+delta.y};
     for(const anchor of drag.anchors)Object.assign(anchor,next);
   }else{
     for(const part of drag.movingParts){
       const original=drag.originalPositions.get(part.id);
       part.x=original.x+delta.x;part.y=original.y+delta.y;
     }
     translateWireRoutes(doc.wires,drag.before.wires,drag.wirePlan,delta);
   }
   drag.moved=Boolean(delta.x||delta.y);draw();return;
 }
 if(mode==='Edit Waypoints')return;
 if(isMeasurementMode()){
   if(measurement&&!measurement.complete){measurement.end=measurementPoint(cursor);renderMeasurement()}
   return;
 }
 if(drag?.kind==='freehand'){sampleFreehand(drag,cursor);return}
 if(drag?.kind==='box'){
   const box=$('marquee');box.removeAttribute('hidden');
   const corner=canvasPoint(Math.min(e.clientX,drag.x),Math.min(e.clientY,drag.y));
   for(const [key,value] of Object.entries({...corner,width:Math.abs(e.clientX-drag.x),height:Math.abs(e.clientY-drag.y)}))box.setAttribute(key,value);
   return;
 }
 const next=atPin(cursor);
 if(pending||next?.part!==hover?.part||next?.pin!==hover?.pin){
   hover=next;renderWireInteraction();
 }
});
function finish(e){
 if(!drag||e.pointerId!==drag.pointerId)return;
 if(drag.kind==='freehand'){
   const stroke=drag;
   sampleFreehand(stroke,point(e));drag=null;
   if(stroke.erased?.size){
     edit(()=>{doc.graphics=doc.graphics.filter((_,index)=>!stroke.erased.has(index))});
   }else if(!stroke.erased&&stroke.points.length>1){
     const [first]=stroke.points,last=stroke.points.at(-1);
     edit(()=>{
       doc.graphics??=[];
       doc.graphics.push({kind:'polyline',freehand:true,points:stroke.points,
         x1:first.x,y1:first.y,x2:last.x,y2:last.y,color:stroke.brush.color,
         opacity:stroke.brush.opacity/100,strokeWidth:stroke.brush.width});
     });
   }else draw();
   return;
 }
 if(drag?.kind==='move'&&drag.moved){
   lastPartClick=null;
   for(const p of doc.parts)if(drag.members.has(p.id)&&!drag.members.has(p.containerId))assignContainer(doc.parts,p);
   record(drag.before);
 }
 if(drag.kind==='waypoint'){
   const active=drag;
   drag=null;
   if(active.wireEndpoint){
     const {wire,key}=active.wireEndpoint,position=point(e);
     const target=Math.hypot(position.x-active.a.x,position.y-active.a.y)*view.k>=3?wireEndpointTarget(wire,key,position):null;
     if(target){
       wire[key]=target.terminal??join(target.wire,target.hit);
       active.moved=true;
     }
     renderWireInteraction();
   }
   if(active.moved)record(active.before);
   return;
 }
 if(drag?.kind==='box'){
   const a=drag.a,b=point(e);
   const left=Math.min(a.x,b.x),right=Math.max(a.x,b.x),top=Math.min(a.y,b.y),bottom=Math.max(a.y,b.y);
   const intersects=(x1,y1,x2=x1,y2=y1)=>x2>=left&&x1<=right&&y2>=top&&y1<=bottom;
   const visible=visibleCanvasItems();
   const crossedSymbols=new Set();
   if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>2){
     for(const node of world.querySelectorAll('[data-part]')){
       const bounds=node.querySelector('.part-symbol')?.getBoundingClientRect();
       if(!bounds||(!bounds.width&&!bounds.height))continue;
       const start=point({clientX:bounds.left,clientY:bounds.top});
       const end=point({clientX:bounds.right,clientY:bounds.bottom});
       if(intersects(start.x,start.y,end.x,end.y))crossedSymbols.add(node.dataset.part);
     }
   }
   for(const part of visible.parts){
     if(crossedSymbols.has(part.id)||intersects(part.x,part.y)||pinOffsets(part).some((_,i)=>{
       const terminal=pin(part,i);
       return intersects(terminal.x,terminal.y);
     }))addSelectedPart(part);
   }
   for(const wire of visible.wires){
     const points=geometry(doc,wire);
     if(points.some((point,index)=>{
       if(!index)return false;
       const previous=points[index-1];
       return intersects(Math.min(point.x,previous.x),Math.min(point.y,previous.y),
         Math.max(point.x,previous.x),Math.max(point.y,previous.y));
     }))selection.add(wire.id);
   }
   $('marquee').setAttribute('hidden','');draw();
 }
 drag=null;
}
canvas.addEventListener('pointerup',finish);
function cancelDrag(){
 if(!drag)return;
 const active=drag;
 drag=null;
 if(canvas.hasPointerCapture(active.pointerId))canvas.releasePointerCapture(active.pointerId);
 if(active.kind==='move'||active.kind==='waypoint'){
   doc=active.before;
   pages[page]=doc;
 }
 lastPartClick=null;
 document.getElementById('marquee').setAttribute('hidden','');
 draw();
}
canvas.addEventListener('pointercancel',e=>{if(e.pointerId===drag?.pointerId)cancelDrag()});
canvas.addEventListener('lostpointercapture',e=>{if(e.pointerId===drag?.pointerId)cancelDrag()});
canvas.addEventListener('pointerleave',()=>{
 if(!hover&&!pending)return;
 hover=null;cursor=undefined;renderWireInteraction();
});
function openInspector(part,x,y){
 pending=null;
 inspectedPart=part;
 const {designator,value,caption}=form.elements;
 const textField=part.type.startsWith('drawsheet:stencil-general-text:')?sourceParts[part.type]?.fields?.Caption:undefined;
 const editingCaption=Boolean(textField);
 for(const input of [designator,value]){
   input.disabled=editingCaption;
   input.closest('label').hidden=editingCaption;
 }
 caption.disabled=!editingCaption;
 caption.closest('label').hidden=!editingCaption;
 if(editingCaption){
   caption.value=part.properties?.Caption??textField.default??'';
   caption.maxLength=textField.maximumLength??2000;
 }else{
   designator.value=part.designator;
   value.value=part.value;
 }
 popover(form,x+12,y+8);
 (editingCaption?caption:designator).focus();
 draw();
}
canvas.addEventListener('dblclick',e=>{
 const a=point(e),hit=e.target.closest('[data-part]')?.dataset.part||atPin(a)?.part;
 if(mode==='Edit Waypoints')return;
 const visible=visibleCanvasItems().parts;
 const p=visible.find(p=>p.id===hit)||visible.find(p=>Math.abs(p.x-a.x)<=40&&Math.abs(p.y-a.y)<=40);if(!p)return;
 if(mode!=='Freehand'&&!isMeasurementMode()&&form.hidden)openInspector(p,e.clientX,e.clientY);
});
form.addEventListener('submit',e=>{
 e.preventDefault();const p=inspectedPart;
 if(p&&visibleCanvasItems().parts.includes(p))edit(()=>{
   const {designator,value,caption}=form.elements;
   if(!caption.disabled)p.properties={...p.properties,Caption:caption.value};
   else{
     setComponentDesignator(p,designator.value);
     p.value=value.value.trim();
   }
 });
 closeInspector();
});
function reprojectCursor(previous){
 if(!cursor)return;
 cursor={x:(previous.x+cursor.x*previous.k-view.x)/view.k,
   y:(previous.y+cursor.y*previous.k-view.y)/view.k};
 hover=atPin(cursor);
}
function setZoom(k,x=canvas.clientWidth/2,y=canvas.clientHeight/2){
 const previous={...view};
 view.k=Math.min(4,Math.max(Math.min(.12,previous.k),k));
 view.x=x-(x-previous.x)*view.k/previous.k;view.y=y-(y-previous.y)*view.k/previous.k;
 reprojectCursor(previous);draw();
}
canvas.addEventListener('wheel',e=>{
 e.preventDefault();
 const {x,y}=canvasPoint(e.clientX,e.clientY);
 setZoom(view.k*Math.exp(-e.deltaY*.0015),x,y);
},{passive:false});
function centeredView(){
 return {x:(canvas.clientWidth||innerWidth)/2,y:(canvas.clientHeight||innerHeight)/2,k:1};
}
function drawingViewport(){
 const frame=canvas.getBoundingClientRect();
 const visibleBounds=control=>control.getClientRects().length&&getComputedStyle(control).visibility==='visible'?control.getBoundingClientRect():null;
 const edges=(names,side)=>names.map(name=>visibleBounds($(name))).filter(Boolean).map(bounds=>bounds[side]);
 const toolbarBottom=Math.max(frame.top,...edges(['toolbar','telemetry'],'bottom'));
 const controlsTop=Math.min(frame.bottom,...edges(['dock','simulation','pages'],'top'));
 const top=toolbarBottom+18,bottom=controlsTop-18;
 const library=visibleBounds(componentPanel),properties=visibleBounds(propertyPanel);
 let left=library?Math.max(frame.left+45,library.right+18):frame.left+45;
 let right=properties?Math.min(frame.right-45,properties.left-18):frame.right-45;
 if(right-left<80){left=frame.left+18;right=frame.right-18}
 return {x:(left+right)/2-frame.left,y:(top+bottom)/2-frame.top,
   width:Math.max(1,right-left),height:Math.max(1,bottom-top)};
}
function drawingBounds(){
 const previews=[...world.querySelectorAll(':scope > [data-wire-interaction],:scope > [data-freehand-preview]')];
 for(const preview of previews)preview.style.display='none';
 try{return world.getBBox()}
 finally{for(const preview of previews)preview.style.removeProperty('display')}
}
function fit(){
 const visible=visibleCanvasItems();
 if(!visible.parts.length&&!visible.wires.length&&!doc.graphics?.length){view=centeredView();draw();return}
 const content=drawingBounds(),frame=drawingViewport();
 const k=Math.min(2,frame.width/Math.max(1,content.width),frame.height/Math.max(1,content.height));
 const previous=view;
 view={k,x:frame.x-(content.x+content.width/2)*k,y:frame.y-(content.y+content.height/2)*k};
 reprojectCursor(previous);draw();
}
function duplicate(fragment,offset={x:40,y:40},{retainExternalLinks=false}={}){
 if(!fragment?.parts.length&&!fragment?.wires.length)return;
 if(tagFilter&&fragment.parts.some(part=>!componentTags(part).includes(tagFilter)))tagFilter='';
 const layers=new Set((doc.layers??[]).filter(layer=>!layer.hidden).map(layer=>layer.id));
 const backplaneLinks=new Map();
 for(const part of fragment.parts){
   const reference=String(part.properties?.backplaneCpu??'').trim();
   if(!reference)continue;
   const cpu=resolveBackplaneCpu(fragment,part)??(retainExternalLinks&&reference.startsWith('id:')?resolveBackplaneCpu(doc,part):undefined);
   backplaneLinks.set(part.id,cpu?.id);
 }
 edit(()=>{
   const remap=new Map(),mapped=new Map(),groupIds=new Map(),key=k=>{if(!mapped.has(k))mapped.set(k,id());return mapped.get(k)};
   const groupCounts=new Map();
   for(const p of fragment.parts)if(p.groupId)groupCounts.set(p.groupId,(groupCounts.get(p.groupId)??0)+1);
   const names=new Set(doc.parts.map(p=>p.designator));selection.clear();
   for(const p of fragment.parts){const next=id();remap.set(p.id,next);const designator=nextDesignator(p.type,names);names.add(designator);const part={...clone(p),id:next,x:p.x+offset.x,y:p.y+offset.y,designator};if(!layers.has(part.layerId))delete part.layerId;doc.parts.push(part);selection.add(next)}
   for(const p of fragment.parts){
     const copy=doc.parts.find(part=>part.id===remap.get(p.id));
     if(remap.has(p.containerId))copy.containerId=remap.get(p.containerId);
     else delete copy.containerId;
     if(groupCounts.get(p.groupId)>1){
       if(!groupIds.has(p.groupId))groupIds.set(p.groupId,id());
       copy.groupId=groupIds.get(p.groupId);
     }else delete copy.groupId;
     const coilId=p.properties?.linkedCoilId;
     if(coilId){
       const linked=remap.get(coilId)??(retainExternalLinks&&doc.parts.some(part=>part.id===coilId&&isSpsAuxiliaryCoil(part))?coilId:'');
       copy.properties={...copy.properties,linkedCoilId:linked};
     }
     if(backplaneLinks.has(p.id)){
       const cpuId=backplaneLinks.get(p.id);
       copy.properties={...copy.properties,backplaneCpu:cpuId?'id:'+(remap.get(cpuId)??cpuId):''};
     }
   }
   const shift=a=>a.part?{...a,part:remap.get(a.part)}:{x:a.x+offset.x,y:a.y+offset.y,...(a.j?{j:key(a.j)}:{})};
   for(const w of fragment.wires){
      const {continuations,...template}=w;
      const next=id(),wire={...template,id:next,a:shift(w.a),b:shift(w.b),via:(w.via||[]).map(shift)};
      if(!layers.has(wire.layerId))delete wire.layerId;
      doc.wires.push(wire);selection.add(next);
   }
 });
}
function captureSelection({retainExternalLinks=false}={}){
 const members=groupedContainerMembers(selection);
 const selectedParts=doc.parts.filter(p=>members.has(p.id)).map(part=>{
   if(part.properties?.linkedCoilId&&!retainExternalLinks&&!members.has(part.properties.linkedCoilId))
     return {...part,properties:{...part.properties,linkedCoilId:''}};
   if(!part.properties?.backplaneCpu)return part;
   const cpu=resolveBackplaneCpu(doc,part);
   return {...part,properties:{...part.properties,backplaneCpu:cpu&&(retainExternalLinks||members.has(cpu.id))?'id:'+cpu.id:''}};
 });
 const canCopy=a=>!a.part||members.has(a.part);
 const detach=a=>canCopy(a)?a:endpoint(doc,a);
 const routedWires=new Set();
 for(const {indices,anchors} of wireJunctionGroups(doc.wires)){
   if(anchors.some(anchor=>anchor.part)&&anchors.every(anchor=>anchor.part?members.has(anchor.part):anchor.j))
     for(const index of indices)routedWires.add(index);
 }
 const selectedWires=doc.wires.filter((w,i)=>selection.has(w.id)||routedWires.has(i)||
   (w.a.part&&w.b.part&&canCopy(w.a)&&canCopy(w.b))).map(w=>({...w,a:detach(w.a),b:detach(w.b)}));
 return clone({parts:selectedParts,wires:selectedWires});
}
function copy(){
 clipboard=captureSelection({retainExternalLinks:true});
 clipboardSheetHistory=undo;
}
function paste(){duplicate(clipboard,undefined,{retainExternalLinks:clipboardSheetHistory===undo})}
function cut(){
 copy();
 for(const item of [...clipboard.parts,...clipboard.wires])selection.add(item.id);
 remove();
}
function remove(clearGraphics=false){
 if(!selection.size&&!(clearGraphics&&doc.graphics?.length))return;
 edit(()=>{
  const survivingWires=doc.wires.filter(wire=>!selection.has(wire.id));
  const junctionCounts=new Map();
  for(const wire of survivingWires){
   const junctions=new Set([wire.a,wire.b,...(wire.via??[])].map(anchor=>anchor.j).filter(Boolean));
   for(const junction of junctions)junctionCounts.set(junction,(junctionCounts.get(junction)??0)+1);
  }
  doc.wires=survivingWires.filter(wire=>{
   const lostEnds=['a','b'].filter(key=>selection.has(wire[key].part));
   if(!lostEnds.length)return true;
   const sharedJunction=[wire.a,wire.b,...(wire.via??[])].some(anchor=>junctionCounts.get(anchor.j)>1);
   if(!sharedJunction&&!wire.continuations?.length)return false;
   for(const key of lostEnds)wire[key]=endpoint(doc,wire[key]);
   return true;
  });
  doc.parts=doc.parts.filter(p=>!selection.has(p.id));
  for(const p of doc.parts)if(selection.has(p.containerId))delete p.containerId;
  pruneGroups();
  if(clearGraphics)delete doc.graphics;
  selection.clear();pending=null;hover=null;
 });
}
function transform(key){
 const movable=movableGroupMembers();
 const selected=doc.parts.filter(p=>selection.has(p.id)&&movable.has(p.id));
 const visible=new Set(visibleCanvasItems().wires);
 const freeGroups=wireJunctionGroups(doc.wires).flatMap(({indices,anchors})=>{
   const wires=indices.map(index=>doc.wires[index]);
   return anchors.some(anchor=>anchor.part)||!wires.every(wire=>
     visible.has(wire)&&selection.has(wire.id)&&!wire.continuations?.length)?[]:[wires];
 });
 if(!selected.length&&!freeGroups.length)return;
 edit(()=>{
   for(const p of selected){
     if(key==='r')p.r=((p.r||0)+90)%360;
     else{const axis=(p.r||0)%180===0?key:key==='x'?'y':'x';p['f'+axis]=-(p['f'+axis]||1)}
   }
   for(const wires of freeGroups){
     const routes=wires.map(wire=>geometry(doc,wire));
     let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
     for(const route of routes)for(const {x,y} of route){
       left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
     }
     const midpoint={x:(left+right)/2,y:(top+bottom)/2};
     const center=snapped(midpoint),anchor=routes[0][0];
     // Choose the grid point toward the same endpoint when the midpoint falls between grid lines.
     for(const axis of ['x','y'])if(center[axis]-midpoint[axis]===10&&anchor[axis]<midpoint[axis])center[axis]-=20;
     const transformPoint=point=>{
       const dx=point.x-center.x,dy=point.y-center.y;
       const [x,y]=key==='r'?[-dy,dx]:key==='x'?[-dx,dy]:[dx,-dy];
       return {...point,x:center.x+x,y:center.y+y};
     };
     for(const [index,wire] of wires.entries()){
       const via=!wire.via?.length&&Object.hasOwn(drawsheetElbows,wire.style?.relationship)?
         routes[index].slice(1,-1):wire.via;
       Object.assign(wire,{a:transformPoint(wire.a),b:transformPoint(wire.b),via:via?.map(transformPoint)});
       if(key==='r')wire.bend=!wire.bend;
     }
   }
 });
}
function selectMode(value){
 if(!isMeasurementMode(value)&&measurement){measurement=undefined;renderMeasurement()}
 if(value!=='Edit Waypoints')lastWaypointClick=undefined;
 mode=value;
 renderWaypointHandles();
 canvas.style.cursor=value==='Freehand'||isMeasurementMode(value)?'crosshair':'';
 document.querySelectorAll('#toolbar button').forEach(b=>b.classList.toggle('active',b.dataset.action===value));
}
const shortcuts='F fit · R rotate · X/Y mirror · Space + drag pan · Click to place a wire waypoint · Tap Space to switch wire elbow · Ctrl+A select all · Ctrl+X/C/V cut/copy/paste · Ctrl+D duplicate · Ctrl+Z/Y undo/redo';
function button(parent,label,action){
 const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.action=action;b.title=action;b.setAttribute('aria-label',action);parent.append(b);return b;
}
const languageControl=$('language'),languagePreference='adigun-multi-editor:language';
let language='en';
const translateMenu=label=>menuWords[label]?.[['de','yo','pcm'].indexOf(language)]??label;
const translateCommand=command=>command.split(' / ').map(translateMenu).join(' / ');
function setStudioLanguage(value,persist=true){
 language=Object.hasOwn(studioLanguages,value)?value:'en';
 studio.lang=language;document.documentElement.lang=language;
 dispatchEvent(new CustomEvent('hb-language-applied',{detail:language}));
 languageControl.value=language;
 languageControl.setAttribute('aria-label',translateMenu('Language'));
 const share=studio.querySelector('.account [data-action="Share"]');
 const account=studio.querySelector('.account [data-action="Account"]');account.title=translateMenu('Account')+' — '+translateMenu('Browser workspace');account.setAttribute('aria-label',account.title);
 $('theme').setAttribute('aria-label',translateMenu('Theme'));localizeCopilot();
 share.textContent=translateMenu('Share');
 for(const control of $('menus').querySelectorAll('button')){
   const label=translateMenu(control.dataset.action);
   control.textContent=label;control.title=label;control.setAttribute('aria-label',label);
 }
 if(persist){
   try{localStorage.setItem(languagePreference,language)}catch{}
   closePanels();
   layoutHud();
 }
}
for(const name of Object.keys(menus))button($('menus'),name,name);
languageControl.replaceChildren(...Object.entries(studioLanguages).map(([code,label])=>new Option(label,code)));
languageControl.onchange=()=>setStudioLanguage(languageControl.value);
addEventListener('hb-language-change',event=>setStudioLanguage(event.detail));
addEventListener('hb-search-request',searchCommands);addEventListener('hb-account-request',openBrowserWorkspace);
try{setStudioLanguage(localStorage.getItem(languagePreference)??'en',false)}catch{setStudioLanguage('en',false)}
const toolbar=$('toolbar');
const toolbarStrip=document.createElement('div');
toolbarStrip.className='toolbar-strip';
toolbar.append(toolbarStrip);
for(const row of [$('menus'),toolbarStrip]){
 row.addEventListener('wheel',event=>{
   if(event.ctrlKey||event.metaKey||event.shiftKey||event.deltaX||!event.deltaY||event.target.closest('select'))return;
   if(row.scrollWidth<=row.clientWidth)return;
   const distance=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?row.clientWidth:1);
   row.scrollLeft+=distance;
   event.preventDefault();
 },{passive:false});
}
function toolbarIcon(action,path,parent=toolbarStrip){
 const control=button(parent,'',action);
 const icon=element('svg',{viewBox:'0 0 20 20','aria-hidden':'true',fill:'none',stroke:'currentColor','stroke-width':'1.45','stroke-linecap':'round','stroke-linejoin':'round'},control);
 element('path',{d:path},icon);
 return control;
}
toolbarIcon('Library','M3 4h14v12H3zM8 4v12M5.5 6v8');
const toolbarZoom=document.createElement('select');
toolbarZoom.id='toolbarZoom'; toolbarZoom.replaceChildren(...[25,50,75,100,125,150,200].map(value=>new Option(value+'%',value+'%')));
toolbarZoom.setAttribute('aria-label','Toolbar zoom');
toolbarZoom.onchange=e=>setZoom(parseInt(e.target.value,10)/100);
toolbarStrip.append(toolbarZoom);
const toolbarTools=[
 ['Zoom in','M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM6 10h8m-4-4v8'],
 ['Zoom out','M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM6 10h8'],
 ['Undo','M8 7 4 11l4 4M4 11h8a4 4 0 0 0 4-4'],
 ['Redo','M12 7l4 4-4 4m4-4H8a4 4 0 0 1-4-4'],
 ['Delete','M7 5h10v10H7l-5-5zM10 8l4 4m0-4-4 4'],
 ['Select all','M4 4h12v12H4zM7 7h6v6H7z'],
 ['Select','M4 4h12v12H4z'],
 ['Toggle grid','M4 4h12v12H4zM5 15 15 5m-7 10 7-7m-4 7 4-4'],
 ['Wire','M3 17 17 3'],
 ['Pan','M3 4h14v12H3zM8 4v12m4-12v12'],
 ['Mirror horizontal','M4 10h12m-4-4 4 4-4 4'],
 ['Switch elbow','M4 6h10v8'],
 ['Add resistor','M4 10h12m-6-6v12'],
 ['Rotate','m10 3 7 7-7 7-7-7z'],
 ['Mirror vertical','M5 15 15 5m-5 0h5v5'],
 ['Grid settings','M3 4h14v12H3zM3 8h14M3 12h14M8 4v12m4-12v12'],
 ['Inductor','M2 11h2c2-8 4 8 6 0s4 8 6 0h2'],
 ['Layout tools','M10 4v1m0 4v1m0 4v1'],
 ['Fit','M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5'],
 ['Toggle telemetry','M3 4h14v12H3zM12 4v12m2.5-10v8'],
 ['Ground','M10 2v8m-7 0h14m-11 3h8m-6 3h4'],
 ['Duplicate','M7 7h10v10H7zM13 7V3H3v10h4'],
 ['Shortcuts','M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0zM7 7a3 3 0 0 1 6 0c0 2-3 2-3 4m0 3v.2'],
 ['Settings','M8 2h4l1 3 3 1 2 3-2 3-3 1-1 3H8l-1-3-3-1-2-3 2-3 3-1zM12 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0z'],
 ['Insert / Text','M4 5h12m-6 0v11m-3 0h6M4 5v2m12-2v2'],
 ['Insert / Capacitor','M2 10h6m4 0h6M8 4v12m4-12v12'],
 ['Insert / Voltage source','M2 10h3m10 0h3m-3 0a5 5 0 1 1-10 0 5 5 0 1 1 10 0zm-7 0h4m-2-2v4'],
 ['Clear Waypoints','M3 15h5V5h9m-3-2 3 2-3 2'],
 ['Bill of Materials','M4 3h12v14H4zM7 6h6m-6 4h6m-6 4h6'],
 ['Validate Circuit','M10 2 17 5v5c0 3-3 6-7 8-4-2-7-5-7-8V5zM7 10l2 2 4-4'],
 ['Wiring Reference','M5 10 14 5m-9 5 9 5M5 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm13-6a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0z'],
 ['Simulation Results','M3 3v14h14M5 13l4-5 3 3 5-6'],
 ['Measure Distance','M2 13 13 2l5 5L7 18zM6 9l2 2m1-5 2 2m1-5 2 2'],
 ['Add Dimension','M3 5v10m14-10v10M3 10h14m-11-3-3 3 3 3m8-6 3 3-3 3'],
 ['Edit Waypoints','M3 16h6V6h8m-8 0h0M7 4h4v4H7zM1 14h4v4H1zM15 4h4v4h-4z']
];
for(const [action,path] of toolbarTools)toolbarIcon(action,path);
const overflowTrigger=toolbarIcon('More tools','m6 12 4-4 4 4',toolbar);
overflowTrigger.setAttribute('aria-expanded','false');overflowTrigger.setAttribute('aria-controls','flyout');
function partButton(parent,type){
 const b=button(parent,parent===$('dock')?'':parts[type][0],parts[type][0]);b.dataset.partType=type;b.draggable=true;
 b.addEventListener('dragstart',e=>e.dataTransfer.setData('application/x-adigun-part',type));
 if(parent===$('dock'))symbol(element('svg',{viewBox:'-65 -43 130 86','aria-hidden':'true'},b),type);
}
for(const type of Object.keys(parts).slice(0,7))partButton($('dock'),type);
canvas.addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('application/x-adigun-part'))e.preventDefault()});
canvas.addEventListener('drop',e=>{const type=e.dataTransfer.getData('application/x-adigun-part');if(!Object.hasOwn(parts,type))return;e.preventDefault();place(type,point(e));choose(null)});
function setPage(index,persist=true){if(run)toggleRun(false);
 simulationFailure='';
 cancelDrag();
 closePanels();
 lastPartClick=null;
 if(mode==='Freehand'||mode==='Edit Waypoints'||isMeasurementMode())selectMode('Select');
 setPlacement(null);
 cursor=undefined;
 tagFilter='';
 editingGroup=undefined;
 const previous=doc===pages[page]?pageHistories[page]:null;
 const switching=Boolean(previous)&&index!==page;
 if(switching)previous.view={...view};
 page=index;doc=pages[page];selection.clear();pending=null;hover=null;
 const pageHistory=pageHistories[index]??={undo:[],redo:[]};
 undo=pageHistory.undo;redo=pageHistory.redo;
 if(!previous||switching)view=pageHistory.view?{...pageHistory.view}:centeredView();
 if(persist)markWorkspaceEdited();
 else updatePagePicker();
 draw();
 if((!previous||switching)&&!pageHistory.view){
   const bounds=world.getBBox();
   view.x-=bounds.x+bounds.width/2;view.y-=bounds.y+bounds.height/2;
   applyView();applyDiagramFormat();updateCanvasScrollbars();
 }
}
const sheetName=(sheet,index)=>typeof sheet.name==='string'&&sheet.name.trim()?sheet.name:'Page-'+(index+1);
function updatePagePicker(){
 const picker=$('page'),active=$('activePageName');
 picker.replaceChildren(...pages.map((sheet,i)=>new Option(sheetName(sheet,i),i)));
 picker.value=page;
 active.textContent=picker.selectedOptions[0].textContent;
 active.title=active.textContent;
 active.hidden=!workspaceActive;
 $('pagePicker').hidden=!workspaceActive;
 $('pageCount').textContent=pages.length+' ▾';
 picker.setAttribute('aria-label','Open pages ('+pages.length+')');
}
$('page').onchange=e=>setPage(Number(e.target.value),false);
$('title').addEventListener('input',()=>{markWorkspaceEdited();checkSavedProjectState()});
$('theme').onchange=e=>appearance(e.target.value);
function projectData(){return {title:$('title').value,pages}}
function downloadBlob(blob,extension,title=$('title').value||'Circuit'){
 const url=URL.createObjectURL(blob);
 const a=document.createElement('a');
 a.href=url;a.download=title+'.'+extension;a.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function exportFile(value=doc){
 downloadBlob(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}),'json');
}
function namedProjectSave({file=false,copy=false}={}){
 const bridge=workspaceBridge();if(!bridge)return file?exportProject():store();const captured=bridge.access();if(!captured.allowed)return;
 const isCurrent=()=>{const now=bridge.access();return now.allowed&&now.epoch===captured.epoch&&now.owner===captured.owner;};
 const cc=({en:['A newer cloud revision exists. Reopen or save a copy.','Cloud save failed. Your current work is preserved.','Native project saved to your account cloud.'],de:['Eine neuere Cloud-Version existiert. Erneut öffnen oder Kopie speichern.','Cloud-Speichern fehlgeschlagen. Ihre aktuelle Arbeit bleibt erhalten.','Natives Projekt in Ihrer Konto-Cloud gespeichert.'],yo:['Ẹ̀dà cloud tuntun wà. Tún ṣí tàbí fi ẹ̀dà mìíràn pamọ́.','Ìpamọ́ cloud kò ṣiṣẹ́. Iṣẹ́ rẹ wà láìyípadà.','A ti fi iṣẹ́ abinibi pamọ́ sí cloud àkọọ́lẹ̀ rẹ.'],pcm:['Newer cloud copy dey. Reopen am or save another copy.','Cloud save fail. Your current work still dey.','Native project don save for your account cloud.']})[document.documentElement.lang]||['A newer cloud revision exists. Reopen or save a copy.','Cloud save failed. Your current work is preserved.','Native project saved to your account cloud.'];
 return openNamedProjectSave({title:copy?($('title').value+' (copy)'):$('title').value,allowBrowser:Boolean(captured.owner),allowCloud:Boolean(captured.cloud),initial:file?'file':'browser',isCurrent,save:(name,destination)=>{
  if(destination==='cloud'){
   const snapshot=structuredClone(projectData());snapshot.title=name;const reference=!copy&&cloudProject?cloudProject:{id:crypto.randomUUID(),revision:null};
   const document={schemaVersion:1,id:reference.id,name,kind:'multieditor-native',data:snapshot};
   return bridge.cloud('project-save',{id:reference.id,document,expectedRevision:reference.revision},captured.epoch).then(result=>{if(!isCurrent())throw new DOMException('Stale save','AbortError');if(result?.ok!==true)throw Error(result?.error==='conflict'?cc[0]:cc[1]);cloudProject={id:result.project.id,revision:result.project.revision};if(JSON.stringify(snapshot.pages)===JSON.stringify(pages)){$('title').value=name;savedProjectState={title:name,pages:JSON.stringify(pages)};setWorkspaceDirty(false);}notice(cc[2]);return {status:'saved'};}).catch(error=>{if(error.message==='conflict')throw Error(cc[0]);throw error;});
  }
  if(destination==='browser'){if(!store(copy?projectPrefix+id():projectKey||projectPrefix+id(),name))throw Error(translateMenu('Could not save this project in the browser'));notice(translateMenu('Circuit saved in this browser'));return {status:'saved'};}
  const project=structuredClone(projectData());project.title=name;
  return saveNativeProjectFile(project,{isCurrent,download:(blob,filename)=>{const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}}).then(result=>{if(isCurrent()&&result.status!=='cancelled'){if(result.status==='saved'&&JSON.stringify(project.pages)===JSON.stringify(pages)){$('title').value=name;savedProjectState={title:name,pages:JSON.stringify(pages)};setWorkspaceDirty(false);}notice(result.status==='saved'?'Project file saved.':'File download requested. Browser settings control its save location.');}return result;});
 }});
}
function exportProject(){if(workspaceBridge())return namedProjectSave({file:true});exportFile(projectData())}
function electricalXmlPins(type){
 const definition=sourceParts[type];
 if(!Object.hasOwn(parts,type)||(!definition&&!['R','C','L','D','V','Q','U','IC','G'].includes(type))||
   definition?.logical&&!type.startsWith('drawsheet:')||!pinOffsets({type}).length)return undefined;
 return pinOffsets({type}).length;
}
function electricalXmlShape(part){
 if(!electricalXmlPins(part.type)||part.type==='electrocad:user.drawn-symbol')return;
 const image=document.createElementNS(svgNS,'svg'),body=element('g',{},image);
 image.style.position='absolute';image.style.visibility='hidden';
 Object.assign(body.style,componentSymbolStyle(part.symbolStyle??{}));
 symbol(body,part.type,sourceParts[part.type]?.inlineLabel?{Caption:part.value}:part.properties);
 document.body.append(image);
 let bounds;
 try{bounds=body.getBBox()}finally{image.remove()}
 const pins=pinOffsets(part);
 const halfWidth=Math.max(-bounds.x,bounds.x+bounds.width,...pins.map(([x])=>Math.abs(x)))+4;
 const halfHeight=Math.max(-bounds.y,bounds.y+bounds.height,...pins.map(([,y])=>Math.abs(y)))+4;
 const x=-halfWidth,y=-halfHeight,width=2*halfWidth,height=2*halfHeight;
 image.removeAttribute('style');
 for(const [key,value] of Object.entries({xmlns:svgNS,viewBox:[x,y,width,height].join(' '),width,height,color:'#172635'}))
   image.setAttribute(key,value);
 return {width,height,ports:pins.map(([px,py])=>[(px-x)/width,(py-y)/height]),
   image:'data:image/svg+xml,'+encodeURIComponent(new XMLSerializer().serializeToString(image))};
}
function exportDrawSheetXml(){
 try{downloadBlob(new Blob([writeDrawSheetXml(projectData(),geometry,electricalXmlShape)],{type:'application/xml'}),'xml')}
 catch(error){notice(error.message||'Could not export DrawSheet XML')}
}
function insertSheets(batch){
 const nextIndex=pageHistories.indexOf(batch.next);
 const index=nextIndex<0?pages.length:nextIndex;
 const active=pageHistories[page];
 pageHistories.length=pages.length;
 pages.splice(index,0,...batch.sheets);
 pageHistories.splice(index,0,...batch.histories);
 page=pageHistories.indexOf(active);
 batch.histories[0].undo.push(batch);
 setPage(index);
}
function undoSheetInsertion(batch){
 const index=pageHistories.indexOf(batch.histories[0]);
 const count=batch.histories.length;
 batch.histories[0].view={...view};
 batch.next=pageHistories[index+count];
 batch.sheets=pages.splice(index,count);
 pageHistories.splice(index,count);
 const originIndex=pageHistories.indexOf(batch.origin);
 const destination=originIndex<0?Math.max(0,index-1):originIndex;
 setPage(destination);
 redo.push(batch);
}
function appendSheets(sheets){
 const origin=pageHistories[page];
 origin.redo.length=0;
 insertSheets({[sheetInsertionCommand]:true,origin,sheets,
   histories:sheets.map(()=>({undo:[],redo:[]}))});
}
function openProjectData(value,{append=false}={}){
 if(!Array.isArray(value.pages)||!value.pages.length)throw Error('Invalid circuit project');
 const loaded=value.pages.map(importCircuit);
 if(append&&workspaceActive){
   const usedLinks=new Set(pages.flatMap(sheet=>sheet.wires.flatMap(wire=>(wire.continuations??[]).map(link=>link.id))));
   const importedLinks=new Map();
   for(const sheet of loaded)for(const wire of sheet.wires){
     if(!wire.continuations)continue;
     wire.continuations=wire.continuations.map(link=>{
       if(!usedLinks.has(link.id))return link;
       if(!importedLinks.has(link.id))importedLinks.set(link.id,id());
       return {...link,id:importedLinks.get(link.id)};
     });
   }
   appendSheets(loaded);
   return true;
 }
 if(!canReplaceWorkspace())return false;
 if(run)toggleRun(false);
 cloudProject=null;projectKey=null;pages=loaded;pageHistories.length=0;
 savedProjectState=undefined;
 $('title').value=typeof value.title==='string'?value.title:'Untitled Circuit';
 view=centeredView();
 setPage(0);
 return true;
}
function openCircuit(value,{intoWorkspace=false}={}){
 const options={append:intoWorkspace};
 if(value?.contentType==='application/gliffy+json')return openProjectData(readGliffy(value),options);
 if(typeof value?.metadata?.name==='string'&&Array.isArray(value.components)&&Array.isArray(value.nets)){
   const opened=openProjectData(readSimulatorSchematic(value),options);
   if(opened)notice('AdigunSimulator schematic opened with saved wire bends and junctions.');
   return opened;
 }
 if(value?.electrical&&typeof value.name==='string'&&Array.isArray(value.tags)){
   const opened=openProjectData(readSpsElectricalProject(value),options);
   if(opened)notice('AdigunSPs electrical schematic opened. PLC logic and HMI stay in AdigunSPs.');
   return opened;
 }
 if(value?.format==='adigun-ai-autocad-workspace')return openProjectData(readAutoCadProject(value,{sourceParts,parts}),options);
 if(value&&Object.hasOwn(value,'pages'))return openProjectData(value,options);
 if(value&&Object.hasOwn(value,'sheets'))return openProjectData(importElectroCadProject(value),options);
 return intoWorkspace?replaceCircuitPage(value):openProjectData({title:value?.title,pages:[value]});
}
function replaceCircuitPage(value){
 const next=importCircuit(value);
 cancelDrag();
 const before=clone(doc);
 if(next.name===undefined&&before.name!==undefined)next.name=before.name;
 selection.clear();hover=null;pending=null;
 replace(next);record(before);fit();
 return true;
}
function importElectroCadProject(value){
 if(value.schemaVersion!==undefined&&value.schemaVersion!==1)throw Error('Unsupported ElectroCAD project version');
 if(!Array.isArray(value.sheets)||!value.sheets.length||value.sheets.length>100)throw Error('Choose an ElectroCAD project with 1 to 100 sheets');
 const pages=value.sheets.map((sheet,index)=>{
   const name=typeof sheet?.name==='string'&&sheet.name.trim()?sheet.name.trim().slice(0,80):'Page-'+(index+1);
   try{
     if(sheet?.kind==='reference-dol')throw Error('This sheet uses an ElectroCAD reference drawing');
     return {...importCircuit(sheet?.document),name};
   }catch(error){throw Error(name+': '+error.message);}
 });
 const sheetsById=new Map(value.sheets.map((sheet,index)=>[sheet.id,pages[index]]));
 for(const link of value.continuations??[]){
   if(typeof link?.id!=='string'||!link.id.trim()||typeof link.label!=='string'||!link.label.trim()||
      !Array.isArray(link.points)||new Set(link.points.map(point=>point?.sheetId)).size<2)
     throw Error('Invalid ElectroCAD cross-sheet continuation');
   for(const point of link.points){
     const sheet=sheetsById.get(point?.sheetId);
     const part=sheet?.parts.find(item=>item.id===point?.endpoint?.componentId);
     const terminals=part&&(part.customTerminals??sourceParts[part.type]?.terminals);
     const pinIndex=terminals?.findIndex(terminal=>terminal.id===point.endpoint.terminalId)??-1;
     if(pinIndex<0)throw Error('Missing ElectroCAD terminal for continuation '+link.label);
     const {x,y}=pin(part,pinIndex);
     const direction=point.role==='destination'?'left':'right';
     const color=colorValue(link.conductorColor);
     sheet.wires.push({
       id:id(),a:{part:part.id,pin:pinIndex},b:{x:x+(direction==='right'?40:-40),y},
       continuations:[{id:link.id,name:link.label.trim().slice(0,160),side:'b',direction}],
       ...(color?{style:{color}}:{})
     });
   }
 }
 return {title:value.name,pages};
}
async function shareCircuit(){
 const payload=encodeURIComponent(JSON.stringify(projectData()));
 if(payload.length>maxSharePayload){
   notice('This project is too large for a link. Use Save as to share circuit JSON.');
   return;
 }
 const url=new URL(location.href);
 url.searchParams.delete('hb-workspace');
 url.hash=sharedCircuitPrefix+payload;
 try{
   await navigator.clipboard.writeText(url.href);
   notice('Circuit link copied');
 }catch{
   openMenuPanel('Share circuit');
   const field=document.createElement('input');
   field.readOnly=true;field.value=url.href;
   field.setAttribute('aria-label','Share circuit link');
   flyout.append(field);field.focus();field.select();
 }
}
function openSharedCircuit(){
 if(!location.hash.startsWith(sharedCircuitPrefix))return;
 const payload=location.hash.slice(sharedCircuitPrefix.length);
 window.history.replaceState(window.history.state,'','#studio');
 try{
   if(payload.length>maxSharePayload)throw Error('Shared circuit is too large');
   if(openProjectData(JSON.parse(decodeURIComponent(payload))))notice('Shared circuit opened');
 }catch(error){notice(error.message||'Could not open shared circuit')}
}
function importFile({gliffy=false,visio=false,lucid=false,intoWorkspace=false}={}){
 const input=document.createElement('input');input.type='file';
 input.accept=lucid?'.lucid,.json,.vsdx':visio?'.vsdx':gliffy?'.gliffy,.json,.zip':'.json,.gliffy,.vsdx,.lucid';
 const target=doc,projectKeyAtOpen=projectKey;
 const targetIsCurrent=()=>target===doc&&projectKeyAtOpen===projectKey;
 input.onchange=async()=>{
  try{
   const file=input.files[0];
   if(!file||!targetIsCurrent())return;
   const name=file.name.toLowerCase();
   if(visio||name.endsWith('.vsdx')){
     const project=await readVisioFile(file);
     if(targetIsCurrent()&&openProjectData(project,{append:intoWorkspace}))notice('Visio drawing loaded at component library scale');
   }else if(lucid||name.endsWith('.lucid')){
     const project=await readLucidFile(file);
     if(targetIsCurrent()&&openProjectData(project,{append:intoWorkspace}))notice('Lucidchart drawing loaded at component library scale');
   }else if(gliffy||name.endsWith('.gliffy')){
     const project=await readGliffyFile(file);
     if(targetIsCurrent())openProjectData(project,{append:intoWorkspace});
   }else{
     const contents=await file.text();
     if(targetIsCurrent())openCircuit(JSON.parse(contents),{intoWorkspace});
   }
  }catch(error){if(targetIsCurrent())notice(error.message||'Could not read this circuit file')}
 };
 input.click();
}
function openLucidImport(){
 openMenuPanel('Import Lucidchart');
 const instructions=document.createElement('p');
 instructions.textContent='Choose a Lucid Standard Import .lucid or document.json, or export the diagram from Lucidchart as Visio (.vsdx).';
 flyout.append(instructions);
 const control=button(flyout,'Choose Lucidchart file','Choose Lucidchart file');
 control.onclick=()=>{closePanels();importFile({lucid:true,intoWorkspace:true})};
 control.focus();
}
function importDrawSheetXml(){
 const target=doc,projectKeyAtOpen=projectKey;
 const targetIsCurrent=()=>target===doc&&projectKeyAtOpen===projectKey;
 const input=document.createElement('input');input.type='file';input.accept='.xml,.drawio,application/xml,text/xml';
 input.onchange=async()=>{
   const file=input.files[0];
   if(!file||!targetIsCurrent())return;
   try{
     if(file.size>8_000_000)throw Error('Choose a DrawSheet XML file up to 8 MB.');
     const contents=await file.text();
     if(!targetIsCurrent())return;
     const project=await readDrawSheetXml(contents,electricalXmlPins);
     if(targetIsCurrent()&&openCircuit(project,{intoWorkspace:true}))notice('DrawSheet XML loaded at component library scale');
   }catch(error){if(targetIsCurrent())notice(error.message||'Could not open DrawSheet XML');}
 };
 input.click();
}
function insertLocalImage(){
 const target=doc;
 const input=document.createElement('input');
 input.type='file';input.accept='image/png,image/jpeg,image/webp';
 input.onchange=()=>{
   const file=input.files[0];
   if(!file)return;
   if(file.size>1050000){notice('Choose an image no larger than 1.05 MB');return}
   const reader=new FileReader();
   reader.onerror=()=>notice('Could not read the image');
   reader.onload=async()=>{
     const url=backgroundImageUrl(reader.result);
     if(!url){notice('Choose a PNG, JPEG, or WebP image');return}
     try{
       const image=new Image();
       image.src=url;
       await image.decode();
       if(target!==doc)return;
       choose('drawsheet:stencil-misc-images:fixed-aspect',{Image:url});
       notice('Click the canvas to place the image');
     }catch{notice('Could not decode the image')}
   };
   reader.readAsDataURL(file);
 };
 input.click();
}
function repositoryFileUrl(url,provider){
 const path=url.pathname.split('/').slice(1);
 const invalid=()=>{throw Error('Use an HTTPS link to a public '+provider+' project file.')};
 if(url.protocol!=='https:'||url.port)return invalid();
 if(provider==='GitHub'){
   if(url.hostname==='raw.githubusercontent.com'&&path.length>=4&&path.every(Boolean))
     return new URL(url.pathname,url.origin);
   if(url.hostname==='github.com'&&path.length>=5&&path[2]==='blob'&&path.every(Boolean)){
     const [owner,repo,,...file]=path;
     return new URL('/'+[owner,repo,...file].join('/'),'https://raw.githubusercontent.com');
   }
 }else if(provider==='GitLab'&&url.hostname==='gitlab.com'){
   const marker=path.indexOf('-');
   if(marker>=2&&['blob','raw'].includes(path[marker+1])&&path.length>=marker+4&&path.every(Boolean)){
     const project=encodeURIComponent(path.slice(0,marker).map(decodeURIComponent).join('/'));
     const file=encodeURIComponent(path.slice(marker+3).map(decodeURIComponent).join('/'));
     const download=new URL('/api/v4/projects/'+project+'/repository/files/'+file+'/raw',url.origin);
     download.searchParams.set('ref',decodeURIComponent(path[marker+2]));
     return download;
   }
 }
 return invalid();
}
function importUrl({library=false,provider}={}){
 const kind=library?'library':'circuit';
 openMenuPanel('Open '+kind+' from '+(provider??'URL'));
 const form=document.createElement('form');
 const input=document.createElement('input');
 input.type='url';input.required=true;
 input.setAttribute('aria-label',provider?provider+' project file URL':library?'Library JSON URL':'Circuit JSON URL');
 const submit=document.createElement('button');
 submit.type='submit';submit.textContent='Open '+kind;
 form.append(input,submit);flyout.append(form);input.focus();
 form.onsubmit=async event=>{
   event.preventDefault();
   const target=doc;
   const project=projectKey;
   submit.disabled=true;
   try{
     const url=new URL(input.value);
     if(!['https:','http:'].includes(url.protocol)||url.username||url.password){
       throw Error('Enter an HTTP or HTTPS '+kind+' URL without credentials');
     }
     const download=provider?repositoryFileUrl(url,provider):url;
     const response=await fetch(download,{credentials:'omit',signal:AbortSignal.timeout(15000)});
     if(!response.ok)throw Error('Could not open '+kind+': HTTP '+response.status);
     const value=await response.json();
     if(!form.isConnected||flyout.hidden||target!==doc||project!==projectKey)return;
     if(library){loadComponentLibrary(value);return}
     if(!openCircuit(value))return;
     flyout.hidden=true;
     notice('Circuit opened from '+(provider??'URL'));
   }catch(error){
     if(form.isConnected)notice(error.message||'Could not read this '+kind+' URL');
   }finally{submit.disabled=false}
 };
}
const cloudProjectProviders={
 'Google Drive':{home:'https://drive.google.com/',hosts:['drive.google.com','drive.usercontent.google.com']},
 OneDrive:{home:'https://onedrive.live.com/',hosts:['onedrive.live.com','1drv.ms'],sharePoint:true},
 Dropbox:{home:'https://www.dropbox.com/home',hosts:['dropbox.com','www.dropbox.com','dl.dropboxusercontent.com']}
};
function cloudProjectUrl(value,provider){
 const settings=cloudProjectProviders[provider];
 let url;
 try{url=new URL(value)}catch{}
 if(!url||url.protocol!=='https:'||url.port||url.username||url.password||
   !settings.hosts.includes(url.hostname)&&!(settings.sharePoint&&url.hostname.endsWith('.sharepoint.com')))
   throw Error('Enter an HTTPS '+provider+' file link.');
 url.hash='';
 if(provider==='Dropbox'&&['dropbox.com','www.dropbox.com'].includes(url.hostname)&&/^\/(?:s|scl\/fi)\//.test(url.pathname)){
   url.searchParams.delete('dl');url.searchParams.set('raw','1');
 }
 return url;
}
async function readCloudProject(response){
 const capacity=8_000_000;
 if(Number(response.headers.get('Content-Length'))>capacity)throw Error('The project exceeds the 8 MB online import limit.');
 const reader=response.body?.getReader();
 if(!reader)throw Error('The provider returned an empty response.');
 const decoder=new TextDecoder('utf-8',{fatal:true});
 let length=0,text='';
 try{
   for(;;){
     const {done,value}=await reader.read();
     if(done)break;
     length+=value.byteLength;
     if(length>capacity)throw Error('The project exceeds the 8 MB online import limit.');
     text+=decoder.decode(value,{stream:true});
   }
   return JSON.parse(text+decoder.decode());
 }finally{
   await reader.cancel().catch(()=>{});
   reader.releaseLock();
 }
}
function openCloudProject(provider){
 openMenuPanel('Open cloud project');
 const form=document.createElement('form'),input=document.createElement('input'),submit=document.createElement('button');
 const status=document.createElement('p'),browse=document.createElement('a');
 input.type='url';input.required=true;
 input.setAttribute('aria-label',provider+' project file URL');
 submit.type='submit';submit.textContent='Open project link';
 status.setAttribute('role','status');
 status.textContent='Use a file link, or download your project from '+provider+' and open it here.';
 browse.href=cloudProjectProviders[provider].home;
 browse.target='_blank';browse.rel='noopener noreferrer';browse.textContent='Browse '+provider;
 form.append(input,submit);flyout.append(form,status,browse);
 const local=button(flyout,'Open downloaded file','Open downloaded file');
 local.onclick=()=>{closePanels();importFile()};
 input.focus();
 form.onsubmit=async event=>{
   event.preventDefault();
   let url;
   try{url=cloudProjectUrl(input.value,provider)}catch(error){status.textContent=error.message;return}
   const target=doc,project=projectKey;
   const active=()=>form.isConnected&&!flyout.hidden&&doc===target&&projectKey===project;
   const providerPage=new URL(url);
   if(provider==='Dropbox'&&providerPage.searchParams.has('raw')){
     providerPage.searchParams.delete('raw');providerPage.searchParams.set('dl','1');
   }
   browse.href=providerPage;browse.textContent='Open file on '+provider;
   submit.disabled=true;input.readOnly=true;
   status.textContent='Opening project from '+provider+'…';
   try{
     const response=await fetch(url,{credentials:'omit',signal:AbortSignal.timeout(15000)});
     if(!response.ok||response.headers.get('Content-Type')?.includes('text/html'))throw Error('The link did not return a project file.');
     const value=await readCloudProject(response);
     if(active()&&openCircuit(value)){
       closePanels();
       notice('Circuit opened from '+provider);
     }
   }catch(error){
     if(active())status.textContent=error.message.includes('8 MB')?error.message:
       'Open the file on '+provider+', download it, then choose Open downloaded file.';
   }finally{
     submit.disabled=false;input.readOnly=false;
   }
 };
}
let dcResults=[],relayStates,simulationTimer,controlTimer,recalculateRun,setRunVoltage,simulationFailure='';
const runVoltages=new Map();
function simulationReading(result){
 if(result?.state)return result.state;
 const readings=[];
 if(Number.isFinite(result?.voltage))readings.push(Number(result.voltage.toPrecision(4))+' V');
 if(Number.isFinite(result?.currentA))readings.push(Number((result.currentA*1000).toPrecision(4))+' mA');
 return readings.join(' · ');
}
const safetyInputs=new Map(),safetyMemory=new Map();
function safetyInput(part,key){
 return String(safetyInputs.get(part.id)?.[key]??part.properties?.[key]??sourceParts[part.type].fields[key].default)==='true';
}
function toggleRun(value){
 simulationFailure='';
 let simulationDoc;
 let thermal=[],motors=[];
 const damperRun={positions:new Map(),elapsedSeconds:0};
 const plcRun={scans:new Map(),elapsedSeconds:undefined};
 const controlClock={nowSeconds:0,started:new Map(),starters:new Map()};
 let nextTransition=Infinity;
 const safetyRun={memory:safetyMemory,input:safetyInput};
 const readSensors=()=>evaluateSensors(simulationDoc,relayStates,damperRun,safetyRun,plcRun);
 const calculate=()=>{
   for(const part of simulationDoc.parts){
     if(sourceParts[part.type]?.modelId!=='catalog-safety-relay')continue;
     const memory=safetyMemory.get(part.id)??{armed:false,resetReady:false,previousReset:false};
     const next=scanSafetyReset(memory,safetyInput(part,'channelAClosed'),safetyInput(part,'channelBClosed'),safetyInput(part,'reset'));
     safetyMemory.set(part.id,next);
     relayStates.set(part.id,next.armed);
   }
   controlClock.nowSeconds=performance.now()/1000;
   const control=evaluateControl(simulationDoc,relayStates,controlClock);
   nextTransition=control.reduce((earliest,result)=>Math.min(earliest,result.nextTimerAt??Infinity),Infinity);
   for(const result of control)if(result.relay)relayStates.set(result.id,result.relayState??result.active);
   const previous=motors;
   motors=evaluateMotors(simulationDoc,relayStates,previous).map(result=>
     result.dol?result:previous.find(item=>item.id===result.id&&item.advance&&JSON.stringify(item.feeds)===JSON.stringify(result.feeds))??result
   );
   const signals=[...control,...readSensors(),...motors];
   const dcPresent=simulationDoc.parts.some(part=>isDcSource(part)||['R','C','L'].includes(part.type));
   const hasGround=simulationDoc.parts.some(part=>part.type==='G');
   const clockedDecade=simulationDoc.parts.some(part=>part.type==='simulator:active.cd4026be-decade'&&String(part.properties?.clocked)==='true');
   const boundedFixture=simulationDoc.parts.some(part=>sourceParts[part.type]?.modelId==='simulator-lm2577-boost'||
     (!clockedDecade&&sourceParts[part.type]?.modelId==='simulator-kingbright-display'));
   if(boundedFixture||(signals.length||thermal.length)&&(!hasGround||((motors.length||thermal.length)&&!dcPresent))){
     dcResults=signals;
   }else{
     const solved=solveDC(simulationDoc,relayStates);
     const analog=new Map(solved.filter(result=>result.analogInputs).map(result=>[result.id,result.analogInputs]));
     const readings=signals.filter(result=>!clockedDecade||!simulationDoc.parts.some(part=>part.id===result.id&&sourceParts[part.type]?.modelId==='simulator-kingbright-display'));
     dcResults=[...solved.filter(result=>!analog.has(result.id)),...readings.map(result=>{
       const measured=analog.get(result.id);
       if(!measured||!result.analogInputs)return result;
       const analogInputs={...result.analogInputs};
       for(const [channel,reading] of Object.entries(measured)){
         if(Number.isFinite(reading.voltage??reading.currentMa))analogInputs[channel]=reading;
       }
       return {...result,analogInputs,state:result.digitalState+' · '+formatOnboardAnalogInputs(analogInputs)};
     })];
   }
   if(run&&recalculateRun===calculate)scheduleContactTransition();
 };
 function scheduleContactTransition(){
   clearTimeout(controlTimer);
   if(!Number.isFinite(nextTransition))return;
   controlTimer=setTimeout(()=>{
     if(!run||recalculateRun!==calculate)return;
     try{calculate();draw();refreshSimulationPanel?.()}
     catch(error){toggleRun(false);simulationFailure=error.message;refreshSimulationPanel?.();notice(error.message)}
   },Math.max(1,Math.ceil(nextTransition*1000-performance.now())));
 }
 if(value){
   try{
     simulationDoc=linkedSimulationCircuit(pages,page);
     relayStates=new Map();
     safetyInputs.clear();safetyMemory.clear();
     thermal=createThermalRun(simulationDoc);
     calculate();
     if(thermal.length)advanceThermalRun(thermal,evaluateOverloadCurrents(simulationDoc,motors,relayStates),0);
   }
   catch(error){simulationFailure=error.message;refreshSimulationPanel?.();notice(error.message);return}
 }
 if(!value){safetyInputs.clear();safetyMemory.clear();runVoltages.clear()}
 clearInterval(simulationTimer);
 clearTimeout(controlTimer);
 simulationTimer=undefined;
 const status=$('simStatus');
 status.removeAttribute('title');
 run=value;status.textContent=run?'Running':'Ready';$('run').textContent=run?'■ Stop':'▶ Run';
 recalculateRun=run?calculate:undefined;
 if(run)scheduleContactTransition();
 setRunVoltage=run&&simulationDoc.parts.some(part=>['simulator:active.sn74hc161n-counter','simulator:active.cd4026be-decade'].includes(part.type)&&String(part.properties?.clocked)==='true'||['simulator-ideal-schmitt','simulator-hc08-first-gate','simulator-hc32-first-gate','simulator-hc86-first-gate','simulator-hc02-latch','simulator-hc74-register','simulator-hc74-ring','simulator-cd4027-clocked','simulator-clocked-debounce','simulator-traffic-demo','simulator-ideal-nmos','simulator-ideal-pmos','simulator-source-npn'].includes(sourceParts[part.type]?.modelId))
   ?(id,voltage)=>{
     const previous=simulationDoc;
     simulationDoc={...previous,parts:previous.parts.map(part=>part.id===id?{...part,value:voltage+' V'}:part)};
     try{calculate()}
     catch(error){simulationDoc=previous;throw error}
     runVoltages.set(id,voltage);
     draw();refreshSimulationPanel?.();
   }:undefined;
 draw();
 if(run&&(thermal.length||motors.some(result=>result.advance)||dcResults.some(result=>result.moving)||plcRun.scans.size)){
   const showResults=()=>{
     const transients=motors.filter(result=>result.advance);
     status.textContent=thermal.some(device=>device.state.tripped)?'Overload tripped':
       transients.length?`${transients[0].speedRpm.toFixed(0)} rpm`:'Running';
     status.title=[...transients.map(result=>result.designator+' '+result.state),
       ...thermal.map(device=>device.designator+' '+(device.error??`${device.currentA.toFixed(2)} A · ${Math.round(device.state.level*100)}% heat`))].join(' · ');
     if(!propertyPanel.hidden)updateSimulationReadout();
     refreshSimulationPanel?.();
   };
   showResults();
   simulationTimer=setInterval(()=>{
     try{
       let redraw=false;
       for(let step=0;step<10;step++){
         for(const result of motors)result.advance?.(1);
         if(!thermal.length)continue;
         const currents=evaluateOverloadCurrents(simulationDoc,motors,relayStates);
         if(advanceThermalRun(thermal,currents,0.01)){
           for(const device of thermal)relayStates.set(device.id,device.state.tripped);
           calculate();
           redraw=true;
         }
       }
       if(redraw){
         draw();
         notice(thermal.filter(device=>device.state.tripped).map(device=>device.designator+' tripped').join(' · '));
       }
       if(dcResults.some(result=>result.moving)||plcRun.scans.size){
         damperRun.elapsedSeconds=0.1;
         plcRun.elapsedSeconds=0.1;
         const readings=new Map(readSensors().map(result=>[result.id,result]));
         damperRun.elapsedSeconds=0;
         plcRun.elapsedSeconds=undefined;
         dcResults=dcResults.map(result=>readings.get(result.id)??result);
         draw();
       }
       showResults();
     }catch(error){toggleRun(false);simulationFailure=error.message;refreshSimulationPanel?.();notice(error.message)}
   },100);
 }
 if(run&&dcResults.length&&!refreshSimulationPanel)notice(dcResults.map(result=>result.designator+' '+simulationReading(result)).join(' · '));
}
const actions={ 'Zoom in':()=>setZoom(view.k*1.25),'Zoom out':()=>setZoom(view.k/1.25),'Select all':()=>menuActions['Select All'](),'Toggle grid':()=>setDiagramFormat('grid',doc.format?.grid===false),'Switch elbow':switchElbow,'Add resistor':()=>choose('R'),Inductor:()=>choose('L'),Library:()=>toggleLibrary(),'Toggle telemetry':()=>document.getElementById('telemetry').toggleAttribute('hidden'),'Hide toolbar tools':()=>setToolbarExpanded(false),'Show toolbar tools':()=>setToolbarExpanded(true),
 Select:()=>{choose(null);draw()},Pan:()=>{choose(null);selectMode('Pan');draw()},
 Wire:()=>{choose(null);selectMode('Wire');notice('Click a terminal to start a wire')},
 'Measure Distance':()=>{choose(null);selectMode('Measure Distance');notice('Click two points to measure distance')},
 'Add Dimension':()=>{choose(null);selectMode('Add Dimension');notice('Click two points to add a saved dimension')},
 'Edit Waypoints':()=>{
   choose(null);selectMode('Edit Waypoints');
   notice('Select a wire, then drag a handle. Double-click wire to add a bend. Alt-click removes a bend.');
 },
 Resistor:()=>choose('R'),Ground:()=>choose('G'),Fit:fit,'100%':()=>setZoom(1),
 Undo:()=>history(undo,redo),Redo:()=>history(redo,undo),Delete:remove,
 Cut:cut,Copy:copy,Paste:paste,Duplicate:()=>duplicate(captureSelection({retainExternalLinks:true}),undefined,{retainExternalLinks:true}),
 Rotate:()=>transform('r'),'Mirror horizontal':()=>transform('x'),'Mirror vertical':()=>transform('y'),
 'New page':()=>workspaceActive?appendSheets([emptyPage()]):setPage(0),
 'Export circuit':exportFile,'Import circuit':importFile,
 Run:()=>toggleRun(!run),Reset:()=>{dcResults=[];toggleRun(false);notice('Simulation reset')},
 Share:shareCircuit,
 Account:openBrowserWorkspace
};
function selectOnly(items){
 const visible=visibleCanvasItems(),ids=new Set([...visible.parts,...visible.wires].map(item=>item.id));
 selection=new Set(items.filter(item=>ids.has(item.id)).map(item=>item.id));
 const groups=new Set(visible.parts.filter(part=>selection.has(part.id)&&part.groupId&&part.groupId!==editingGroup)
   .map(part=>part.groupId));
 for(const part of visible.parts)if(groups.has(part.groupId))selection.add(part.id);
 draw();
}
function addSelectedPart(part){
 if(!part)return;
 const group=part.groupId;
 if(group&&group!==editingGroup){
   for(const member of visibleCanvasItems().parts)if(member.groupId===group)selection.add(member.id);
 }else selection.add(part.id);
}
function groupedContainerMembers(ids){
 const parts=visibleCanvasItems().parts;
 const members=containerMembers(parts,ids);
 const groups=new Set();
 let changed=true;
 while(changed){
   changed=false;
   for(const part of parts)if(members.has(part.id)&&part.groupId&&part.groupId!==editingGroup)groups.add(part.groupId);
   for(const part of parts)if(groups.has(part.groupId)&&!members.has(part.id)){
     for(const member of containerMembers(parts,[part.id]))members.add(member);
     changed=true;
   }
 }
 return members;
}
function pruneGroups(){
 const counts=new Map();
 for(const part of doc.parts)if(part.groupId)counts.set(part.groupId,(counts.get(part.groupId)??0)+1);
 for(const part of doc.parts)if(counts.get(part.groupId)===1)delete part.groupId;
 if(editingGroup&&(counts.get(editingGroup)??0)<2)editingGroup=undefined;
}
function groupSelection(){
 const chosen=doc.parts.filter(part=>selection.has(part.id));
 if(chosen.length<2){notice('Select at least two components to group');return}
 const groups=new Set(chosen.map(part=>part.groupId).filter(Boolean));
 const members=doc.parts.filter(part=>selection.has(part.id)||groups.has(part.groupId));
 if(members.some(part=>part.locked)){notice('Unlock the components before grouping');return}
 if(groups.size===1&&members.every(part=>part.groupId))return;
 edit(()=>{
   const group=id();
   for(const part of members){part.groupId=group;selection.add(part.id)}
   editingGroup=undefined;
 });
}
function ungroupSelection(removeOnly=false){
 const chosen=doc.parts.filter(part=>selection.has(part.id)&&part.groupId);
 if(!chosen.length){notice('Select a grouped component');return}
 const ids=new Set(chosen.map(part=>part.groupId));
 const members=removeOnly?chosen:doc.parts.filter(part=>ids.has(part.groupId));
 if(members.some(part=>part.locked)){notice('Unlock the components before changing the group');return}
 edit(()=>{for(const part of members)delete part.groupId;pruneGroups()});
}
function enterGroup(){
 const chosen=doc.parts.filter(part=>selection.has(part.id));
 const group=chosen[0]?.groupId;
 if(!group||!chosen.every(part=>part.groupId===group)){notice('Select one group to enter');return}
 editingGroup=group;selection=new Set([chosen[0].id]);draw();
 notice('Editing group members individually');
}
function exitGroup(){
 if(!editingGroup){notice('No group is open');return}
 const group=editingGroup;editingGroup=undefined;
 selectOnly(doc.parts.filter(part=>part.groupId===group));
}
function movableGroupMembers(){
 const members=groupedContainerMembers(selection);
 const locked=new Set(doc.parts.filter(part=>part.locked===true).map(part=>part.id));
 if(!locked.size)return members;
 for(const part of doc.parts){
   if(!members.has(part.id)||(!isContainer(part)&&(!part.groupId||part.groupId===editingGroup)))continue;
   const group=groupedContainerMembers([part.id]);
   if([...group].some(id=>locked.has(id)))for(const id of group)members.delete(id);
 }
 for(const id of locked)members.delete(id);
 return members;
}
function togglePositionLock(){
 const selected=doc.parts.filter(part=>selection.has(part.id));
 if(!selected.length){notice('Select components to lock or unlock');return}
 const locked=selected.some(part=>part.locked!==true);
 edit(()=>{
   for(const part of selected){
     if(locked)part.locked=true;
     else delete part.locked;
   }
   displayedPart=null;
 });
 notice(locked?'Component position locked':'Component position unlocked');
}
function switchElbow(){
 const wires=visibleCanvasItems().wires.filter(wire=>selection.has(wire.id));
 if(pending||!wires.length){bend=!bend;draw();return}
 edit(()=>{
   for(const wire of wires){
     const relationship=wire.style?.relationship;
     const elbow=Object.hasOwn(drawsheetElbows,relationship)?drawsheetElbows[relationship]:null;
     if(elbow&&!wire.via?.length)wire.style.relationship=elbow.axis==='x'?
       'drawsheet-vertical-elbow':'drawsheet-horizontal-elbow';
     else wire.bend=!wire.bend;
   }
 });
}
function clearWaypoints(){
 const wires=doc.wires.filter(wire=>selection.has(wire.id)&&wire.via?.some(point=>!point.j));
 if(!wires.length){notice('Select a wire with removable bends');return}
 edit(()=>{for(const wire of wires)wire.via=wire.via.filter(point=>point.j)});
 notice(wires.length===1?'Wire bends cleared':'Bends cleared from '+wires.length+' wires');
}
function autosizeSelectedText(){
 const textTypes=['drawsheet:stencil-general-text:text','drawsheet:stencil-general-text:textbox'];
 const selected=doc.parts.filter(part=>selection.has(part.id)&&!part.locked&&textTypes.includes(part.type));
 if(!selected.length){notice('Select editable Text or Textbox items to autosize.');return}
 edit(()=>{
   for(const part of selected){
     const fields=sourceParts[part.type].fields;
     part.properties={Caption:fields.Caption.default,'Text color':fields['Text color'].default,...part.properties};
     part.type=autosizeTextType;
   }
 });
}
function editSelected(){
 const {parts,wires}=visibleCanvasItems();
 const selected=[...parts,...wires].filter(item=>selection.has(item.id));
 if(selected.length!==1){notice('Select one component or wire to edit its data');return}
 toggleProperties(true);
 const field=propertyFields.querySelector('[name^="source:"]:not(:disabled)')??
   propertyFields.querySelector('[name="value"],[name="wireRelationship"]');
 field?.focus();
}
function geometryCoordinate(parent,label,value){
 const row=document.createElement('label'),input=document.createElement('input');
 row.textContent=label;input.type='number';input.step='any';input.min=-1000000;input.max=1000000;
 input.required=true;input.value=value;
 row.append(input);parent.append(row);
 return input;
}
function geometryOption(parent,label,options,value){
 const row=document.createElement('label'),select=document.createElement('select');
 row.textContent=label;select.setAttribute('aria-label',label);
 for(const [name,option] of options)select.add(new Option(name,option));
 select.value=value;
 row.append(select);parent.append(row);
 return select;
}
function applyComponentGeometry(part,target,orientation,members){
 const dx=target.x-part.x,dy=target.y-part.y;
 if(dx||dy){
   const movement=new Map();
   for(const member of doc.parts)if(members.has(member.id)){
     member.x+=dx;member.y+=dy;
     movement.set(member.id,{x:dx,y:dy});
   }
   translateWireRoutes(doc.wires,doc.wires,wireTranslationPlan(doc.wires,movement));
   for(const member of doc.parts)if(members.has(member.id)&&!members.has(member.containerId))assignContainer(doc.parts,member);
 }
 Object.assign(part,orientation);
}
function editGeometry(){
 const part=doc.parts.find(item=>selection.has(item.id));
 const wire=doc.wires.find(item=>selection.has(item.id));
 if(selection.size!==1||(!part&&!wire)){notice('Select one component or wire to edit its geometry');return}
 if(part?.locked){notice('Unlock the component before editing its geometry');return}
 openMenuPanel(part?'Component geometry':'Wire geometry');
 const form=document.createElement('form'),apply=document.createElement('button');
 apply.textContent='Apply';
 if(part){
   const x=geometryCoordinate(form,'X (px)',part.x),y=geometryCoordinate(form,'Y (px)',part.y);
   const angles=[...new Set([0,90,180,270,part.r??0])];
   const rotation=geometryOption(form,'Rotation',angles.map(angle=>[angle+'°',angle]),part.r??0);
   const mirrors=['fx','fy'].map((key,index)=>geometryOption(form,
     'Mirror symbol '+(index===0?'horizontally':'vertically'),[['Off','1'],['On','-1']],part[key]??1));
   form.onsubmit=event=>{
     event.preventDefault();
     if(!doc.parts.includes(part)||part.locked){flyout.hidden=true;return}
     const target=snapped({x:x.valueAsNumber,y:y.valueAsNumber});
     const dx=target.x-part.x,dy=target.y-part.y;
     const [fx,fy]=mirrors.map(input=>Number(input.value)),r=Number(rotation.value);
     const members=movableGroupMembers();
     if(dx||dy||r!==(part.r??0)||fx!==(part.fx??1)||fy!==(part.fy??1)){
       if(!members.has(part.id)){notice('Unlock the components before editing their geometry');return}
       edit(()=>applyComponentGeometry(part,target,{r,fx,fy},members));
     }
     flyout.hidden=true;
   };
 }else{
   const relationship=wire.style?.relationship;
   const elbow=!wire.via?.length&&Object.hasOwn(drawsheetElbows,relationship)?drawsheetElbows[relationship]:null;
   const initialBend=elbow?elbow.axis==='y':Boolean(wire.bend);
   const bendChoice=geometryOption(form,'Route first',[
     ['Horizontal','false'],['Vertical','true']
   ],String(initialBend));
   const vertices=document.createElement('div'),add=document.createElement('button'),rows=new Map();
   const junctionFields=new Map(),endpointFields=new Map();
   add.type='button';add.textContent='Add waypoint';form.append(vertices,add);
   const addRow=(point,endKey)=>{
     if(point.j&&junctionFields.has(point.j)){
       if(!endKey)rows.set({},()=>point);
       return;
     }
     const row=document.createElement('fieldset'),heading=document.createElement('legend');
     heading.textContent=point.j?'Shared junction':endKey==='a'?'Start point':endKey==='b'?'End point':'Waypoint';
     row.append(heading);vertices.append(row);
     const x=geometryCoordinate(row,'X (px)',point.x),y=geometryCoordinate(row,'Y (px)',point.y);
     const read=()=>snapped({x:x.valueAsNumber,y:y.valueAsNumber});
     if(!endKey)rows.set(row,()=>point.j?point:read());
     if(point.j){junctionFields.set(point.j,{point,read});return}
     if(endKey){endpointFields.set(endKey,read);return}
     const remove=document.createElement('button');
     remove.type='button';remove.textContent='Remove waypoint';row.append(remove);
     remove.onclick=()=>{rows.delete(row);row.remove()};
   };
   for(const point of wire.via??[])addRow(point);
   for(const key of ['a','b'])if(!wire[key].part)addRow(wire[key],key);
   add.onclick=()=>{
     if(rows.size>=100){notice('This wire already has 100 waypoints');return}
     const last=[...rows.values()].at(-1)?.()??endpoint(doc,wire.a),end=endpoint(doc,wire.b);
     addRow(snapped({x:(last.x+end.x)/2,y:(last.y+end.y)/2}));
   };
   form.onsubmit=event=>{
     event.preventDefault();
     if(!doc.wires.includes(wire)){flyout.hidden=true;return}
     const via=[...rows.values()].map(point=>point()),bend=bendChoice.value==='true';
     const ends={};
     for(const [key,read] of endpointFields){
       const next=read();
       if(next.x!==wire[key].x||next.y!==wire[key].y)ends[key]={...wire[key],...next};
     }
     const junctions=new Map();
     for(const [id,{point,read}] of junctionFields){
       const next=read();
       if(next.x!==point.x||next.y!==point.y)junctions.set(id,next);
     }
     if(Object.keys(ends).length||junctions.size||JSON.stringify(via)!==JSON.stringify(wire.via??[])||bend!==initialBend)edit(()=>{
       Object.assign(wire,ends,{via,bend});
       if(elbow&&!via.length&&bend!==initialBend)wire.style.relationship=bend?
         'drawsheet-vertical-elbow':'drawsheet-horizontal-elbow';
       if(junctions.size)for(const connection of doc.wires){
         for(const point of [connection.a,connection.b,...(connection.via??[])]){
           const next=junctions.get(point.j);
           if(next)Object.assign(point,next);
         }
       }
     });
     flyout.hidden=true;
   };
 }
 form.append(apply);flyout.append(form);
 form.querySelector('input,select')?.focus();
}
function editStyle(){
 if(!selection.size){notice('Select a component or wire to edit its style');return}
 toggleProperties(true);
 const symbolColor=propertyFields.querySelector('[name="symbolColor"]');
 const style=symbolColor?.closest('details');
 if(style){
   style.open=true;
   style.querySelector('summary').focus();
 }else propertyFields.querySelector('[name="wireColor"]')?.focus();
}
function openPageSetup(){
 selectOnly([]);
 toggleProperties(true);
 propertyFields.querySelector('[data-diagram-field="paper"]')?.focus();
}
function editPageScale(){
 openMenuPanel('Worksheet scale');
 const form=document.createElement('form'),label=document.createElement('label');
 const input=document.createElement('input'),apply=document.createElement('button');
 label.textContent='Scale (%)';input.type='number';input.min=25;input.max=400;
 input.step='any';input.required=true;input.value=Number((paperScale(doc.format)*100).toFixed(6));
 label.append(input);apply.textContent='Apply';form.append(label,apply);flyout.append(form);input.focus();
 form.onsubmit=event=>{
   event.preventDefault();
   const value=input.valueAsNumber/100;
   if(value!==paperScale(doc.format))setDiagramFormat('pageScale',value);
   flyout.hidden=true;
 };
}
function editAnnotation(key){
 const selected=doc.parts.filter(part=>selection.has(part.id));
 if(selected.length!==1){notice('Select one component to edit its '+key);return}
 const [part]=selected;
 const isLink=key==='link',linkSymbol=isLink&&part.type===linkAnnotationType;
 const caption=isLink?'Component link':'Component tooltip';
 openMenuPanel(caption);
 const form=document.createElement('form');
 const input=document.createElement('input');
 input.setAttribute('aria-label',caption);
 input.value=linkSymbol?part.properties?.Destination??defaultLinkUrl:part[key]??'';
 input.maxLength=isLink?2048:300;
 const save=document.createElement('button');
 save.type='submit';save.textContent='Apply';
 form.append(input,save);flyout.append(form);input.focus();input.select();
 form.onsubmit=event=>{
   event.preventDefault();
   if(!doc.parts.includes(part))return;
   let value=input.value.trim();
   if(isLink&&value){
     const url=linkAnnotationUrl(value);
     if(!url){notice('Enter an HTTP or HTTPS destination');return}
     value=url;
   }
   edit(()=>{
     if(linkSymbol)part.properties={...part.properties,Destination:value};
     else if(value)part[key]=value;
     else delete part[key];
   });
   flyout.hidden=true;
   if(isLink&&value)notice('Ctrl-click or Cmd-click the component to open its link');
 };
}
function reorder(front,oneStep=false){
 const isSelected=part=>selection.has(part.id);
 let ordered=[...doc.parts];
 if(oneStep){
  const step=front?1:-1;
  for(let i=front?ordered.length-2:1;i>=0&&i<ordered.length;i-=step){
   const next=ordered[i+step];
   if(next&&isSelected(ordered[i])&&!isSelected(next)){
    [ordered[i],ordered[i+step]]=[next,ordered[i]];
   }
  }
 }else{
  const selected=ordered.filter(isSelected),rest=ordered.filter(part=>!isSelected(part));
  ordered=front?[...rest,...selected]:[...selected,...rest];
 }
 if(ordered.some((part,index)=>part!==doc.parts[index]))edit(()=>{doc.parts=ordered});
}
function align(axis,mode){
 const {roots,members,byId}=arrangementGroups();
 if(roots.length<2){notice('Select at least two movable components to align');return}
 const bounds=arrangementBounds(roots,members,byId,axis);
 const anchors=bounds.map(({min,max})=>mode==='min'?min:mode==='max'?max:(min+max)/2);
 const target=mode==='min'?Math.min(...anchors):mode==='max'?Math.max(...anchors):anchors.reduce((a,b)=>a+b,0)/anchors.length;
 moveArrangement(roots.map((root,i)=>arrangementOffset(root,axis,root[axis]+target-anchors[i])),members,byId);
}
function distribute(axis){
 const {roots,members,byId}=arrangementGroups();
 if(roots.length<3){notice('Select at least three movable components to distribute');return}
 const bounds=arrangementBounds(roots,members,byId,axis).sort((a,b)=>a.min-b.min);
 const span=Math.max(...bounds.map(({max})=>max))-bounds[0].min;
 const occupied=bounds.reduce((sum,{min,max})=>sum+max-min,0);
 const gap=(span-occupied)/(bounds.length-1);
 let edge=bounds[0].min;
 const offsets=bounds.map(({root,min,max})=>{
   const offset=arrangementOffset(root,axis,root[axis]+edge-min);
   edge+=max-min+gap;
   return offset;
 });
 moveArrangement(offsets,members,byId);
}
function arrangementBounds(roots,members,byId,axis){
 const symbols=new Map([...world.querySelectorAll('[data-part]')].map(node=>[node.dataset.part,node]));
 return roots.map(root=>{
   let min=Infinity,max=-Infinity;
   for(const id of members.get(root.id)){
     const part=byId.get(id),symbol=symbols.get(id)?.querySelector('.part-symbol');
     if(!symbol)continue;
     const {x,y,width,height}=symbol.parentNode.getBBox();
     const matrix=new DOMMatrix().rotate(part.r||0).scale(part.fx||1,part.fy||1);
     for(const [cornerX,cornerY] of [[x,y],[x+width,y],[x,y+height],[x+width,y+height]]){
       const value=part[axis]+matrix.transformPoint({x:cornerX,y:cornerY})[axis];
       min=Math.min(min,value);
       max=Math.max(max,value);
     }
   }
   return {root,min:Number.isFinite(min)?min:root[axis],max:Number.isFinite(max)?max:root[axis]};
 });
}
function arrangementOffset(root,axis,value){
 const target=snapped({...root,[axis]:value});
 return {root,dx:target.x-root.x,dy:target.y-root.y};
}
function arrangementGroups(){
 const byId=new Map(doc.parts.map(part=>[part.id,part]));
 const movable=movableGroupMembers();
 const ownerByMember=new Map(),members=new Map();
 for(const part of doc.parts){
   if(!selection.has(part.id)||!movable.has(part.id)||ownerByMember.has(part.id))continue;
   if(hasSelectedContainer(part))continue;
   const group=groupedContainerMembers([part.id]);
   const overlappingRoots=new Set([...group].map(id=>ownerByMember.get(id)).filter(Boolean));
   const root=overlappingRoots.values().next().value??part.id;
   for(const overlap of overlappingRoots){
     for(const id of members.get(overlap))group.add(id);
     if(overlap!==root)members.delete(overlap);
   }
   members.set(root,group);
   for(const id of group)ownerByMember.set(id,root);
 }
 return {roots:[...members.keys()].map(id=>byId.get(id)),members,byId};
 function hasSelectedContainer(part){
   const seen=new Set([part.id]);
   for(let id=part.containerId;id&&!seen.has(id);id=byId.get(id)?.containerId){
     if(selection.has(id))return true;
     seen.add(id);
   }
   return false;
 }
}
function layoutSelection(mode){
 const {roots,members,byId}=arrangementGroups();
 if(roots.length<2){notice('Select at least two components to arrange');return}
 const center=roots.reduce((point,part)=>({x:point.x+part.x/roots.length,y:point.y+part.y/roots.length}),{x:0,y:0});
 const symbols=new Map([...world.querySelectorAll('[data-part]')].map(node=>[node.dataset.part,node]));
 let radius=60;
 for(const root of roots){
   for(const id of members.get(root.id)){
     const part=byId.get(id),box=symbols.get(id)?.getBBox();
     if(!part||!box)continue;
     const x=part.x-root.x+box.x,y=part.y-root.y+box.y;
     radius=Math.max(radius,Math.hypot(Math.max(Math.abs(x),Math.abs(x+box.width)),Math.max(Math.abs(y),Math.abs(y+box.height))));
   }
 }
 const spacing=radius*2+40;
 if(mode==='x'||mode==='y')roots.sort((a,b)=>a[mode]-b[mode]);
 const linear=mode==='circle'||mode==='x'||mode==='y';
 const targets=linear?null:connectedLayoutTargets(mode,roots,members,spacing,center);
 const offsets=roots.map((root,index)=>{
   let target;
   if(targets)target=snapped(targets.get(root.id));
   else if(mode==='circle'){
     const ring=spacing/(2*Math.sin(Math.PI/roots.length));
     const angle=2*Math.PI*index/roots.length-Math.PI/2;
     target=snapped({x:center.x+ring*Math.cos(angle),y:center.y+ring*Math.sin(angle)});
   }else{
     target=snapped({...center,[mode]:center[mode]+spacing*(index-(roots.length-1)/2)});
   }
   return {root,dx:target.x-root.x,dy:target.y-root.y};
 });
 moveArrangement(offsets,members,byId);
}
function moveArrangement(offsets,members,byId){
 if(offsets.some(({dx,dy})=>dx||dy))edit(()=>{
   const movement=new Map();
   for(const {root,dx,dy} of offsets)for(const id of members.get(root.id)){
     const part=byId.get(id);
     part.x+=dx;part.y+=dy;
     movement.set(id,{x:dx,y:dy});
   }
   translateWireRoutes(doc.wires,doc.wires,wireTranslationPlan(doc.wires,movement));
 });
}
function graphRanks(keys,edges){
 const ranks=new Map(),incoming=new Map(keys.map(key=>[key,0])),outgoing=new Map(keys.map(key=>[key,[]]));
 for(const {from,to} of edges){incoming.set(to,incoming.get(to)+1);outgoing.get(from).push(to)}
 const visit=roots=>{
   const queue=roots.slice();
   for(const key of roots)ranks.set(key,0);
   for(let i=0;i<queue.length;i++){
     const key=queue[i];
     for(const to of outgoing.get(key)){
       if(ranks.has(to))continue;
       ranks.set(to,ranks.get(key)+1);queue.push(to);
     }
   }
 };
 visit(keys.filter(key=>incoming.get(key)===0));
 for(const key of keys)if(!ranks.has(key))visit([key]);
 return ranks;
}
function connectedLayoutTargets(mode,roots,members,spacing,center){
 const owner=new Map(),keys=roots.map(root=>root.id),edges=[];
 for(const [root,group] of members)for(const id of group)owner.set(id,root);
 const seen=new Set(),junctions=new Map();
 const connect=(from,to)=>{
   if(!from||!to||from===to||seen.has(from+':'+to))return;
   edges.push({from,to});seen.add(from+':'+to);
 };
 for(const wire of doc.wires){
   const from=owner.get(wire.a.part),to=owner.get(wire.b.part);
   connect(from,to);
   for(const point of [wire.a,wire.b,...(wire.via??[])])if(point.j){
     if(!junctions.has(point.j))junctions.set(point.j,new Set());
     const owners=junctions.get(point.j);
     if(from)owners.add(from);
     if(to)owners.add(to);
   }
 }
 for(const [first,...rest] of junctions.values())for(const other of rest)connect(first,other);
 if(mode==='organic')return organicLayoutTargets(keys,edges,spacing,center);
 const ranks=edges.length?graphRanks(keys,edges):new Map(keys.map((key,index)=>[key,index]));
 const layers=new Map(),parents=new Map(),positions=new Map(),sides=new Map(),branches=new Map();
 for(const key of keys){
   const rank=ranks.get(key);
   if(!layers.has(rank))layers.set(rank,[]);
   layers.get(rank).push(key);
 }
 for(const {from,to} of edges)if(ranks.get(from)<ranks.get(to)&&!parents.has(to))parents.set(to,from);
 let ring=0;
 for(const [rank,layer] of [...layers].sort(([a],[b])=>a-b)){
   const count=layer.length,lanes=new Map();
   let last=-Infinity;
   if(mode==='radial'){
     const minimum=count>1?spacing/(2*Math.sin(Math.PI/count)):0;
     ring=Math.max(minimum,rank>0?ring+spacing:0);
   }
   for(const [index,key] of layer.entries()){
     let x=(index-(count-1)/2)*spacing,y=rank*spacing;
     const parent=parents.get(key);
     if(mode==='radial'){
       const angle=2*Math.PI*index/count-Math.PI/2;
       x=ring*Math.cos(angle);y=ring*Math.sin(angle);
     }else if(mode==='mindmap'){
       const branch=branches.get(parent)??0;
       const side=rank===0?0:sides.get(parent)||(branch%2?-1:1);
       branches.set(parent,branch+1);sides.set(key,side);
       const lane=lanes.get(side)??0;lanes.set(side,lane+1);
       x=rank*spacing*side;y=lane*spacing;
     }else if(mode==='org'){
       x=Math.max(positions.get(parent)?.x??x,last+spacing);
       last=x;y=rank*spacing*1.25;
     }
     positions.set(key,{x,y});
   }
 }
 return centerLayout(positions,center);
}
function centerLayout(positions,center){
 const average=[...positions.values()].reduce((sum,p)=>({x:sum.x+p.x/positions.size,y:sum.y+p.y/positions.size}),{x:0,y:0});
 return new Map([...positions].map(([key,p])=>[key,{x:center.x+p.x-average.x,y:center.y+p.y-average.y}]));
}
function organicLayoutTargets(keys,edges,spacing,center){
 const columns=Math.ceil(Math.sqrt(keys.length));
 const points=new Map(keys.map((key,index)=>[key,{x:(index%columns)*spacing,y:Math.floor(index/columns)*spacing}]));
 for(let iteration=0;iteration<30;iteration++){
   const changes=new Map(keys.map(key=>[key,{x:0,y:0}])),cells=new Map();
   const force=(from,to,pull)=>{
     const a=points.get(from),b=points.get(to),dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy)||1;
     const amount=pull?(length-spacing*1.35)*.09/length:-Math.max(0,spacing-length)*.45/length;
     const x=(dx||(!dy?1:0))*amount,y=dy*amount;
     changes.get(from).x+=x;changes.get(from).y+=y;changes.get(to).x-=x;changes.get(to).y-=y;
   };
   for(const [key,p] of points){
     const col=Math.floor(p.x/spacing),row=Math.floor(p.y/spacing);
     for(let i=col-1;i<=col+1;i++)for(let j=row-1;j<=row+1;j++){
       for(const other of cells.get(i+','+j)??[])force(key,other,false);
     }
     const cell=col+','+row;
     if(!cells.has(cell))cells.set(cell,[]);
     cells.get(cell).push(key);
   }
   for(const {from,to} of edges)force(from,to,true);
   const limit=spacing*(30-iteration)/120;
   for(const [key,p] of points){
     const change=changes.get(key);
     p.x+=Math.max(-limit,Math.min(limit,change.x));p.y+=Math.max(-limit,Math.min(limit,change.y));
   }
 }
 return centerLayout(points,center);
}
const systemAppearance=matchMedia('(prefers-color-scheme: light)');
let studioAppearance='Dark';
function appearance(value){
 studioAppearance=value;
 const light=value==='Light'||(value==='Automatic'&&systemAppearance.matches);
 studio.classList.toggle('light',light);document.getElementById('theme').value=light?'Light':'Dark';
 try{localStorage.setItem('adigun-multi-editor:theme',value)}catch{}
 document.documentElement.dataset.hbTheme=light?'light':'dark';dispatchEvent(new CustomEvent('hb-theme-applied',{detail:light?'light':'dark'}));
}
systemAppearance.addEventListener('change',()=>{if(studioAppearance==='Automatic')appearance('Automatic')});
try{appearance(localStorage.getItem('adigun-multi-editor:theme')||'Dark')}catch{appearance('Dark')}
addEventListener('hb-theme-change',event=>appearance(event.detail));
function setStudioTheme(theme){
 if(theme==='classic')delete studio.dataset.studioTheme;
 else studio.dataset.studioTheme=theme;
}
function renderSavedProjects(recent=false){
 const legacy=[];
 function renderProject(parent,key,saved){
     const item=button(parent,saved.title||'Untitled Circuit','Open saved project');
     item.setAttribute('aria-label',item.textContent);
     item.onclick=()=>openProject(key);
     if(!recent){
       const remove=document.createElement('button');
       remove.type='button';remove.textContent='Delete';
       remove.setAttribute('aria-label','Delete saved project '+item.textContent);
       remove.onclick=()=>{
         if(!confirm('Delete the saved copy of '+item.textContent+' from this browser?'))return;
         try{deleteSavedProject(key)}
         catch{notice('Could not delete the saved project');return}
         pruneRecentProjects();
         openMenuPanel('Saved projects');
       };
       item.after(remove);
     }
 }
 for(const key of savedProjectKeys(recent)){
   const saved=readSavedProject(key);
   if(!saved)continue;
   if(saved.saveMode==='manual')renderProject(flyout,key,saved);
   else if(!recent)legacy.push([key,saved]);
 }
 if(!flyout.childElementCount){
   const empty=document.createElement('p');
   empty.textContent=recent?'No recently opened projects':'No manually saved projects';
   flyout.append(empty);
 }
 if(legacy.length){
   const review=document.createElement('details'),summary=document.createElement('summary');
   summary.textContent='Review older projects ('+legacy.length+')';
   review.append(summary);
   const explanation=document.createElement('p');
   explanation.textContent='Older versions used the same storage format for automatic and manual saves. Open and save any project you want to keep before clearing these copies.';
   review.append(explanation);
   const clear=document.createElement('button');
   clear.type='button';clear.textContent='Clear older projects';
   review.append(clear);
   clear.onclick=()=>{
     if(!confirm('Delete all older project copies from this browser? This includes manual saves made by older versions.'))return;
     try{
       for(const [key] of legacy){
         const saved=readSavedProject(key);
         if(saved&&saved.saveMode!=='manual')deleteSavedProject(key);
       }
       pruneRecentProjects();
       openMenuPanel('Saved projects');
     }catch{
       pruneRecentProjects();
       openMenuPanel('Saved projects');
       notice('Could not clear all older projects');
     }
   };
   for(const [key,saved] of legacy)renderProject(review,key,saved);
   flyout.append(review);
 }
}
function openMenuPanel(name){
 if(flyoutActions.has(name)){
   closePanels();
   showCommandPanel(name,lastMenuTrigger||overflowTrigger);
   return;
 }
 flyout.replaceChildren();
 flyout.dataset.name=name;
 if(name==='Saved projects'||name==='Recent projects'){
   renderSavedProjects(name==='Recent projects');
 }else if(name==='Export formats'){
   const formats=menus.File.find(entry=>Array.isArray(entry)&&entry[0]==='Export as');
   renderMenu(flyout,formats.slice(1),'Export as / ');
 }
 const anchor=document.getElementById('menus').firstElementChild.getBoundingClientRect();
 popover(flyout,anchor.left,anchor.bottom+5);
}
function panelButton(label,onClick){
 const control=document.createElement('button');
 control.type='button';control.textContent=label;control.onclick=onClick;
 flyout.append(control);
 return control;
}
function refreshBrowserWorkspaceStatus(){
 if(flyout.hidden||flyout.dataset.name!=='Account')return;
 const status=flyout.querySelector('[data-workspace-account-status]');
 if(status)status.textContent=translateMenu(workspaceDirty?'You have unsaved changes.':
   projectKey?'This project is saved in this browser.':'No saved project is open.');
}
function openBrowserWorkspace(){
 if(workspaceBridge()){workspaceBridge().openAccount();return;}
 flyout.replaceChildren();flyout.dataset.name='Account';
 const heading=document.createElement('strong'),status=document.createElement('p');
 heading.textContent=translateMenu('Browser workspace');
 status.setAttribute('role','status');
 status.dataset.workspaceAccountStatus='';
 const scope=document.createElement('p');scope.textContent=translateMenu('Projects stay in this browser.');
 flyout.append(heading,scope,status);
 const online=document.createElement('section');
 flyout.append(online);
 void mountOnlineAccount(online,translateMenu,()=>{
   if(online.isConnected&&!flyout.hidden&&popoverOrigins.has(flyout))positionPopover(flyout);
 },()=>refreshStudioAccess?.());
 const open=panelButton(translateMenu('Open saved project'),()=>openMenuPanel('Saved projects'));
 const save=panelButton(translateMenu('Save current project'),()=>workspaceBridge()?namedProjectSave():store());
 save.disabled=!workspaceActive;
 const download=panelButton(translateMenu('Download project backup'),exportProject);
 download.disabled=!workspaceActive;
 panelButton(translateMenu('Manual saving'),openAutosave);
 const launcher=studio.querySelector('.account [data-action="Account"]');
 const anchor=(launcher.getClientRects().length?launcher:$('menus').firstElementChild).getBoundingClientRect();
 popover(flyout,anchor.left,anchor.bottom+5);
 refreshBrowserWorkspaceStatus();
 open.focus();
}
function renderGridSettings(){
 const heading=document.createElement('strong');heading.textContent='Engineering grid';flyout.append(heading);
 const visibility=[];
 for(const [key,text] of [['grid','Show grid'],['minorGrid','Show minor grid dots']]){
   const label=document.createElement('label'),input=document.createElement('input');
   input.type='checkbox';input.checked=doc.format?.[key]!==false;
   input.onchange=()=>{
     setDiagramFormat(key,input.checked);
     visibility[1].disabled=!visibility[0].checked;
   };
   label.append(input,' '+text);flyout.append(label);visibility.push(input);
 }
 visibility[1].disabled=!visibility[0].checked;
 const label=document.createElement('label'),color=document.createElement('input');
 color.type='color';color.value=colorValue(doc.format?.gridColor,'#49718b');
 color.onchange=()=>setDiagramFormat('gridColor',color.value);
 label.append('Grid color ',color);flyout.append(label);
 const reset=document.createElement('button');reset.type='button';reset.textContent='Reset grid color';
 reset.onclick=()=>{
   if(Object.hasOwn(doc.format??{},'gridColor')){
     edit(()=>{doc.format={...doc.format};delete doc.format.gridColor});
   }
   color.value='#49718b';
 };
 const note=document.createElement('p');note.textContent='Snap spacing is 20 px. Minor dots mark 10 px.';
 flyout.append(reset,note);
}
function renderEditorSettings(){
 const heading=document.createElement('strong');heading.textContent='Editor settings';flyout.append(heading);
 const appearanceControl=geometryOption(flyout,'Color mode',[['Dark','Dark'],['Light','Light'],['Automatic','Automatic']],studioAppearance);
 appearanceControl.onchange=()=>appearance(appearanceControl.value);
 const themeControl=geometryOption(flyout,'Interface style',[['Classic','classic'],['Simple','simple'],['Minimal','minimal'],['Sketch','sketch']],studio.dataset.studioTheme??'classic');
 themeControl.onchange=()=>setStudioTheme(themeControl.value);
 const languageField=geometryOption(flyout,'Menu language',Object.entries(studioLanguages).map(([code,text])=>[text,code]),language);
 languageField.onchange=()=>setStudioLanguage(languageField.value);
 for(const [label,action] of [['Grid settings','Grid settings'],['Autosave','Autosave'],['Page Setup','Page Setup...'],
   ['Fit to Screen','Fit'],['Reset zoom to 100%','100%']]){
   const control=button(flyout,label,action);
   control.title=label;control.setAttribute('aria-label',label);
 }
}
function openSimulationResults(){
 openMenuPanel('Live readings');
 const status=document.createElement('p'),start=document.createElement('button'),reset=document.createElement('button'),list=document.createElement('div');
 status.setAttribute('role','status');
 start.type='button';start.onclick=()=>actions.Run();
 reset.type='button';reset.textContent='Reset readings';reset.onclick=()=>actions.Reset();
 flyout.append(start,reset,status,list);
 const buttons=new Map();
 refreshSimulationPanel=()=>{
   if(flyout.hidden||!list.isConnected){refreshSimulationPanel=undefined;return}
   const partsById=new Map(doc.parts.map(part=>[part.id,part]));
   const readings=new Map();
   if(run){
     for(const result of dcResults){
       const value=labeledSimulationReading(result);
       if(!value)continue;
       const part=partsById.get(result.id)??doc.parts.find(item=>item.designator===result.designator);
       const key=part?.id??result.id??result.designator;
       const name=part?.designator||(result.branch&&result.designator?.endsWith(' '+result.branch)
         ?result.designator.slice(0,-result.branch.length-1):result.designator)||part?.type;
       if(!readings.has(key))readings.set(key,{name,part,values:[]});
       const values=readings.get(key).values;
       if(!values.includes(value))values.push(value);
     }
   }
   const nextStatus=simulationFailure||(run?`${readings.size} ${readings.size===1?'component':'components'} reporting`:'Start simulation to see readings.');
   if(status.textContent!==nextStatus)status.textContent=nextStatus;
   start.textContent=run?'Stop simulation':'Run simulation';
   for(const [key,item] of buttons)if(!readings.has(key)){item.remove();buttons.delete(key)}
   for(const [key,{name,part,values}] of readings){
     let item=buttons.get(key);
     if(!item){
       item=document.createElement(part?'button':'p');item.style.whiteSpace='normal';
       if(part)item.onclick=()=>{closePanels();selectOnly([part])};
       buttons.set(key,item);list.append(item);
     }
     const text=name+' · '+values.join(' · ');
     if(item.textContent!==text)item.textContent=text;
   }
 };
 refreshSimulationPanel();start.focus();
}
function labeledSimulationReading(result){
 const value=simulationReading(result);
 return value&&result.branch?result.branch+': '+value:value;
}
function openReactiveTransient(includeInductors=false){
 openMenuPanel(includeInductors?'RLC Transient Analysis':'RC Transient Analysis');
 const form=document.createElement('form'),duration=document.createElement('input'),label=document.createElement('label');
 duration.type='number';duration.step='any';duration.min='0';duration.required=true;duration.value=includeInductors?'0.01':'1';
 label.append('Duration (seconds) ',duration);
 const startLabel=document.createElement('label'),steady=document.createElement('input');
 steady.type='checkbox';startLabel.append(steady,' Start at DC steady state');
 const run=document.createElement('button');run.type='submit';run.textContent='Calculate transient';
 const component=document.createElement('select');component.setAttribute('aria-label',includeInductors?'Component':'Capacitor');component.hidden=true;
 const samples=document.createElement('div'),status=document.createElement('p');status.setAttribute('role','status');
 const sourceStep=document.createElement('details'),summary=document.createElement('summary');
 summary.textContent='DC source step';sourceStep.append(summary);
 const source=document.createElement('select'),sourceLabel=document.createElement('label');
 source.setAttribute('aria-label','DC source');
 source.add(new Option('No source step',''));
 try{
   for(const part of linkedSimulationCircuit(pages,page).parts.filter(isDcSource))source.add(new Option(part.designator,part.id));
 }catch(error){status.textContent=error.message}
 sourceLabel.append('DC source ',source);sourceStep.append(sourceLabel);
 const [stepTime,stepVoltage]=['Step time (seconds)','Voltage after step (V)'].map(caption=>{
   const label=document.createElement('label'),input=document.createElement('input');
   input.type='number';input.step='any';input.value='0';input.disabled=true;input.required=true;
   label.append(caption+' ',input);sourceStep.append(label);
   return input;
 });
 stepTime.min='0';
 source.onchange=()=>{stepTime.disabled=stepVoltage.disabled=!source.value};
 let traces=[];
 const format=value=>Number(value.toPrecision(5));
 const render=()=>{
   samples.replaceChildren();
   const trace=traces[Number(component.value)];
   if(!trace)return;
   if(trace.modelNote){
     const note=document.createElement('p');
     note.textContent=trace.modelNote;samples.append(note);
   }
   if(trace.peakMagnitude){
     const peak=document.createElement('p');
     const {time,voltage}=trace.peakMagnitude;
     peak.textContent='Largest voltage magnitude: '+format(voltage)+' V at '+format(time)+' s';
     samples.append(peak);
   }
   if(trace.minimumVoltage!==undefined){
     const minimum=document.createElement('p');
     const low=trace.belowMinimumAt;
     minimum.textContent=low===undefined?'Stayed at or above '+format(trace.minimumVoltage)+' V':
       'Below '+format(trace.minimumVoltage)+' V at '+format(low)+' s';
     samples.append(minimum);
   }
   const table=document.createElement('table');
   const header=table.insertRow();
   for(const heading of ['Time (s)',trace.quantity==='currentA'?'Current (A)':'Voltage (V)']){
     const column=document.createElement('th');column.scope='col';column.textContent=heading;header.append(column);
   }
   for(const sample of trace.samples){
     const row=table.insertRow();row.insertCell().textContent=format(sample.time);row.insertCell().textContent=format(sample[trace.quantity]);
   }
   samples.append(table);
 };
 component.onchange=render;
 form.onsubmit=event=>{
   event.preventDefault();
   traces=[];component.hidden=true;samples.replaceChildren();
   try{
     const solve=includeInductors?solveRlcTransient:solveRcTransient;
     const step=source.value?{id:source.value,time:stepTime.valueAsNumber,voltage:stepVoltage.valueAsNumber}:undefined;
     traces=solve(linkedSimulationCircuit(pages,page),duration.valueAsNumber,step,steady.checked);
     component.replaceChildren(...traces.map(({designator},index)=>new Option(designator,index)));
     component.hidden=false;
     status.textContent='Transient calculated.';
     render();
   }catch(error){status.textContent=error.message}
 };
 form.append(label);
 if(includeInductors)form.append(startLabel);
 form.append(sourceStep,run);flyout.append(form,status,component,samples);duration.focus();
}
function openAcSweep(){
 openMenuPanel('AC Frequency Sweep Results');
 const form=document.createElement('form'),status=document.createElement('p'),readings=document.createElement('div');
 status.setAttribute('role','status');
 const [start,stop,count]=[['Start frequency (Hz)',1],['Stop frequency (Hz)',10000],['Samples',25]].map(([caption,initial])=>{
   const label=document.createElement('label'),input=document.createElement('input');
   input.type='number';input.step='any';input.value=String(initial);input.required=true;
   label.append(caption+' ',input);form.append(label);
   return input;
 });
 count.min='2';count.max='100';count.step='1';
 const source=document.createElement('select'),sourceLabel=document.createElement('label');
 source.setAttribute('aria-label','Reference AC source');
 let circuit;
 try{
   circuit=linkedSimulationCircuit(pages,page);
   source.replaceChildren(...circuit.parts.filter(part=>sourceParts[part.type]?.modelId==='simulator-linear-ac-source')
     .map(part=>new Option(part.designator,part.id)));
 }catch(error){status.textContent=error.message}
 sourceLabel.append('Reference AC source ',source);form.append(sourceLabel);
 const calculate=document.createElement('button');calculate.type='submit';calculate.textContent='Calculate sweep';
 calculate.disabled=!source.options.length;
 if(calculate.disabled&&!status.textContent)status.textContent='Place an AC source to run a sweep.';
 const component=document.createElement('select');component.setAttribute('aria-label','Sweep component');component.hidden=true;
 let traces=[];
 const format=value=>value===-Infinity?'−∞':Number.isFinite(value)?Number(value.toPrecision(5)):'—';
 const render=()=>{
   readings.replaceChildren();
   const trace=traces[Number(component.value)];
   if(!trace)return;
   const table=document.createElement('table'),header=table.insertRow();
   const current=trace.measurement==='current';
   for(const name of current?['Hz','A AC','Phase (°)']:['Hz','V AC','Phase (°)','Gain (dB)']){
     const column=document.createElement('th');column.scope='col';column.textContent=name;header.append(column);
   }
   for(const sample of trace.samples){
     const row=table.insertRow();
     for(const key of current?['frequency','currentA','phase']:['frequency','voltage','phase','gainDb'])row.insertCell().textContent=format(sample[key]);
   }
   readings.append(table);
 };
 component.onchange=render;
 form.onsubmit=event=>{
   event.preventDefault();
   traces=[];component.hidden=true;readings.replaceChildren();
   try{
     traces=solveAcSweep(circuit,{start:start.valueAsNumber,stop:stop.valueAsNumber,count:count.valueAsNumber,referenceId:source.value});
     component.replaceChildren(...traces.map(({designator},index)=>new Option(designator,index)));
     const selected=traces.findIndex(trace=>selection.has(trace.id));
     if(selected>=0)component.selectedIndex=selected;
     component.hidden=false;status.textContent='Sweep calculated relative to '+source.selectedOptions[0].text+'.';
     render();
   }catch(error){status.textContent=error.message}
 };
 form.append(calculate);flyout.append(form,status,component,readings);start.focus();
}
function offerMissingLinkTarget(entry,link){
 const targets=[];
 for(const [index,sheet] of pages.entries()){
   if(index===link.endpoints[0].index)continue;
   const byId=new Map(sheet.wires.map(wire=>[wire.id,wire]));
   for(const net of collectWiringNets(sheet,{nets,sourceParts})){
     const references=[...new Set(net.terminals.map(terminal=>terminal.designator))].join(', ');
     for(const id of net.wireIds){
       const wire=byId.get(id);
       for(const side of ['a','b']){
         const {x,y,part,j}=wire[side];
         if(part||j||wire.continuations?.some(item=>item.side===side))continue;
         targets.push({index,wire,side,caption:`${sheetName(sheet,index)} · ${net.name} · ${references} · (${x}, ${y})`});
       }
     }
   }
 }
 if(!targets.length)return;
 const choice=geometryOption(entry,'Destination wire end',targets.map(({caption},index)=>[caption,index]),'');
 const connect=document.createElement('button');
 connect.type='button';connect.textContent='Connect to selected end';connect.disabled=true;
 connect.setAttribute('aria-label','Connect '+link.name+' to selected end');
 choice.onchange=()=>{connect.disabled=choice.selectedIndex<0};
 connect.onclick=()=>{
   const target=targets[choice.selectedIndex];
   if(!target||!pages[target.index]?.wires.includes(target.wire))return;
   const {index,wire,side}=target;
   if(page!==index)setPage(index,false);
   edit(()=>{(wire.continuations??=[]).push({id:link.id,name:link.name,side,direction:side==='a'?'left':'right'})});
   selectOnly([wire]);
   openCrossSheetConnections();
 };
 entry.append(connect);
}
function openCrossSheetConnections(){
 openMenuPanel('Off-page wiring');
 const links=collectCrossSheetLinks(pages,{nets,sourceParts});
 const status=document.createElement('p');status.setAttribute('role','status');
 status.textContent=links.length?`${links.length} cross-sheet ${links.length===1?'connection':'connections'}`:'No cross-sheet connections in this project.';
 flyout.append(status);
 for(const link of links){
   const entry=document.createElement('details'),heading=document.createElement('summary');
   heading.textContent=link.name;entry.append(heading);flyout.append(entry);
   if(new Set(link.endpoints.map(end=>end.index)).size<2){
     const warning=document.createElement('p'),remove=document.createElement('button');
     warning.textContent='Other sheet endpoint is missing.';
     remove.type='button';remove.textContent='Remove missing link';
     remove.setAttribute('aria-label','Remove missing link '+link.name);
     remove.onclick=()=>{
       const sheet=link.endpoints[0].index;
       if(page!==sheet)setPage(sheet,false);
       edit(()=>{
         for(const wire of doc.wires){
           if(!wire.continuations?.some(item=>item.id===link.id))continue;
           wire.continuations=wire.continuations.filter(item=>item.id!==link.id);
           if(!wire.continuations.length)delete wire.continuations;
         }
       });
       openCrossSheetConnections();
     };
     entry.open=true;entry.append(warning,remove);
     offerMissingLinkTarget(entry,link);
   }
   for(const end of link.endpoints){
     const locate=document.createElement('button');locate.type='button';
     const refs=[...new Set(end.net.terminals.map(terminal=>terminal.designator))];
     locate.textContent=end.sheet+' · '+end.net.name+(refs.length?' · '+refs.join(', '):'');
     locate.style.whiteSpace='normal';
     locate.onclick=()=>{
       closePanels();
       if(page!==end.index)setPage(end.index,false);
       const ids=new Set(end.net.wireIds);
       const active=doc.wires.find(wire=>wire.id===end.wireId);
       if(active){
         const {x,y}=endpoint(doc,active[end.side]);
         const frame=drawingViewport();
         view.x=frame.x-x*view.k;view.y=frame.y-y*view.k;
       }
       selectOnly(doc.wires.filter(wire=>ids.has(wire.id)));
     };
     entry.append(locate);
   }
 }
}
function openWiringReference(){
 openMenuPanel('Electrical nets');
 const entries=collectWiringNets(doc,{nets,sourceParts}),summary=document.createElement('p'),download=document.createElement('button');
 summary.setAttribute('role','status');
 summary.textContent=entries.length?`${entries.length} ${entries.length===1?'net':'nets'} on the current sheet`:'No wired electrical terminals on this sheet.';
 download.type='button';download.textContent='Export Netlist JSON';download.disabled=!entries.length;
 download.onclick=()=>{
   const data={format:'adigunmultieditor-netlist',version:1,sheet:doc.name||'Page-'+(page+1),nets:entries};
   downloadBlob(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),'netlist.json');
 };
 flyout.append(summary,download);
 for(const entry of entries){
   const details=document.createElement('details'),heading=document.createElement('summary'),list=document.createElement('ul'),locate=document.createElement('button');
   heading.textContent=entry.name+' · '+[...new Set(entry.terminals.map(terminal=>terminal.designator))].join(', ');
   for(const {designator,label,terminalNumber} of entry.terminals){
     const pinNumber=terminalNumber!==undefined&&String(terminalNumber)!==label?' (pin '+terminalNumber+')':'';
     const item=document.createElement('li');item.textContent=designator+' · '+label+pinNumber;list.append(item);
   }
   for(const {x,y} of entry.looseEnds){
     const item=document.createElement('li');item.textContent=`Loose end at (${x}, ${y})`;list.append(item);
   }
   for(const {wireId,sizeMm2,gaugeAwg,color} of entry.conductors??[]){
     const item=document.createElement('li'),choose=document.createElement('button');
     choose.type='button';
     choose.textContent=['Select conductor',sizeMm2.toPrecision(4)+' mm²',gaugeAwg===undefined?'':gaugeAwg+' AWG',color].filter(Boolean).join(' · ');
     choose.onclick=()=>{closePanels();selectOnly(doc.wires.filter(wire=>wire.id===wireId))};
     item.append(choose);list.append(item);
   }
   const ids=new Set(entry.wireIds);
   locate.type='button';locate.textContent='Select '+entry.name+' wires';
   locate.onclick=()=>{closePanels();selectOnly(doc.wires.filter(wire=>ids.has(wire.id)))};
   details.append(heading,list,locate);flyout.append(details);
 }
}
function openCircuitValidation(){
 openMenuPanel('Schematic validation');
 const findings=validateSchematic(doc,{nets,normalizeCircuit,pinOffsets,sourceParts,isDcSource,isSpsAuxiliaryCoil,resolveBackplaneCpu});
 for(const link of collectCrossSheetLinks(pages,{nets,sourceParts})){
   if(link.endpoints.every(end=>end.index===page))findings.push({severity:'Error',
     message:'Missing matching sheet for connection '+link.name+'.',ids:link.endpoints.map(end=>end.wireId)});
 }
 for(const part of doc.parts){
   if(dcSimulationSupport(part)==='unavailable'){
     findings.push({severity:'Warning',message:part.designator+' has no DC simulation model.',ids:[part.id]});
   }
 }
 const status=document.createElement('p');status.setAttribute('role','status');
 const errors=findings.filter(finding=>finding.severity==='Error').length,warnings=findings.length-errors;
 status.textContent=findings.length?`${errors} ${errors===1?'error':'errors'}, ${warnings} ${warnings===1?'warning':'warnings'}`:
   doc.parts.length||doc.wires.length?'No schematic issues found.':'The current sheet is empty.';
 flyout.append(status);
 for(const {severity,message,ids} of findings){
   const item=document.createElement(ids.length?'button':'p');
   item.textContent=severity+' · '+message;item.style.whiteSpace='normal';
   if(ids.length)item.onclick=()=>{
     closePanels();
     const targets=new Set(ids);
     selectOnly([...doc.parts,...doc.wires].filter(entry=>targets.has(entry.id)));
   };
   flyout.append(item);
 }
}
function openBillOfMaterials(){
 openMenuPanel('Hardware inventory');
 const scope=document.createElement('select'),summary=document.createElement('p'),list=document.createElement('div');
 const download=document.createElement('button');
 scope.setAttribute('aria-label','Inventory scope');
 scope.add(new Option('All sheets','all'));scope.add(new Option('Current sheet','current'));
 summary.setAttribute('role','status');
 download.type='button';download.textContent='Export BOM CSV';
 flyout.append(scope,summary,download,list);
 function render(){
   const sheets=pages.map((sheet,index)=>({sheet,index}));
   const rows=componentInventory(scope.value==='current'?[sheets[page]]:sheets,parts,sourceParts);
   const count=rows.reduce((total,row)=>total+row.references.length,0);
   summary.textContent=count?`${count} ${count===1?'component':'components'} across ${rows.length} ${rows.length===1?'entry':'entries'}`:
     'No hardware components in this scope.';
   download.disabled=!rows.length;
   download.onclick=()=>downloadBlob(new Blob(['\uFEFF',inventoryCsv(rows)],{type:'text/csv;charset=utf-8'}),'bom.csv');
   list.replaceChildren();
   for(const row of rows){
     const details=document.createElement('details'),heading=document.createElement('summary'),label=document.createElement('p');
     heading.textContent=row.references.length+' × '+row.name+(row.value?' · '+row.value:'');
     label.textContent=[row.category,row.manufacturer,row.orderCode].filter(Boolean).join(' · ');
     details.append(heading);
     if(label.textContent)details.append(label);
     const bySheet=Map.groupBy(row.references,ref=>ref.index);
     for(const [index,refs] of bySheet){
       const locate=document.createElement('button');locate.type='button';
       const ids=new Set(refs.map(ref=>ref.id));
       locate.textContent=refs[0].sheet+' · '+refs.map(ref=>ref.designator).join(', ');
       locate.onclick=()=>{
         closePanels();
         if(index!==page)setPage(index,false);
         selectOnly(doc.parts.filter(part=>ids.has(part.id)));
       };
       details.append(locate);
     }
     list.append(details);
   }
 }
 scope.onchange=render;
 render();scope.focus();
}
function openAutosave(){
 openMenuPanel('Manual saving');
 const status=document.createElement('p');
 status.textContent='Projects are saved only with File → Save or Ctrl+S.';
 flyout.append(status);
 panelButton('Open saved projects',()=>openMenuPanel('Saved projects')).focus();
}
function openTags(){
 openMenuPanel('Component tags');
 const form=document.createElement('form'),panel=document.createElement('div'),status=document.createElement('p');
 status.setAttribute('role','status');
 flyout.append(panel,form,status);
 const refresh=()=>{
   const tags=[...new Set(doc.parts.flatMap(componentTags))].sort((a,b)=>a.localeCompare(b));
   panel.replaceChildren();
   const filter=geometryOption(panel,'Filter by tag',[['All components',''],...tags.map(tag=>[tag,tag])],tagFilter);
   const selected=doc.parts.filter(part=>selection.has(part.id));
   const input=document.createElement('input'),label=document.createElement('label'),apply=document.createElement('button');
   label.textContent='Component tags';input.setAttribute('aria-label','Component tags');
   input.placeholder='Tags separated by commas';input.maxLength=2000;
   input.value=selected.length===1?componentTags(selected[0]).join(', '):'';
   input.disabled=apply.disabled=selected.length===0||selected.some(part=>part.locked);
   apply.textContent='Apply Tags';label.append(input);form.replaceChildren(label,apply);
   const prune=()=>{
     const visible=visibleCanvasItems();
     const ids=new Set([...visible.parts,...visible.wires].map(item=>item.id));
     for(const id of selection)if(!ids.has(id))selection.delete(id);
     if(pending&&!ids.has(pending.start.part))pending=null;
     if(hover&&!ids.has(hover.part))hover=null;
   };
   filter.onchange=()=>{
     tagFilter=filter.value;prune();draw();refresh();
     panel.querySelector('select').focus();
   };
   form.onsubmit=event=>{
     event.preventDefault();
     const next=[...new Set(input.value.split(',').map(tag=>tag.trim()).filter(Boolean))];
     if(next.length>30||next.some(tag=>tag.length>60)){
       status.textContent='Use up to 30 tags of up to 60 characters';return;
     }
     if(!selected.length||selected.some(part=>part.locked||!doc.parts.includes(part)))return;
     if(selected.some(part=>JSON.stringify(componentTags(part))!==JSON.stringify(next)))edit(()=>{
       for(const part of selected){
         if(next.length)part.tags=next.slice();
         else delete part.tags;
       }
       if(tagFilter&&!doc.parts.some(part=>componentTags(part).includes(tagFilter)))tagFilter='';
       prune();
     });
     status.textContent='Tags updated';refresh();
   };
 };
 refresh();
}
function readScratchpad(){
 const entries=JSON.parse(projectStorage().getItem(scratchpadStorageKey)??'[]');
 if(!Array.isArray(entries)||entries.length>60)throw Error('Invalid Scratchpad');
 return entries.map(entry=>{
   if(typeof entry?.id!=='string'||typeof entry.name!=='string'||!entry.fragment?.parts?.length)throw Error('Invalid Scratchpad item');
   return {...entry,fragment:normalizeCircuit(entry.fragment)};
 });
}
function openLayers(){
 openMenuPanel('Canvas layers');
 const pageDoc=doc;
 const allItems=()=>[...doc.parts,...doc.wires];
 const update=change=>{
   if(doc!==pageDoc)return;
   edit(()=>{
     change();
     const visible=visibleCanvasItems(),ids=new Set([...visible.parts,...visible.wires].map(item=>item.id));
     selection=new Set([...selection].filter(id=>ids.has(id)));
     if(pending&&!ids.has(pending.start.part))pending=null;
     if(hover&&!ids.has(hover.part))hover=null;
   });
   render();
 };
 const controls=document.createElement('div');
 const name=document.createElement('input');
 name.setAttribute('aria-label','New layer name');name.maxLength=80;
 const add=document.createElement('button');add.textContent='Add layer';
 const rows=document.createElement('div');
 controls.append(name,add);flyout.append(controls,rows);
 add.onclick=()=>{
   const label=name.value.trim();
   if(!label||doc.layers?.length>=60)return;
   update(()=>{(doc.layers??=[]).push({id:id(),name:label,hidden:false})});name.value='';name.focus();
 };
 function render(){
   rows.replaceChildren();
   for(const layer of [{name:'Default'},...(doc.layers??[])]){
     const row=document.createElement('fieldset'),heading=document.createElement('legend');
     heading.textContent=layer.name;row.append(heading);rows.append(row);
     const move=document.createElement('button');move.textContent='Move selection to '+layer.name;
     move.onclick=()=>{
       const selected=allItems().filter(item=>selection.has(item.id));
       if(!selected.length){notice('Select components or wires to move to a layer');return}
       const changed=selected.filter(item=>item.layerId!==layer.id);
       if(!changed.length){notice('Selection is already on '+layer.name);return}
       update(()=>{for(const item of changed){
         if(layer.id)item.layerId=layer.id;
         else delete item.layerId;
       }});
     };
     row.append(move);
     if(!layer.id)continue;
     const toggle=document.createElement('button');toggle.textContent=(layer.hidden?'Show ':'Hide ')+layer.name;
     toggle.onclick=()=>update(()=>{layer.hidden=!layer.hidden});
     const rename=document.createElement('input');rename.value=layer.name;rename.maxLength=80;
     rename.setAttribute('aria-label','Name for '+layer.name);
     const renameButton=document.createElement('button');renameButton.textContent='Rename '+layer.name;
     renameButton.onclick=()=>{
       const value=rename.value.trim();
       if(value&&value!==layer.name)update(()=>{layer.name=value});else rename.value=layer.name;
     };
     const remove=document.createElement('button');remove.textContent='Remove '+layer.name;
     remove.onclick=()=>update(()=>{
       for(const item of allItems())if(item.layerId===layer.id)delete item.layerId;
       doc.layers=doc.layers.filter(candidate=>candidate!==layer);
     });
     row.append(toggle,rename,renameButton,remove);
   }
 }
 render();name.focus();
}
function loadComponentLibrary(value){
 if(value?.format!=='adigunmultieditor-library'||value.version!==1||!Array.isArray(value.items)||!value.items.length||value.items.length>60)
   throw Error('Choose a MultiEditor library containing 1 to 60 items');
 const items=value.items.map(({name,fragment}={})=>{
   if(typeof name!=='string'||!name.trim()||name.length>200||!fragment?.parts?.length)throw Error('Invalid library item');
   return {id:id(),name:name.trim(),fragment:normalizeCircuit(fragment)};
 });
 const saved=readScratchpad();
 if(saved.length+items.length>60)throw Error('Remove saved items to make room in the Scratchpad before importing');
 projectStorage().setItem(scratchpadStorageKey,JSON.stringify([...saved,...items]));
 openScratchpad();
 notice('Library opened in Scratchpad');
}
function openLibraryFromDevice(){
 const input=document.createElement('input');input.type='file';input.accept='.json,application/json';
 input.onchange=async()=>{
   const file=input.files[0];
   if(!file)return;
   try{loadComponentLibrary(JSON.parse(await file.text()))}
   catch(error){notice(error.message||'Could not open the library')}
 };
 input.click();
}
const pluginStorageKey='adigunmultieditor:plugins';
function readPlugins(){
 const plugins=JSON.parse(projectStorage().getItem(pluginStorageKey)??'[]');
 if(!Array.isArray(plugins))throw Error('Saved plugins could not be read.');
 return plugins;
}
function pluginName(value){
 if(typeof value!=='string'||!value.trim()||value.trim().length>80)throw Error('Use a name of 1–80 characters.');
 return value.trim();
}
function validatePlugin(value){
 if(value?.format!=='adigunmultieditor-plugin'||value.version!==1||
   !Array.isArray(value.commands)||!value.commands.length||value.commands.length>20)
   throw Error('Choose a MultiEditor plugin with 1–20 circuit commands.');
 const name=pluginName(value.name),names=new Set();
 const commands=value.commands.map(command=>{
   const label=pluginName(command?.label),key=label.toLowerCase(),fragment=command.fragment;
   if(names.has(key)||!Array.isArray(fragment?.parts)||!fragment.parts.length||fragment.parts.length>200||
     !Array.isArray(fragment.wires)||fragment.wires.length>300)
     throw Error('Each command needs a unique label and a circuit with up to 200 components and 300 wires.');
   names.add(key);
   const circuit=normalizeCircuit(fragment);
   return {label,fragment:{parts:circuit.parts,wires:circuit.wires}};
 });
 const plugin={format:value.format,version:value.version,name,commands};
 if(new Blob([JSON.stringify(plugin)]).size>500_000)throw Error('The plugin exceeds 500 KB.');
 return plugin;
}
function placePluginCommand(command){
 closePanels();choose(null);placementFragment=command.fragment;draw();
 notice('Click the canvas to place '+command.label);
}
function openPlugins(){
 openMenuPanel('Manage plugins');
 const selected=captureSelection();
 const instructions=document.createElement('p'),list=document.createElement('div'),status=document.createElement('p');
 instructions.textContent='Install a MultiEditor plugin file to add reusable circuit commands to this browser.';
 status.setAttribute('role','status');
 const install=document.createElement('button');install.type='button';install.textContent='Install plugin file';
 flyout.append(instructions,install,list,status);
 const update=change=>{
   try{
     const plugins=change(readPlugins());
     projectStorage().setItem(pluginStorageKey,JSON.stringify(plugins));
     render();
     status.textContent='';
     return true;
   }catch(error){status.textContent=error.message||'Could not update plugins';return false}
 };
 const save=manifest=>{
   const plugin=validatePlugin(manifest);
   return update(plugins=>{
     if(plugins.length>=20)throw Error('Remove a plugin to make room for a new one.');
     if(plugins.some(entry=>entry.name.toLowerCase()===plugin.name.toLowerCase()))
       throw Error('A plugin with this name is already installed.');
     return [...plugins,plugin];
   });
 };
 function render(){
   list.replaceChildren();
   const plugins=readPlugins();
   if(!plugins.length)list.textContent='No plugins installed.';
   for(const plugin of plugins){
     const group=document.createElement('details'),summary=document.createElement('summary');
     summary.textContent=plugin.name;group.append(summary);list.append(group);
     for(const command of plugin.commands){
       const insert=document.createElement('button');insert.textContent='Insert '+command.label;
       insert.onclick=()=>placePluginCommand(command);group.append(insert);
     }
     const download=document.createElement('button'),remove=document.createElement('button');
     download.textContent='Download '+plugin.name;
     download.onclick=()=>downloadBlob(new Blob([JSON.stringify(plugin)],{type:'application/json'}),'adigun-plugin.json',plugin.name);
     remove.textContent='Uninstall '+plugin.name;
     remove.onclick=()=>{if(update(plugins=>plugins.filter(entry=>entry.name!==plugin.name)))install.focus()};
     group.append(download,remove);
   }
 }
 install.onclick=()=>{
   const input=document.createElement('input');input.type='file';input.accept='.json,application/json';
   input.onchange=async()=>{
     const file=input.files[0];
     if(!file)return;
     try{
       if(file.size>500_000)throw Error('Choose a plugin file up to 500 KB.');
       const manifest=JSON.parse(await file.text());
       if(status.isConnected&&save(manifest))status.textContent='Plugin installed.';
     }catch(error){if(status.isConnected)status.textContent=error.message||'Could not read the plugin'}
   };
   input.click();
 };
 if(selected.parts.length){
   const form=document.createElement('form'),name=document.createElement('input'),create=document.createElement('button');
   name.required=true;name.maxLength=80;name.setAttribute('aria-label','Plugin name');
   create.type='submit';create.textContent='Create from selection';
   form.append(name,create);flyout.insertBefore(form,list);
   form.onsubmit=event=>{
     event.preventDefault();
     try{
       if(save({format:'adigunmultieditor-plugin',version:1,name:name.value,commands:[{label:name.value,fragment:selected}]})){
         name.value='';status.textContent='Plugin created.';
       }
     }catch(error){status.textContent=error.message}
   };
 }
 try{render()}catch(error){status.textContent=error.message}
}
function newComponentLibrary(){
 openMenuPanel('Create component library');
 const selected=captureSelection();
 const download=document.createElement('button'),saved=document.createElement('button');
 const write=items=>downloadBlob(new Blob([JSON.stringify({format:'adigunmultieditor-library',version:1,items},null,2)],{type:'application/json'}),'library.json');
 download.textContent='Download selected components';download.disabled=!selected.parts.length;
 download.onclick=()=>write([{name:selected.parts[0].designator||'Selection',fragment:selected}]);
 saved.textContent='Download Scratchpad library';
 try{
   const entries=readScratchpad();
   saved.disabled=!entries.length;
   saved.onclick=()=>write(entries.map(({name,fragment})=>({name,fragment})));
 }catch(error){saved.disabled=true;notice(error.message)}
 flyout.append(download,saved);
}
function openScratchpad(){
 openMenuPanel('Saved scratchpad');
 const fragment=captureSelection(),eligible=fragment.parts.length>0;
 const name=document.createElement('input'),add=document.createElement('button'),list=document.createElement('div'),status=document.createElement('p');
 name.setAttribute('aria-label','Scratchpad item name');name.maxLength=200;
 name.value=eligible?fragment.parts[0].designator??'Selection':'';
 name.disabled=!eligible;add.textContent='Add selected components';status.setAttribute('role','status');
 flyout.append(name,add,list,status);
 const update=change=>{
   try{
     const entries=change(readScratchpad());
     projectStorage().setItem(scratchpadStorageKey,JSON.stringify(entries));
     status.textContent='';
     render();
   }catch(error){status.textContent=error.message||'Could not save the Scratchpad'}
 };
 const render=()=>{
   let entries;
   try{entries=readScratchpad()}catch{
     add.disabled=true;status.textContent='Saved Scratchpad entries could not be read';return;
   }
   add.disabled=!eligible||entries.length>=60;
   list.replaceChildren();
   if(!entries.length)list.textContent='The Scratchpad is empty.';
   for(const entry of entries){
     const row=document.createElement('div'),insert=document.createElement('button');
     const rename=document.createElement('input'),remove=document.createElement('button');
     insert.textContent='Insert '+entry.name;remove.textContent='Remove '+entry.name;
     rename.value=entry.name;rename.maxLength=200;rename.setAttribute('aria-label','Rename '+entry.name);
     insert.onclick=()=>{
       choose(null);placementFragment=entry.fragment;flyout.hidden=true;draw();
       notice('Click the canvas to place the Scratchpad item');
     };
     rename.onchange=()=>{
       const value=rename.value.trim();
       if(!value){rename.value=entry.name;return}
       update(entries=>entries.map(item=>item.id===entry.id?{...item,name:value}:item));
     };
     remove.onclick=()=>update(entries=>entries.filter(item=>item.id!==entry.id));
     row.append(insert,rename,remove);list.append(row);
   }
 };
 add.onclick=()=>update(entries=>{
   if(!eligible||entries.length>=60)throw Error('The Scratchpad holds up to 60 items');
   const title=name.value.trim();
   if(!title)throw Error('Enter a Scratchpad item name');
   return [...entries,{id:id(),name:title,fragment}];
 });
 render();
}
function openInsertForm(name,label,configure,submit,{preserveWhitespace=false,buttonLabel='Insert'}={}){
 openMenuPanel(name);
 const form=document.createElement('form'),caption=document.createElement('textarea');
 caption.setAttribute('aria-label',label);caption.rows=4;caption.required=true;caption.maxLength=2000;
 form.append(caption);
 const read=configure?.(form);
 const button=document.createElement('button'),status=document.createElement('p');
 button.textContent=buttonLabel;status.setAttribute('role','status');
 form.append(button,status);flyout.append(form);caption.focus();
 form.onsubmit=event=>{
   event.preventDefault();
   try{
     const value=caption.value.trim();
     if(!value)throw Error('Enter '+label.toLowerCase());
     submit(preserveWhitespace?caption.value:value,read?.());flyout.hidden=true;
   }catch(error){status.textContent=error.message}
 };
}
function editDiagramSource(){
 const original=doc;
 const snapshot=JSON.stringify(original);
 openInsertForm('Diagram source','Current page JSON',form=>{
   const input=form.querySelector('textarea');
   input.removeAttribute('maxlength');
   input.rows=14;
   input.value=JSON.stringify(original,null,2);
   input.spellcheck=false;
 },source=>{
   if(doc!==original)throw Error('The active page changed. Reopen Edit Diagram.');
   if(JSON.stringify(doc)!==snapshot)throw Error('The diagram changed. Reopen Edit Diagram.');
   const data=JSON.parse(source);
   if(!Array.isArray(data?.parts)||!Array.isArray(data.wires))throw Error('The current page requires parts and wires arrays.');
   if(JSON.stringify(data)!==snapshot)replaceCircuitPage(data);
 },{buttonLabel:'Apply'});
}
function freehandOptions(){
 openMenuPanel('Freehand');
 const form=document.createElement('form');
 const input=(caption,type,value)=>{
   const label=document.createElement('label'),field=document.createElement('input');
   label.textContent=caption;field.type=type;
   if(type==='checkbox')field.checked=value;
   else{field.value=value;field.required=true}
   label.append(field);form.append(label);
   return field;
 };
 const color=input('Brush color','color',freehandBrush.color);
 const width=input('Brush width','number',freehandBrush.width);
 const opacity=input('Brush opacity (%)','number',freehandBrush.opacity);
 Object.assign(width,{min:1,max:50,step:'any'});Object.assign(opacity,{min:1,max:100,step:'any'});
 const erase=input('Erase strokes','checkbox',freehandBrush.erase);
 const apply=document.createElement('button'),stop=document.createElement('button');
 apply.textContent='Apply';stop.type='button';stop.textContent='Stop Drawing';stop.disabled=mode!=='Freehand';
 form.append(apply,stop);flyout.append(form);
 form.onsubmit=event=>{
   event.preventDefault();
   freehandBrush={color:color.value,width:width.valueAsNumber,opacity:opacity.valueAsNumber,erase:erase.checked};
   choose(null);selectMode('Freehand');selection.clear();flyout.hidden=true;draw();
   notice(freehandBrush.erase?'Drag across a stroke to erase it · Esc to finish':'Drag on the canvas to draw · Esc to finish');
 };
 stop.onclick=()=>{choose(null);flyout.hidden=true};
}
function insertAnnotation(link=false){
 openInsertForm(link?'Link':'Text',link?'Link caption':'Text',link?form=>{
   const url=document.createElement('input');
   url.type='url';url.required=true;url.maxLength=2048;url.setAttribute('aria-label','Link destination');
   form.append(url);
   return ()=>{
     const destination=linkAnnotationUrl(url.value.trim());
     if(!destination)throw Error('Enter an HTTP or HTTPS destination');
     return destination;
   };
 }:null,(caption,destination)=>{
   choose(link?linkAnnotationType:autosizeTextType,{Caption:caption,...(link?{Destination:destination}:{})});
   notice('Click the canvas to place the '+(link?'link':'text'));
 });
}
function insertDiagramText(text){
 const lines=text.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
 const explicit=lines.some(line=>line.includes('->')),nodes=[],links=new Map(),indexByLabel=new Map();
 for(const [index,line] of lines.entries()){
   const labels=explicit?line.split('->').map(label=>label.trim()):[line];
   if(labels.some(label=>!label||label.length>120))throw Error('Check the labels on line '+(index+1));
   const chain=labels.map(label=>{
     if(explicit&&indexByLabel.has(label))return indexByLabel.get(label);
     const node=nodes.push(label)-1;
     indexByLabel.set(label,node);
     return node;
   });
   if(!explicit&&index>0)chain.unshift(index-1);
   for(let i=1;i<chain.length;i++){
     const a=chain[i-1],b=chain[i];
     if(a!==b)links.set(a+':'+b,[a,b]);
   }
   if(nodes.length>100||links.size>300)throw Error('Use up to 100 shapes and 300 connections');
 }
 const start=snapped({x:(innerWidth*.26-view.x)/view.k,y:(innerHeight*.44-view.y)/view.k});
 const right=doc.parts.length?Math.max(...doc.parts.map(part=>part.x+Math.max(120,...pinOffsets(part).map(([x,y])=>Math.max(Math.abs(x),Math.abs(y)))))):start.x;
 let left=Math.max(start.x,Math.ceil(right/20)*20+(doc.parts.length?80:0));
 const names=new Set(doc.parts.map(part=>part.designator));
 let next=1;
 const annotations=nodes.map(Caption=>{
   while(names.has('SH'+next))next++;
   const {width}=autosizeTextLayout({Caption});
   const part={id:id(),type:autosizeTextType,x:left+width/2,y:start.y,designator:'SH'+next++,value:'',properties:{Caption}};
   left+=width+80;
   return part;
 });
 const wires=[...links.values()].map(([a,b],index)=>{
   const forwards=a<b;
   const wire={id:id(),a:{part:annotations[a].id,pin:forwards?1:0},b:{part:annotations[b].id,pin:forwards?0:1},
     style:{relationship:'uml25-object-flow'}};
   if(b!==a+1){
     const start=pin(annotations[a],wire.a.pin),end=pin(annotations[b],wire.b.pin),direction=forwards?1:-1;
     const lane=start.y+(forwards?-1:1)*(60+20*(index%5));
     wire.via=[{x:start.x+20*direction,y:start.y},{x:start.x+20*direction,y:lane},
       {x:end.x-20*direction,y:lane},{x:end.x-20*direction,y:end.y}];
   }
   return wire;
 });
 edit(()=>{
   doc.parts.push(...annotations);doc.wires.push(...wires);
   selection=new Set(annotations.map(part=>part.id));
 });
}
function parseMermaidFlowchart(text){
 const nodes=new Map(),edges=[];
 let direction;
 for(const [index,raw] of text.split(/\r?\n/).entries()){
   let line=raw.trim().replace(/;$/,'').trimEnd();
   if(!line||line.startsWith('%%'))continue;
   const fail=message=>{throw Error('Line '+(index+1)+': '+message)};
   if(!direction){
     const header=line.match(/^(?:flowchart|graph)\s+(TD|TB|BT|LR|RL)$/);
     if(!header)fail('Start with flowchart TD, TB, BT, LR or RL');
     direction=header[1];
     continue;
   }
   let from,caption;
   while(line){
     const node=line.match(/^([A-Za-z_][\w-]*?)(?=\s|\[|\(|\{|-->|$)(?:\[([^\[\]]*)\]|\(([^()]*)\)|\{([^{}]*)\})?/);
     if(!node)fail('Expected a node ID or a bracketed label');
     const [token,key,rectangle,rounded,diamond]=node;
     const label=(rectangle??rounded??diamond)?.trim().replace(/^"(.*)"$/,'$1').trim();
     if(label!==undefined&&(!label||label.length>200))fail('Use labels with 1 to 200 characters');
     if(label!==undefined||!nodes.has(key))nodes.set(key,{label:label??key,
       shape:rectangle!==undefined?'rectangle':diamond!==undefined?'diamond':'rounded-rectangle'});
     if(from===key)fail('Connect different nodes');
     if(from)edges.push({from,to:key,caption});
     if(nodes.size>100||edges.length>300)fail('Use up to 100 nodes and 300 connections');
     line=line.slice(token.length).trimStart();
     if(!line)break;
     const arrow=line.match(/^-->\s*(?:\|([^|]{1,160})\|\s*)?/);
     if(!arrow)fail('Expected --> between nodes');
     caption=arrow[1]?.trim();
     from=key;line=line.slice(arrow[0].length).trimStart();
     if(!line)fail('Expected a node after -->');
   }
 }
 if(!nodes.size)throw Error('Enter a flowchart with at least one node');
 return {nodes,edges,direction};
}
function insertConnectedDiagram({nodes,edges,direction,gapX=200,gapY=140}){
 const ranks=graphRanks([...nodes.keys()],edges);
 const last=Math.max(...ranks.values()),lanes=new Map(),annotations=new Map();
 const horizontal=direction==='LR'||direction==='RL',reverse=direction==='RL'||direction==='BT';
 const start=snapped({x:(innerWidth*.26-view.x)/view.k,y:(innerHeight*.44-view.y)/view.k});
 const right=doc.parts.reduce((max,part)=>Math.max(max,part.x+Math.max(120,...pinOffsets(part).map(([x])=>Math.abs(x)))+80),start.x);
 const names=new Set(doc.parts.map(part=>part.designator));
 let next=1;
 for(const [key,{shape,label,type='drawsheet:stencil-general:'+shape,field='Caption',properties={[field]:label}}] of nodes){
   while(names.has('SH'+next))next++;
   const rank=reverse?last-ranks.get(key):ranks.get(key),lane=lanes.get(rank)??0;
   lanes.set(rank,lane+1);
   annotations.set(key,{id:id(),type,
     ...snapped({x:right+(horizontal?rank:lane)*gapX,y:start.y+(horizontal?lane:rank)*gapY}),
     designator:'SH'+next++,value:'',properties});
 }
 const wires=edges.map(({from,to,caption,dashed})=>{
   const a=annotations.get(from),b=annotations.get(to);
   const dx=b.x-a.x,dy=b.y-a.y;
   const across=horizontal?dx!==0:dy===0;
   const pin=across?(dx>0?1:3):(dy>0?2:0);
   return {id:id(),a:{part:a.id,pin},b:{part:b.id,pin:(pin+2)%4},
     bend:across,style:{relationship:'uml25-object-flow',...(caption?{caption}:{}),...(dashed?{pattern:'Dashed'}:{})}};
 });
 edit(()=>{
   doc.parts.push(...annotations.values());doc.wires.push(...wires);
   selection=new Set([...annotations.values()].map(part=>part.id));
 });
}
function openTemplates(){
 openMenuPanel('Canvas templates');
 const diagram=(labels,shapes,links)=>()=>insertConnectedDiagram({
   nodes:new Map(labels.map((label,index)=>[index,{label,shape:shapes[index]}])),
   edges:links.map(([from,to])=>({from,to})),direction:'LR'
 });
 const templates=[
   ['Request path',diagram(['Client','API gateway','Service','Database'],
     ['rounded-rectangle','rounded-rectangle','rounded-rectangle','cylinder'],[[0,1],[1,2],[2,3]])],
   ['Review workflow',diagram(['Submit draft','Approved?','Publish','Revise draft'],
     ['rounded-rectangle','diamond','rounded-rectangle','rounded-rectangle'],[[0,1],[1,2],[1,3]])],
   ['DC voltage divider',()=>{
     const parts=[
       {id:'supply',type:'V',x:-180,y:0,r:90,value:'5V'},
       {id:'upper',type:'R',x:60,y:-100,r:90,value:'10kΩ'},
       {id:'lower',type:'R',x:60,y:100,r:90,value:'10kΩ'},
       {id:'ground',type:'G',x:-180,y:180,value:''}
     ];
     const connect=(a,i,b,j,via)=>({id:a+'-'+b,a:{part:a,pin:i},b:{part:b,pin:j},via});
     const wires=[connect('supply',0,'upper',0,[{x:-180,y:-160}]),connect('upper',1,'lower',0),
       connect('lower',1,'ground',0),connect('supply',1,'ground',0)];
     choose(null);placementFragment={parts,wires};draw();
     notice('Click the canvas to place the voltage divider');
   }]
 ];
 for(const [name,insert] of templates){
   const button=document.createElement('button');button.textContent=name;
   button.onclick=()=>{insert();closePanels()};flyout.append(button);
 }
}
const plantUmlEndpoint=String.raw`(?:\[[^\[\]]+\]|"[^"]+"|[A-Za-z_][\w.]*)`;
const plantUmlDeclaration=new RegExp(String.raw`^(component|interface)\s+(${plantUmlEndpoint})(?:\s+as\s+([A-Za-z_][\w.]*))?$`,'i');
const plantUmlComponent=new RegExp(String.raw`^(\[[^\[\]]+\])(?:\s+as\s+([A-Za-z_][\w.]*))?$`,'i');
const plantUmlArrow=new RegExp(String.raw`^(${plantUmlEndpoint})\s*(--?>|\.\.?>|<--?|<\.\.?)\s*(${plantUmlEndpoint})(?:\s*:\s*(.+))?$`);
function parsePlantUml(text){
 const nodes=new Map(),edges=[],aliases=new Map();
 let started=false,ended=false,direction='TB';
 const unquote=token=>token.replace(/^(?:\[(.*)\]|"(.*)")$/,(_,square,quoted)=>square??quoted).trim();
 for(const [index,raw] of text.split(/\r?\n/).entries()){
   const line=raw.trim();
   if(!line||line.startsWith("'"))continue;
   const fail=message=>{throw Error('Line '+(index+1)+': '+message)};
   if(!started){
     if(!/^@startuml$/i.test(line))fail('Start with @startuml');
     started=true;continue;
   }
   if(ended)fail('Use one diagram per import');
   if(/^@enduml$/i.test(line)){ended=true;continue}
   if(/^left to right direction$/i.test(line)){direction='LR';continue}
   if(/^top to bottom direction$/i.test(line)){direction='TB';continue}
   const arrow=line.match(plantUmlArrow);
   if(arrow){
     const [,left,operator,right,caption='']=arrow;
     if(caption.length>160)fail('Use up to 160 characters for a connection label');
     const [from,to]=operator.startsWith('<')?[right,left]:[left,right];
     edges.push({from:unquote(from),to:unquote(to),caption:caption.trim(),dashed:operator.includes('.')});
     if(edges.length>300)fail('Use up to 300 connections');
     continue;
   }
   const declaration=line.match(plantUmlDeclaration);
   const shorthand=line.match(plantUmlComponent);
   if(!declaration&&!shorthand)fail('Expected a component, interface, or arrow');
   const [,kind,token,alias]=declaration??[null,'component',...shorthand.slice(1)];
   const label=unquote(token),key=alias??label;
   if(!label||label.length>200)fail('Use node labels with 1 to 200 characters');
   if(nodes.has(key))fail('Duplicate node '+key);
   if(alias)aliases.set(label,aliases.has(label)?null:key);
   nodes.set(key,{label,type:'drawsheet:uml25-structure:'+kind.toLowerCase()+'-node',field:'Name'});
   if(nodes.size>100)fail('Use up to 100 nodes');
 }
 if(!ended)throw Error('End the diagram with @enduml');
 for(const edge of edges){
   for(const side of ['from','to']){
     const key=edge[side];
     if(!key||key.length>200)throw Error('Use node labels with 1 to 200 characters');
     if(!nodes.has(key)&&aliases.has(key)){
       if(!aliases.get(key))throw Error('Use the alias for '+key);
       edge[side]=aliases.get(key);
     }else if(!nodes.has(key)){
       nodes.set(key,{label:key,type:'drawsheet:uml25-structure:component-node',field:'Name'});
     }
   }
   if(edge.from===edge.to)throw Error('Connect different nodes');
 }
 if(!nodes.size||nodes.size>100)throw Error('Use 1 to 100 nodes');
 return {nodes,edges,direction};
}
function parseCsvTable(source){
 const text=source.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
 if(!text.trim())throw Error('Enter CSV data');
 const records=[];
 let row=[],field='',quoted=false,closed=false;
 const finishField=()=>{
   if(field.length>200)throw Error('Each cell can contain up to 200 characters');
   row.push(field);field='';closed=false;
   if(row.length>8)throw Error('A table can contain up to 8 columns');
 };
 const finishRow=()=>{
   finishField();records.push(row);row=[];
   if(records.length>8)throw Error('A table can contain up to 8 rows');
 };
 for(let index=0;index<text.length;index++){
   const char=text[index];
   if(quoted){
     if(char==='"'&&text[index+1]==='"'){field+='"';index++}
     else if(char==='"'){quoted=false;closed=true}
     else field+=char;
   }else if(char===',')finishField();
   else if(char==='\n')finishRow();
   else if(closed)throw Error('A quoted field must end at a comma or a new line');
   else if(char==='"'){
     if(field)throw Error('A field containing quotes must be enclosed in double quotes');
     quoted=true;
   }else field+=char;
 }
 if(quoted)throw Error('A quoted field is missing its closing quote');
 if(field||closed||row.length||!records.length)finishRow();
 const columns=Math.max(...records.map(record=>record.length));
 const fields=records.flatMap(record=>Array.from({length:columns},(_,index)=>record[index]??''));
 return {type:csvTableType(columns,records.length),
   properties:Object.fromEntries(fields.map((value,index)=>['Cell '+(index+1),value]))};
}
function parseSqlSchema(source){
 const tokens=[...source.matchAll(/--[^\n]*|\/\*[\s\S]*?\*\/|"(?:""|[^"])*"|'(?:''|[^'])*'|`(?:``|[^`])*`|\[[^\]]*\]|[\w$]+|[^\s]/g)]
   .filter(([token])=>!token.startsWith('--')&&!token.startsWith('/*'));
 const tables=new Map(),references=[];
 let cursor=0;
 const word=(token=tokens[cursor])=>token?.[0].toUpperCase();
 const fail=(message,token=tokens[cursor])=>{
   const line=source.slice(0,token?.index??source.length).split('\n').length;
   throw Error('Line '+line+': '+message);
 };
 const take=expected=>word()===expected&&(cursor++,true);
 const expect=expected=>{if(!take(expected))fail('Expected '+expected)};
 const identifier=token=>{
   const value=token?.[0]??'';
   if(/^[A-Za-z_][\w$]*$/.test(value))return value;
   if(/^(?:"[^"]+(?:""[^"]*)*"|`[^`]+(?:``[^`]*)*`|\[[^\]]+\])$/s.test(value))
     return value.slice(1,-1).replace(/""/g,'"').replace(/``/g,'`');
   fail('Expected an identifier',token);
 };
 const addReference=(table,clause,at,local)=>{
   if(clause[at+2]?.[0]!=='('||clause[at+4]?.[0]!==')')
     fail('Use REFERENCES table(column) with one column',clause[at]);
   references.push({table,local,target:identifier(clause[at+1]),column:identifier(clause[at+3]),token:clause[at]});
 };
 while(cursor<tokens.length){
   if(take(';'))continue;
   expect('CREATE');expect('TABLE');
   if(take('IF')){expect('NOT');expect('EXISTS')}
   const start=tokens[cursor],name=identifier(tokens[cursor++]),key=name.toLowerCase();
   if(name.length>200||tables.size>=100)fail('Use up to 100 tables with names of up to 200 characters',start);
   if(tables.has(key))fail('Duplicate table '+name,start);
   const table={key,name,columns:new Map()};
   tables.set(key,table);
   expect('(');
   do{
     const clause=[];
     let depth=0;
     while(cursor<tokens.length&&(depth||![')',','].includes(word()))){
       const token=tokens[cursor++];
       if(token[0]==='(')depth++;
       else if(token[0]===')')depth--;
       clause.push(token);
     }
     if(depth||!clause.length)fail('Expected a complete column definition or table constraint');
     const words=clause.map(word),first=words[0]==='CONSTRAINT'?2:0,ref=words.indexOf('REFERENCES');
     if(words[first]==='FOREIGN'){
       if(ref!==first+5||words[first+1]!=='KEY'||words[first+2]!=='('||words[first+4]!==')')
         fail('Use FOREIGN KEY (column) REFERENCES table(column)',clause[first]);
       addReference(table,clause,ref,identifier(clause[first+3]));
     }else if(!['PRIMARY','UNIQUE','CHECK'].includes(words[first])){
       if(first||clause.length<2||!/^\w/.test(clause[1][0]))
         fail('Expected a column name and data type',clause[0]);
       const column=identifier(clause[0]),columnKey=column.toLowerCase();
       if(table.columns.has(columnKey))fail('Duplicate column '+column,clause[0]);
       const last=clause.at(-1),definition=source.slice(clause[0].index,last.index+last[0].length);
       if(definition.length>200||table.columns.size>=8)
         fail('Use up to 8 columns and 200 characters per column definition',clause[0]);
       table.columns.set(columnKey,definition);
       if(ref>=0)addReference(table,clause,ref,column);
     }
   }while(take(','));
   expect(')');
   if(!table.columns.size)fail('A table needs at least one column',start);
   if(cursor<tokens.length)expect(';');
 }
 if(!tables.size)throw Error('Enter at least one CREATE TABLE statement');
 const edges=references.map(({table,target,local,column,token})=>{
   const parent=tables.get(target.toLowerCase());
   if(!table.columns.has(local.toLowerCase()))fail('Unknown source column '+local,token);
   if(!parent?.columns.has(column.toLowerCase()))fail('Unknown reference '+target+'.'+column,token);
   if(parent===table)fail('Self-referencing foreign keys are unsupported',token);
   return {from:table.key,to:parent.key,caption:(local+' → '+column).slice(0,160)};
 });
 if(edges.length>300)throw Error('Use up to 300 foreign key relationships');
 const nodes=new Map();
 let gapY=140;
 for(const [key,table] of tables){
   const definitions=[...table.columns.values()];
   gapY=Math.max(gapY,100+60*definitions.length);
   nodes.set(key,{type:sqlTableType(definitions.length),
     properties:{Title:table.name,...Object.fromEntries(definitions.map((value,i)=>['Cell '+(i+1),value]))}});
 }
 return {nodes,edges,direction:'LR',gapX:380,gapY};
}
function searchCommands(){
 openMenuPanel('Search commands');
 const search=document.createElement('input'),results=document.createElement('div');
 search.type='search';search.placeholder=translateMenu('Search commands');search.setAttribute('aria-label',search.placeholder);
 flyout.append(search,results);
 const commands=new Map();
 function collect(menu,items,prefix=''){
   for(const entry of items){
     if(Array.isArray(entry)&&entry.length>1){
       collect(menu,entry.slice(1),prefix+entry[0]+' / ');
       continue;
     }
     const command=prefix+(Array.isArray(entry)?entry[0]:entry);
     const key=librarySearchText(command);
     if(command!=='Search'&&(Object.hasOwn(actions,command)||Object.hasOwn(menuActions,command)||flyoutActions.has(command))){
       const original=menu+' / '+command;
       if(!commands.has(key))commands.set(key,[]);
       commands.get(key).push({command,label:translateCommand(original),original});
     }
   }
 }
 for(const [menu,items] of Object.entries(menus))collect(menu,items);
 collect('More tools',overflowMenuItems());
 collect('Toolbar',[...toolbar.querySelectorAll('button[data-action]')].map(button=>button.dataset.action));
 try{
   for(const plugin of readPlugins())for(const item of plugin.commands){
     const label='Plugins / '+plugin.name+' / Insert '+item.label;
     commands.set(item,[{label,original:label,pluginCommand:item}]);
   }
 }catch{}
 function render(){
   const query=librarySearchText(search.value).trim();
   const words=query.split(/\s+/);
   const matches=[...commands.values()].flatMap(paths=>{
     const match=paths.find(({label,original})=>words.every(word=>
       librarySearchText(label).includes(word)||librarySearchText(original).includes(word)));
     return match?[match]:[];
   });
   if(query){
     const exact=({label,original})=>[label,original].some(text=>librarySearchText(text.split(' / ').at(-1))===query);
     matches.sort((a,b)=>Number(exact(b))-Number(exact(a)));
   }
   results.replaceChildren();
   for(const {command,label,pluginCommand} of matches.slice(0,30)){
     if(pluginCommand){
       const item=document.createElement('button');item.textContent=label;
       item.onclick=()=>placePluginCommand(pluginCommand);results.append(item);continue;
     }
     const item=button(results,label,command);
     item.setAttribute('aria-label',label);
   }
   if(!matches.length)results.textContent=translateMenu('No matching commands');
 }
 search.oninput=render;
 search.onkeydown=event=>{
   if(event.key==='Enter'){
     event.preventDefault();
     results.firstElementChild?.click();
   }else if(event.key==='ArrowDown'&&results.firstElementChild){
     event.preventDefault();
     results.firstElementChild.focus();
   }
 };
 render();search.focus();
}
function openUserManual(){
 openMenuPanel('MultiEditor manual');
 const entries=[
   ['Place and edit','Drag a component from Shapes to the canvas, or select it and click where it belongs. Double-click to edit its designator or value. Use Properties for device-specific fields.'],
   ['Wire components','Click a terminal, then the destination terminal. Click empty canvas while routing to add a bend. Press Space to switch the elbow.'],
   ['Navigate and arrange','Pan with the middle mouse button or Space and drag. Scroll to zoom at the cursor. Press F to fit, R to rotate, or X and Y to flip.'],
   ['Save and simulate','Save keeps the project in this browser. Save as downloads all sheets. Run evaluates circuits made from supported models.']
 ];
 for(const [label,body] of entries){
   const heading=document.createElement('strong'),paragraph=document.createElement('p');
   heading.textContent=label;paragraph.textContent=body;
   flyout.append(heading,paragraph);
 }
}
function openQuickstart(){
 openMenuPanel('Studio quickstart');
 const steps=document.createElement('ol');
 for(const instruction of [
   'Open the component library, choose a part, and click the canvas to place it.',
   'Click a terminal, add bends by clicking empty canvas, then click the destination terminal.',
   'Double-click a part to edit its label, or select it to edit its details in Properties.',
   'Use Run to check a supported circuit. Use File → Save as to keep a project file.'
 ]){
   const step=document.createElement('li');step.textContent=instruction;steps.append(step);
 }
 const example=document.createElement('button');example.textContent='Choose a starter template';example.onclick=openTemplates;
 const shortcutsButton=document.createElement('button');shortcutsButton.textContent='Keyboard Shortcuts';
 shortcutsButton.onclick=()=>openMenuPanel('Shortcuts');
 flyout.append(steps,example,shortcutsButton);
}
function openSupport(){
 openMenuPanel('Studio support');
 const guidance=document.createElement('p');guidance.textContent='For project issues, include what you expected and the steps that reproduce it.';
 const issues=document.createElement('a');issues.textContent='Open MultiEditor issue tracker';
 issues.href='https://github.com/HephzibahBehulahHQ/AdigunMultiEditor/issues';issues.target='_blank';issues.rel='noopener noreferrer';
 const diagnostics=document.createElement('button');diagnostics.textContent='Copy workspace details';
 diagnostics.onclick=async()=>{
   const text=['AdigunMultiEditor',
     'Editor '+new URL(import.meta.url).searchParams.get('v'),
     'Viewport '+innerWidth+' × '+innerHeight,
     'Zoom '+Math.round(view.k*100)+'%',
     'Components '+doc.parts.length,
     'Wires '+doc.wires.length].join('\n');
   try{await navigator.clipboard.writeText(text);notice('Workspace details copied')}
   catch{
     if(!diagnostics.isConnected)return;
     const field=document.createElement('textarea');field.readOnly=true;field.value=text;
     field.setAttribute('aria-label','Workspace details');diagnostics.replaceWith(field);field.focus();field.select();
   }
 };
 flyout.append(guidance,issues,diagnostics);
}
function openAbout(){
 openMenuPanel('About');
 const heading=document.createElement('strong'),version=document.createElement('p');
 heading.textContent='AdigunMultiEditor';
 version.textContent='Studio build '+new URL(import.meta.url).searchParams.get('v');
 flyout.append(heading,version);
 const docs=panelButton('Studio quickstart',openQuickstart);
 panelButton('Studio support',openSupport);
 docs.focus();
}
function openOhmsLaw(){
 openMenuPanel('Ohm’s Law calculator');
 const form=document.createElement('form'),result=document.createElement('output');
 const inputs=[['voltage','Voltage','V'],['current','Current','A'],['resistance','Resistance','Ω'],['power','Power','W']];
 const fields=inputs.map(([name,caption,unit])=>{
   const label=document.createElement('label'),field=document.createElement('input');
   field.type='number';field.step='any';field.min='0';field.name=name;
   label.append(caption+' ('+unit+') ',field);form.append(label);
   return field;
 });
 const calculate=document.createElement('button');
 calculate.textContent='Calculate';calculate.type='submit';
 result.setAttribute('role','status');
 result.textContent='Enter two independent quantities.';
 const selected=doc.parts.filter(part=>selection.has(part.id));
 const resistor=selected.length===1&&selected[0].type==='R'?selected[0]:undefined;
 let solvedResistance;
 const apply=document.createElement('button');
 apply.type='button';apply.textContent=resistor?'Set '+resistor.designator+' resistance':'Set resistance';apply.disabled=true;
 apply.onclick=()=>{
   if(!doc.parts.includes(resistor)||!Number.isFinite(solvedResistance)||solvedResistance<=0)return;
   edit(()=>{resistor.value=Number(solvedResistance.toPrecision(10))+'Ω'});
   notice(resistor.designator+' resistance updated');
 };
 form.oninput=()=>{solvedResistance=undefined;apply.disabled=true;result.textContent=''};
 form.onsubmit=event=>{
   event.preventDefault();
   try{
     const solved=solveOhmsLaw(Object.fromEntries(new FormData(form)));
     solvedResistance=solved.resistance;
     result.textContent=inputs.map(([key,caption,unit])=>Number.isFinite(solved[key])?
       caption+' '+Number(solved[key].toPrecision(8))+' '+unit:'Open circuit').join(' · ');
     apply.disabled=!resistor||!Number.isFinite(solvedResistance)||solvedResistance<=0;
   }catch(error){result.textContent=error.message;apply.disabled=true}
 };
 form.append(calculate,result);
 if(resistor)form.append(apply);
 flyout.append(form);fields[0].focus();
}
function openDesktopInstall(){
 openMenuPanel('Install MultiEditor');
 const install=document.createElement('button'),status=document.createElement('p');
 install.textContent='Install AdigunMultiEditor';
 status.setAttribute('role','status');
 status.textContent='Open Studio in a standalone browser app window.';
 const browserMenu='Use the install icon in the address bar, or open your browser menu and choose Install app or Add to Dock.';
 install.onclick=async()=>{
   install.disabled=true;
   try{
     const result=await installDesktopApp();
     status.textContent=result==='installed'?'AdigunMultiEditor is installed.':result==='dismissed'?'Installation was canceled.':browserMenu;
   }catch{status.textContent=browserMenu}
   finally{install.disabled=false}
 };
 flyout.append(install,status);
}
function circuitSvg(){
 if(tagFilter)draw({showAll:true});
 const bounds=drawingBounds();
 const copy=canvas.cloneNode(true);
 if(tagFilter)draw();
 copy.setAttribute('xmlns',svgNS);copy.setAttribute('width',innerWidth);copy.setAttribute('height',innerHeight);
 copy.querySelectorAll('[hidden],.wire-hit,[data-wire-interaction],#marquee,[data-measurement],[data-waypoint-handles],[data-freehand-preview],[data-canvas-rulers]')
   .forEach(node=>node.remove());
 if(copy.classList.contains('hide-pin-marks'))copy.querySelectorAll('.pin-mark').forEach(node=>node.remove());
 copy.querySelectorAll('.selected').forEach(node=>node.classList.remove('selected'));
 const theme=getComputedStyle(studio);
 const palette=[
   ['--ink','#f3f7ff'],['--edge','#2b465c'],['--green','#09ed43'],['--canvas','#070e1f'],['--surface','#101c2c']
 ];
 for(const [key,fallback] of palette)copy.style.setProperty(key,colorValue(theme.getPropertyValue(key).trim(),fallback));
 const background=document.createElementNS(svgNS,'rect');
 const width=innerWidth,height=innerHeight;
 const left=view.x+bounds.x*view.k,right=left+bounds.width*view.k;
 const top=view.y+bounds.y*view.k,bottom=top+bounds.height*view.k;
 if((bounds.width||bounds.height)&&(left<0||top<0||right>width||bottom>height)){
   const scale=Math.max(1,(right-left+48)/width,(bottom-top+48)/height);
   const exportWidth=width*scale,exportHeight=height*scale;
   const x=(left+right-exportWidth)/2,y=(top+bottom-exportHeight)/2;
   copy.setAttribute('viewBox',`${x} ${y} ${exportWidth} ${exportHeight}`);
   for(const node of [background,copy.querySelector('rect[fill="url(#grid)"]')]){
     if(!node)continue;
     node.setAttribute('x',x);node.setAttribute('y',y);
     node.setAttribute('width',exportWidth);node.setAttribute('height',exportHeight);
   }
 }else{
   background.setAttribute('width','100%');background.setAttribute('height','100%');
 }
 background.setAttribute('fill',colorValue(doc.format?.background,'var(--canvas)'));
 const style=document.createElementNS(svgNS,'style');
 style.textContent='svg{color:var(--ink);font-family:system-ui,sans-serif}.part>text{fill:var(--ink);stroke:none;font-size:24px}.part-symbol{stroke-width:3.5}.part .source-pin-label{font-size:10px;fill:currentColor}.wire{stroke:var(--wire-color,var(--green));fill:none;stroke-width:3}.junction{fill:var(--green)}';
 copy.prepend(style,background);
 copy.style.removeProperty('background-color');copy.style.removeProperty('cursor');
 return new Blob([new XMLSerializer().serializeToString(copy)],{type:'image/svg+xml'});
}
function downloadSvg(){downloadBlob(circuitSvg(),'svg')}
function circuitImageMarkup(svg){
 const image=document.createElement('img');
 image.alt=$('title').value||'Circuit diagram';
 image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
 image.style.cssText='display:block;max-width:100%;height:auto';
 return image.outerHTML;
}
function circuitHtml(svg,printFormat){
 const output=document.implementation.createHTMLDocument($('title').value||'Circuit');
 const charset=output.createElement('meta');
 charset.setAttribute('charset','utf-8');
 const viewport=output.createElement('meta');
 viewport.name='viewport';viewport.content='width=device-width, initial-scale=1';
 output.head.prepend(charset,viewport);
 if(printFormat){
   const [width,height]=paperDimensions(printFormat);
   const margin=8;
   const style=output.createElement('style');
   style.textContent=`@page{size:${width}mm ${height}mm;margin:${margin}mm}
@media print{body{width:${width-2*margin}mm;height:${height-2*margin}mm;display:grid;place-items:center}
body>img{max-height:100%;width:100%;object-fit:contain;print-color-adjust:exact}}`;
   output.head.append(style);
 }
 output.body.style.margin='0';
 output.body.innerHTML=circuitImageMarkup(svg);
 return '<!doctype html>\n'+output.documentElement.outerHTML;
}
async function downloadHtml(){
 const svg=await circuitSvg().text();
 downloadBlob(new Blob([circuitHtml(svg)],{type:'text/html;charset=utf-8'}),'html');
}
async function embedCircuit(format){
 const svg=await circuitSvg().text();
 let markup=svg;
 if(format==='HTML')markup=circuitImageMarkup(svg);
 if(format==='IFrame'){
   const frame=document.createElement('iframe');
   frame.title=$('title').value||'Circuit diagram';
   frame.setAttribute('sandbox','');
   frame.srcdoc=circuitHtml(svg);
   frame.width=String(innerWidth);frame.height=String(innerHeight);
   markup=frame.outerHTML;
 }
 openMenuPanel('Embed circuit');
 const field=document.createElement('textarea');
 field.readOnly=true;field.rows=5;field.value=markup;
 field.setAttribute('aria-label',format+' embed markup');
 const copy=document.createElement('button');
 copy.type='button';copy.textContent='Copy markup';
 copy.onclick=async()=>{
   try{await navigator.clipboard.writeText(markup);notice('Embed markup copied')}
   catch{field.focus();field.select()}
 };
 flyout.append(field,copy);field.focus();field.select();
}
async function circuitImage(extension){
 const url=URL.createObjectURL(circuitSvg());
 try{
   const image=new Image();
   image.src=url;
   await image.decode();
   const output=document.createElement('canvas');
   output.width=image.naturalWidth;
   output.height=image.naturalHeight;
   output.getContext('2d').drawImage(image,0,0);
   const type=extension==='jpg'?'image/jpeg':'image/png';
   const blob=await new Promise(resolve=>output.toBlob(resolve,type,.95));
   if(!blob||blob.type!==type)throw Error('Image encoding failed');
   return blob;
 }finally{URL.revokeObjectURL(url)}
}
async function downloadImage(extension){
 try{downloadBlob(await circuitImage(extension),extension)}
 catch(error){notice(error.message||'Could not export the circuit image')}
}
async function copyCircuitImage(){
 const image=circuitImage('png');
 try{
   await navigator.clipboard.write([new ClipboardItem({'image/png':image})]);
   notice('Circuit image copied');
 }catch{
   try{downloadBlob(await image,'png');notice('Circuit image downloaded')}
   catch(error){notice(error.message||'Could not copy the circuit image')}
 }
}
async function printCircuit(){
 const format=doc.format??{};
 const svg=await circuitSvg().text();
 const frame=document.createElement('iframe');
 frame.title='Print circuit';
 frame.style.cssText='position:fixed;width:0;height:0;border:0';
 frame.onload=async()=>{
   try{
     const printable=frame.contentWindow;
     await printable.document.querySelector('img').decode();
     printable.addEventListener('afterprint',()=>frame.remove(),{once:true});
     printable.print();
   }catch(error){frame.remove();notice(error.message||'Could not print the circuit')}
 };
 frame.srcdoc=circuitHtml(svg,format);
 document.body.append(frame);
}
function renameProject(){
 const title=$('title');
 if(title.getClientRects().length){title.focus();title.select();return}
 openMenuPanel('Rename project');
 const form=document.createElement('form'),input=document.createElement('input'),apply=document.createElement('button');
 input.setAttribute('aria-label','Document title');
 input.value=title.value;
 input.required=true;
 apply.textContent='Rename';
 form.append(input,apply);flyout.append(form);
 form.onsubmit=event=>{
   event.preventDefault();
   const value=input.value.trim();
   if(!value){input.focus();return}
   if(value!==title.value){title.value=value;markWorkspaceEdited();checkSavedProjectState()}
   closePanels();
 };
 input.focus();input.select();
}
const menuActions={
 'Ohm’s Law':openOhmsLaw,
 'Browser workspace':openBrowserWorkspace,
 'New Library':newComponentLibrary,'Open Library from / Device':openLibraryFromDevice,
 'Import from / XML':importDrawSheetXml,
 'Import from / Visio':()=>importFile({visio:true,intoWorkspace:true}),
 'Import from / Lucidchart':openLucidImport,
 'Import from / Gliffy':()=>importFile({gliffy:true,intoWorkspace:true}),
 'Export as / XML':exportDrawSheetXml,
 'Open Library from / Browser':openScratchpad,'Open Library from / URL':()=>importUrl({library:true}),
 'New...':newProject,'Open from / Device':importFile,'Open from / URL':importUrl,'Import from / Device':()=>importFile({intoWorkspace:true}),
 'Open from / GitHub':()=>importUrl({provider:'GitHub'}),'Open from / GitLab':()=>importUrl({provider:'GitLab'}),
 ...Object.fromEntries(Object.keys(cloudProjectProviders).map(provider=>['Open from / '+provider,()=>openCloudProject(provider)])),
 'Open from / Browser':()=>openMenuPanel('Saved projects'),'Open Recent':()=>openMenuPanel('Recent projects'),
 Save:()=>{if(workspaceBridge())return namedProjectSave();if(store())notice('Circuit saved in this browser')},'Save as...':exportProject,'Export...':()=>openMenuPanel('Export formats'),
 'Share...':actions.Share,'Rename...':renameProject,'Make a Copy...':()=>{
   if(workspaceBridge())return namedProjectSave({copy:true});if(store(projectPrefix+id(),`${$('title').value || 'Untitled Circuit'} (copy)`))notice('Project copy saved in this browser');
 },
 'Export as / AdigunMultiEditor JSON':exportProject,'Export as / SVG':downloadSvg,'Export as / PDF':printCircuit,'Export as / URL':actions.Share,
 'Export as / PNG':()=>downloadImage('png'),'Export as / JPEG':()=>downloadImage('jpg'),
 'Export as / HTML':downloadHtml,'Embed / HTML':()=>embedCircuit('HTML'),'Embed / SVG':()=>embedCircuit('SVG'),'Embed / IFrame':()=>embedCircuit('IFrame'),
 'Publish / Share link':actions.Share,'Publish / Portable HTML':downloadHtml,'Print...':printCircuit,'Properties...':()=>{toggleProperties(true);$('collapseProperties').focus()},
 'Page Setup...':openPageSetup,Close:newProject,
 'Clear Canvas':()=>{selection=new Set([...doc.parts,...doc.wires].map(item=>item.id));remove(true)},
 'Copy as Image':copyCircuitImage,
 'Edit Data':editSelected,'Edit Geometry':editGeometry,'Edit Style':editStyle,'Edit Tooltip':()=>editAnnotation('tooltip'),'Edit Link':()=>editAnnotation('link'),
 'Lock/Unlock':togglePositionLock,
 'Select All':()=>selectOnly([...doc.parts,...doc.wires]),
 'Select Vertices':()=>selectOnly(doc.parts),'Select Edges':()=>selectOnly(doc.wires),'Select None':()=>selectOnly([]),
 'Format Panel':()=>{toggleProperties(true);$('collapseProperties').focus()},Outline:openOutline,'Search Shapes':()=>toggleLibrary(true),Shapes:()=>toggleLibrary(),Scratchpad:openScratchpad,
 Grid:actions['Toggle grid'],Scrollbars:toggleCanvasScrollbars,Layers:openLayers,
 'Page View':()=>setDiagramFormat('pageView',doc.format?.pageView!==true),
 'Page Scale':editPageScale,Ruler:()=>setDiagramFormat('ruler',doc.format?.ruler!==true),
 Shadow:()=>setDiagramFormat('shadow',doc.format?.shadow!==true),
 'Connection Points':()=>setDiagramFormat('connectionPoints',doc.format?.connectionPoints===false),
 'Connection Arrows':()=>setDiagramFormat('connectionArrows',doc.format?.connectionArrows!==true),
 Tooltips:()=>setDiagramFormat('tooltips',doc.format?.tooltips===false),
 Guides:()=>setDiagramFormat('guides',doc.format?.guides!==true),
 Fullscreen:()=>{if(document.fullscreenElement)document.exitFullscreen();else studio.requestFullscreen?.()},
 'Zoom In':actions['Zoom in'],'Zoom Out':actions['Zoom out'],
 'To Front':()=>reorder(true),'To Back':()=>reorder(false),'Bring Forward':()=>reorder(true,true),'Send Backward':()=>reorder(false,true),
 'Direction / Flip Horizontal':()=>transform('x'),'Direction / Flip Vertical':()=>transform('y'),'Direction / Rotate 90°':()=>transform('r'),
 'Align / Left':()=>align('x','min'),'Align / Center':()=>align('x','mean'),'Align / Right':()=>align('x','max'),
 'Align / Top':()=>align('y','min'),'Align / Middle':()=>align('y','mean'),'Align / Bottom':()=>align('y','max'),
 'Distribute / Horizontal':()=>distribute('x'),'Distribute / Vertical':()=>distribute('y'),'Navigation / Home':fit,
 Group:groupSelection,Ungroup:()=>ungroupSelection(),'Remove from Group':()=>ungroupSelection(true),
 'Navigation / Enter Group':enterGroup,'Navigation / Exit Group':exitGroup,
 'Clear Waypoints':clearWaypoints,Autosize:autosizeSelectedText,
 'Insert / Rectangle':()=>choose('drawsheet:stencil-general:rectangle'),
 'Insert / Ellipse':()=>choose('drawsheet:stencil-general:ellipse'),
 'Insert / Rhombus':()=>choose('drawsheet:stencil-general:diamond'),
 'Insert / Integrated circuit':()=>choose('simulator:ti.sn74hc00n'),
 'Insert / Text':()=>insertAnnotation(),'Insert / Link':()=>insertAnnotation(true),
 'Insert / Freehand':freehandOptions,'Insert / Template':openTemplates,
 'Find Components':()=>toggleLibrary(true),
 'Run or Stop':actions.Run,'Reset Simulation':actions.Reset,
 'Insert / From Text':()=>openInsertForm('From Text','Diagram text',form=>{
   form.querySelector('textarea').placeholder='Start -> Review -> Finish';
   form.querySelector('textarea').maxLength=18000;
 },insertDiagramText),
 'Insert / Mermaid':()=>openInsertForm('Mermaid','Mermaid source',form=>{
   const input=form.querySelector('textarea');
   input.placeholder='flowchart LR\nA[Start] --> B{Review} --> C(Finish)';
   input.maxLength=18000;
 },source=>insertConnectedDiagram(parseMermaidFlowchart(source))),
 'Insert / PlantUML':()=>openInsertForm('PlantUML','PlantUML source',form=>{
   const input=form.querySelector('textarea');
   input.placeholder='@startuml\ncomponent "Editor" as UI\ninterface Storage\nUI ..> Storage : save\n@enduml';
   input.maxLength=18000;
 },source=>insertConnectedDiagram(parsePlantUml(source))),
 'Insert / CSV':()=>openInsertForm('CSV','CSV data',form=>{
   const input=form.querySelector('textarea');
   input.placeholder='Name,Status\nReview,Ready';
   input.maxLength=18000;
 },source=>{
   const {type,properties}=parseCsvTable(source);
   choose(type,properties);
   notice('Click the canvas to place the table');
 },{preserveWhitespace:true}),
 'Insert / SQL':()=>openInsertForm('SQL','SQL schema',form=>{
   const input=form.querySelector('textarea');
   input.placeholder='CREATE TABLE customers (id INT PRIMARY KEY);\nCREATE TABLE orders (customer_id INT REFERENCES customers(id));';
   input.maxLength=18000;
 },source=>insertConnectedDiagram(parseSqlSchema(source))),
 'Insert / Image':insertLocalImage,
 'Appearance / Dark':()=>appearance('Dark'),'Appearance / Light':()=>appearance('Light'),'Appearance / Automatic':()=>appearance('Automatic'),
 'Theme / Classic':()=>setStudioTheme('classic'),'Theme / Simple':()=>setStudioTheme('simple'),
 'Theme / Minimal':()=>setStudioTheme('minimal'),'Theme / Sketch':()=>setStudioTheme('sketch'),
 ...Object.fromEntries(Object.entries(studioLanguages).map(([code,label])=>['Language / '+label,()=>setStudioLanguage(code)])),
 'Mathematical Typesetting':()=>{
   const enabled=doc.format?.mathematicalTypesetting!==true;
   setDiagramFormat('mathematicalTypesetting',enabled);
   if(enabled)notice('Wrap inline equations in \\( ... \\), for example \\(P=I^2R\\).');
 },
 'Collapse/Expand':()=>{
   studio.classList.toggle('compact-header');
   layoutHud();
 },
 'Copy on Connect':()=>{
   const enabled=doc.format?.copyOnConnect!==true;
   setDiagramFormat('copyOnConnect',enabled);
   if(enabled)notice('While wiring, Alt-click empty canvas to connect to a copy');
 },
 Autosave:openAutosave,
 'Validate Circuit':openCircuitValidation,
 'Wiring Reference':openWiringReference,
 'Cross-sheet Connections':openCrossSheetConnections,
 'Simulation Results':openSimulationResults,'AC Frequency Sweep':openAcSweep,
 'RC Transient':()=>openReactiveTransient(),'RLC Transient':()=>openReactiveTransient(true),
 'Bill of Materials':openBillOfMaterials,
 Plugins:openPlugins,
 Tags:openTags,
 'Edit Diagram':editDiagramSource,Configuration:()=>openMenuPanel('Settings'),'Keyboard Shortcuts':()=>openMenuPanel('Shortcuts'),
 Search:searchCommands,'User Manual':openUserManual,
 Quickstart:openQuickstart,Support:openSupport,'Download Desktop App':openDesktopInstall,'About AdigunMultiEditor':openAbout
};
for(const [type,[label]] of Object.entries(parts))menuActions['Insert / '+label]??=()=>choose(type);
for(const action of ['To Front','To Back','Bring Forward','Send Backward','Rotate','Mirror horizontal','Mirror vertical','Duplicate']){
 menuActions['Arrange / '+action]=actions[action]||menuActions[action];
}
menuActions['Waypoint Routing / Switch elbow']=actions['Switch elbow'];
menuActions['Waypoint Routing / Orthogonal / Right-Angle']=actions.Wire;
menuActions['Import from / Mermaid']=menuActions['Insert / Mermaid'];
menuActions['Import from / CSV']=menuActions['Insert / CSV'];
menuActions['Layout / Horizontal Flow']=()=>layoutSelection('x');
menuActions['Layout / Vertical Flow']=()=>layoutSelection('y');
menuActions['Layout / Circle']=()=>layoutSelection('circle');
for(const [label,mode] of [['Tree','tree'],['Radial Tree','radial'],['Organic','organic'],['Mindmap','mindmap'],['Org Chart','org']]){
 menuActions['Layout / '+label]=()=>layoutSelection(mode);
}
const flyoutActions=new Set(['Projects','Shortcuts','Settings','Grid settings','More tools','Layout tools']);
function renderMenu(parent,items,prefix=''){
 for(const entry of items){
   if(Array.isArray(entry)&&entry.length>1){
     const details=document.createElement('details'),summary=document.createElement('summary');
     summary.textContent=translateMenu(entry[0]);details.append(summary);parent.append(details);renderMenu(details,entry.slice(1),prefix+entry[0]+' / ');
     continue;
   }
   const label=Array.isArray(entry)?entry[0]:entry;
   const command=prefix+label;
   const item=button(parent,translateMenu(label)+(label==='Save'?'    Ctrl+S':label==='Print...'?'    Ctrl+P':''),command);
   const accessible=translateCommand(command);
   item.title=accessible;item.setAttribute('aria-label',accessible);
   item.disabled=!Object.hasOwn(actions,command)&&!Object.hasOwn(menuActions,command)&&!flyoutActions.has(command);
   if(command==='Ruler'||command==='Shadow')item.setAttribute('aria-pressed',String(doc.format?.[command.toLowerCase()]===true));
   if(command==='Copy on Connect')item.setAttribute('aria-pressed',String(doc.format?.copyOnConnect===true));
   if(command==='Mathematical Typesetting')item.setAttribute('aria-pressed',String(doc.format?.mathematicalTypesetting===true));
 }
}
let toolbarExpanded=true;
function setToolbarExpanded(expanded){
 toolbarExpanded=expanded;
 for(const control of toolbar.querySelectorAll('button')){
   if(control!==overflowTrigger&&control.dataset.action!=='Library')control.hidden=!expanded;
 }
 layoutHud();
 overflowTrigger.focus();
}
function overflowMenuItems(){
 return [
   ...(!toolbarExpanded?[
     'Show toolbar tools','Undo','Redo','Delete','Select','Pan','Wire',
     'Zoom in','Zoom out','Grid settings','Toggle telemetry','Settings'
   ]:[]),
   ['Insert','Resistor','Capacitor','Inductor','Diode','Voltage source','Transistor','AND gate','Integrated circuit','Ground','Text'],
   ['Waypoint Routing','Orthogonal / Right-Angle','Switch elbow'],
   'Edit Waypoints',
   ['Arrange','To Front','To Back','Bring Forward','Send Backward','Rotate','Mirror horizontal','Mirror vertical','Duplicate'],
   ['Layout','Horizontal Flow','Vertical Flow','Tree','Radial Tree','Circle','Organic','Mindmap','Org Chart'],
   'Select all','Fit','Toggle grid','Clear Waypoints','Measure Distance','Add Dimension','Validate Circuit','Simulation Results','Fullscreen','Export circuit','Wiring Reference','Cross-sheet Connections','Bill of Materials','Shortcuts',
   ...(toolbarExpanded?['Hide toolbar tools']:[])
 ];
}
function renderOverflow(){
 renderMenu(flyout,overflowMenuItems());
}
function showCommandPanel(action,anchor){
 flyout.replaceChildren();flyout.dataset.name=action;
 if(action==='Projects')renderSavedProjects(); else if(action==='Shortcuts')flyout.textContent=shortcuts;
 else if(action==='More tools'){renderOverflow();overflowTrigger.setAttribute('aria-expanded','true')}
 else if(action==='Layout tools')renderMenu(flyout,menus.Arrange.find(entry=>Array.isArray(entry)&&entry[0]==='Layout').slice(1),'Layout / ');
 else if(action==='Grid settings')renderGridSettings();
 else if(action==='Settings')renderEditorSettings();
 else renderMenu(flyout,menus[action]);
 const r=anchor.getBoundingClientRect();popover(flyout,r.left,r.bottom+5);
}
studio.addEventListener('click',e=>{
 const b=e.target.closest('button[data-action]');if(!b)return;
 const action=b.dataset.action;
 if(b.dataset.partType){closePanels();choose(b.dataset.partType);return}
 const open=!flyout.hidden&&flyout.dataset.name===action;
 if(!flyout.contains(b))lastMenuTrigger=b;
 closePanels();
 if(open)return;
 if((Object.hasOwn(menus,action)&&b.closest('#menus'))||flyoutActions.has(action)){
   showCommandPanel(action,lastMenuTrigger||overflowTrigger);
   if(e.detail===0)flyout.querySelector(':scope > button:not(:disabled), :scope > details > summary')?.focus();
 }else (actions[action]||menuActions[action])?.();
});
addEventListener('keydown',e=>{
 if(document.documentElement.dataset.route!=='studio')return;
 if(e.key==='Escape'){
   if(!drag&&!flyout.hidden){e.preventDefault();closePanels();lastMenuTrigger?.focus();return}
   if(!drag&&!form.hidden){e.preventDefault();closeInspector();return}
   cancelDrag();closePanels();choose(null);selection.clear();draw();return;
 }
 const menuTrigger=e.target.closest?.('#menus button,#toolbar [data-action="More tools"]');
 if(e.key==='ArrowDown'&&menuTrigger&&flyout.hidden){e.preventDefault();menuTrigger.click();return}
 const key=e.key.toLowerCase(),ctrl=e.ctrlKey||e.metaKey;
 if(ctrl&&key==='s'&&!e.altKey){
   e.preventDefault();if(e.shiftKey)exportProject();else menuActions.Save();return;
 }
 if(e.target.matches('input,select,textarea'))return;
 if(e.code==='Space'){
   if(!pending&&e.target.closest?.('button:focus-visible,a[href]:focus-visible,summary:focus-visible'))return;
   e.preventDefault();
   if(!e.repeat){space=true;spacePanned=false}
   return;
 }
 if(ctrl&&key==='p'&&!e.altKey){
   e.preventDefault();printCircuit();return;
 }
 if(ctrl&&key==='a'&&!e.altKey){
   e.preventDefault();menuActions['Select All']();return;
 }
 const action=ctrl?{x:'Cut',c:'Copy',v:'Paste',d:'Duplicate',z:e.shiftKey?'Redo':'Undo',y:'Redo'}[key]:{r:'Rotate',x:'Mirror horizontal',y:'Mirror vertical',f:'Fit',delete:'Delete',backspace:'Delete'}[key];
 if(action){e.preventDefault();actions[action]()}
});
addEventListener('keyup',e=>{
 if(e.code!=='Space'||!space)return;
 space=false;
 if(pending&&!spacePanned)switchElbow();
});
addEventListener('blur',()=>{space=false;cancelDrag()});
const hud=document.querySelector('.hud');
const permanentControls=[...hud.querySelectorAll(':scope > header,:scope > .account,#toolbar,#telemetry,#sidebar,#pages,#dock,#simulation')];
function layoutHud(){
 hud.style.setProperty('--hud-scale','1');
 const account=hud.querySelector(':scope > .account');
 hud.style.setProperty('--account-width',account.offsetWidth+'px');
 const area=element=>{const bounds=element.getBoundingClientRect();return bounds.width*bounds.height};
 const detachedMenu=document.getElementById('menus');
 const menuArea=getComputedStyle(detachedMenu).position==='absolute'?area(detachedMenu):0;
 const total=permanentControls.reduce((sum,control)=>sum+area(control),menuArea);
 if(total){
   const viewportArea=innerWidth*innerHeight;
   const fixedArea=area($('showProperties'))+area($('canvasControlsToggle'));
   const availableArea=Math.max(0,Math.min(viewportArea*.094,viewportArea*.1-fixedArea));
   const scale=Math.min(1,Math.sqrt(availableArea/total));
   hud.style.setProperty('--hud-scale',String(scale));
 }
}
addEventListener('resize',()=>{
 layoutHud();
 for(const panel of [flyout,form])if(!panel.hidden&&popoverOrigins.has(panel))positionPopover(panel);
});
setPage(0,false);selectMode('Select');toggleProperties(true);
addEventListener('hashchange',openSharedCircuit);
openSharedCircuit();

const circuitCopilot=mountCircuitCopilot({
 context:()=>({title:$('title').value,parts:clone(doc.parts),wires:clone(doc.wires),running:run,results:clone(dcResults)}),
 terminals:component=>{const part=doc.parts.find(p=>p.id===component);return part?pinOffsets(part).map((_,i)=>i):[];},
 add:type=>{if(!Object.hasOwn(parts,type))throw Error('This component is unavailable.');const before=doc.parts.length;place(type,{x:(before%4)*160,y:Math.floor(before/4)*160});const added=doc.parts.slice(before);return added.length?'Added '+added.map(p=>p.designator).join(', ')+'. Undo remains available.':'No component was added.';},
 wire:(from,fromPin,to,toPin)=>{
  const a=doc.parts.find(p=>p.designator.toLowerCase()===from.toLowerCase()),b=doc.parts.find(p=>p.designator.toLowerCase()===to.toLowerCase());
  if(!a||!b||a.locked||b.locked)throw Error('Use two existing unlocked components.');
  if(!Number.isInteger(fromPin)||!Number.isInteger(toPin)||fromPin<0||toPin<0||fromPin>=pinOffsets(a).length||toPin>=pinOffsets(b).length||(a.id===b.id&&fromPin===toPin))throw Error('Choose real, distinct terminals from the terminals list.');
  const endpointA={part:a.id,pin:fromPin},endpointB={part:b.id,pin:toPin};
  const same=(x,y)=>x.part===y.part&&x.pin===y.pin;
  if(doc.wires.some(w=>same(w.a,endpointA)&&same(w.b,endpointB)||same(w.b,endpointA)&&same(w.a,endpointB)))throw Error('These terminals are already wired.');
  const next=clone(doc);next.wires.push({id:id(),a:endpointA,b:endpointB,via:[]});normalizeCircuit(next);
  edit(()=>{doc.wires.push(next.wires[next.wires.length-1]);});return 'Connected '+a.designator+':'+fromPin+' to '+b.designator+':'+toPin+'. Undo remains available.';
 },
 value:(designator,value)=>{const part=doc.parts.find(p=>p.designator.toLowerCase()===designator.toLowerCase());if(!part||part.locked||!['R','C','L','V'].includes(part.type))throw Error('Select an unlocked basic component.');if(!value.trim()||value.length>40)throw Error('Provide a short engineering value.');edit(()=>{part.value=value;});return part.designator+' value is now '+part.value+'. Validate the circuit before relying on model results.';},
 history:direction=>{if(!(direction==='undo'?undo:redo).length)return 'There is no '+direction+' step.';actions[direction==='undo'?'Undo':'Redo']();return 'Restored the native '+direction+' state.';},
 simulate:value=>{if(value===run)return value?'Simulation is already running.':'Simulation is already stopped.';toggleRun(value);return run===value?(value?'Started the supported circuit simulation. Use results for actual model output.':'Stopped simulation.'):$('notice').textContent||'The circuit could not be simulated.';}
});
window.AdigunCircuitCopilot=circuitCopilot;localizeCopilot();

mountNativeWorkspaceControls();
workspaceBridge()?.onSnapshot(()=>structuredClone(projectData()));
workspaceBridge()?.onCloudMetadata(project=>{if(cloudProject?.id!==project.id)return;if(project.deleted){cloudProject=null;return;}cloudProject={id:project.id,revision:project.revision};$('title').value=project.name;if(savedProjectState)savedProjectState={...savedProjectState,title:project.name};});
workspaceBridge()?.onCloudOpen(project=>{if(!workspaceBridge().access().cloud)throw Error('WORKSPACE_AUTHORITY_REQUIRED');if(!openProjectData(project.document.data))return false;cloudProject={id:project.id,revision:project.revision};savedProjectState={title:$('title').value,pages:JSON.stringify(pages)};setWorkspaceDirty(false);return true;});

addEventListener('hb-workspace-suspend',()=>{cancelDrag();if(run)toggleRun(false);flyout.hidden=true;form.hidden=true;});
const refreshStudioAccess=workspaceBridge()?undefined:mountStudioTrial(studio,translateMenu);
dispatchEvent(new Event('multieditor-ready'));

function localizeCopilot(){
 const panel=document.querySelector('.circuit-copilot section');if(!panel)return;
 panel.setAttribute('aria-label',translateMenu('MultiEditor circuit copilot'));
 panel.querySelector('strong').textContent=translateMenu('Circuit workspace copilot');
 panel.querySelector('button').textContent=translateMenu('Close');
 panel.querySelector('input').setAttribute('aria-label',translateMenu('Circuit copilot request'));
 panel.querySelector('form button').textContent=translateMenu('Ask');
}
