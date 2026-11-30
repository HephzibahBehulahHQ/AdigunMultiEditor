// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Android contact and scroll details.
const text=(field,x,y,size,fill,anchor='start')=>['text',{x,y,fill,'font-family':'Arial',
 'font-size':size,'text-anchor':anchor},{field}];
const path=(d,fill,stroke='none',opacity=1)=>['path',{d,fill,stroke,opacity}];
const contact=[
 ['rect',{width:150,height:166.25,fill:'Background color'}],
 ['rect',{width:150,height:85,fill:'Panel color'}],
 path('M103 0A45 45 0 1 1 47 0Z','Background color'),
 path('M0 105H25V108H150V166H0Z','Accent color'),
 ['rect',{x:1,y:109.5,width:148,height:55,fill:'Panel color'}],
 path('M1 137H149','none','#cccccc'),
 path('M45 55H105A35 35 0 0 1 45 55Z','Panel color'),
 ['rect',{y:65,width:150,height:20,fill:'#000000',opacity:.5}],
 path('M126.68 79.5A5.44 5.44 0 0 1 130.24 75.22A4.99 4.99 0 0 0 134.51 75.22A6.42 6.42 0 0 1 138.08 79.5Z','Background color'),
 ['ellipse',{cx:132.375,cy:70.95,rx:4.135,ry:4.13,fill:'Background color'}],
 path('M129.5 72H135.5A3.5 3.5 0 0 1 129.5 72Z','#666666','none',.8)
];
for(const y of [0,28]){
 const transform='translate(0 '+y+')';
 for(const [tag,attrs] of [path('M120 115V132','none','#cccccc'),
  path('M128 118H145L142 120V127H128Z','#666666'),
  path('M130 121H136M130 124H139','none','Panel color')])contact.push([tag,{...attrs,transform}]);
}
contact.push(text('Name',75,78,12,'Name color','middle'),
 text('Item 1',12,126,12,'Text color'),text('Item 2',12,154,12,'Text color'));
const anchors=[[0,.5],[1,.5]];
export const androidDetailFamily={
 slug:'android-details',name:'Android contact and scrolling',minScale:1,fitLongSide:true,
 rows:[
  ['quick-contact','Quick Contact','Android Quick Contact',null,null,150,165,anchors,
   [['Background color','#ffffff'],['Panel color','#f5f5f5'],['Accent color','#33b5e5'],['Name color','#ffffff'],
    ['Text color','#333333'],['Name','Name'],['Item 1','Item 1'],['Item 2','Item 2']],contact],
  ['scrollable-tab','Scrollable Tab','Android Scrollable Tab',null,null,185,15,anchors,
   [['Fill color','#444444'],['Text color','#ffffff'],['Tab 1','One'],['Tab 2','Tab Two'],['Tab 3','Tab']],
   [['rect',{width:185,height:15,fill:'Fill color'}],text('Tab 1',2,11.5,12,'Text color'),
    text('Tab 2',92.5,11.5,12,'Text color','middle'),text('Tab 3',183,11.5,12,'Text color','end')]],
  ['scrollbars','Scrollbars','Android Scrollbars',null,null,56,56,anchors,[['Fill color','#999999']],
   [['rect',{width:56,height:56,fill:'transparent'}],['rect',{x:51,width:5,height:49,fill:'Fill color'}],
    ['rect',{y:51,width:49,height:5,fill:'Fill color'}]]]
 ]
};
