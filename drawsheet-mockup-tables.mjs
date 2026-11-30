// DrawSheet 986aa7e70908670d5ef85be11cba886088572b41 · Mockup Misc revision and status layouts.
const revisionFields=[['Title','REVISION HISTORY'],['Revision heading','REV'],['Date heading','DATE'],
  ['Description heading','DESCRIPTION'],['Revision','A'],['Date','10/23/2014'],['Description','Design modified']];
const statusFields=[['Status','Status text'],['Text 2','Text 2'],['Text 3','Text 3']];
const rect=(width,height)=>['rect',{width,height,fill:'Fill color',stroke:'Line color'}];
const caption=(field,x,y,size,anchor='middle')=>['text',{x,y,'font-size':size,fill:'Text color',
  'dominant-baseline':'central','text-anchor':anchor},{field}];
const revision=[
  rect(400,75),['path',{d:'M0 25H400M0 50H400M50 25V75M200 25V75',fill:'none',stroke:'Line color'}],
  caption('Title',200,12.5,17),
  ...revisionFields.slice(1).map(([field],i)=>caption(field,[25,125,300][i%3],i<3?37.5:62.5,17))
];
const status=[
  rect(500,30),
  ...[['Status',5,195],['Text 2',205,100],['Text 3',310,115]].flatMap(([field,x,width])=>[
    ['rect',{x,y:5,width,height:20,rx:5,fill:'Cell color'}],caption(field,x+5,15,12,'start')
  ]),
  ['circle',{cx:485,cy:15,r:10,fill:'none',stroke:'Indicator color'}],
  ['path',{d:'M445 25H465',fill:'none',stroke:'Indicator color'}]
];
const fields=line=>[['Fill color','#ffffff'],['Line color',line],['Text color','#666666']];
const anchors=[[0,.5],[1,.5]];
export const mockupTableFamily={
  slug:'misc',name:'Miscellaneous',fitLongSide:true,minScale:1,
  rows:[
    ['revision-table','Revision Table','mockup revision history table',null,null,400,75,anchors,
      [...fields('#666666'),...revisionFields],revision],
    ['status-bar','Status Bar','mockup status bar',null,null,500,30,anchors,
      [...fields('#999999'),['Cell color','#ddeeff'],['Indicator color','#008cff'],...statusFields],status]
  ]
};
