import assert from 'node:assert/strict';
import test from 'node:test';
import {parts,pin,pinOffsets,sourceParts} from '../circuit.mjs';

const orientations=[
  {r:0,fx:1,fy:1},
  {r:90,fx:1,fy:1},
  {r:180,fx:-1,fy:1},
  {r:270,fx:1,fy:-1}
];
const builtInElectrical=new Set(['R','C','L','D','V','I']);

test('catalog terminals are distinct and grid-aligned after rotation and mirroring',()=>{
  for(const type of Object.keys(parts)){
    const offsets=pinOffsets({type});
    for(const orientation of orientations){
      const part={type,x:120,y:-60,...orientation};
      const positions=new Set();
      for(let index=0;index<offsets.length;index++){
        const {x,y}=pin(part,index);
        assert.ok(x%20===0&&y%20===0,`${type} terminal ${index+1} is off the engineering grid`);
        positions.add(x+','+y);
      }
      assert.equal(positions.size,offsets.length,`${type} has overlapping terminals`);
    }
  }
});

test('two-terminal electrical symbols span 96–120 px at 100%',()=>{
  for(const type of Object.keys(parts)){
    const source=sourceParts[type];
    if(!builtInElectrical.has(type)&&!/electr/i.test(source?.discipline??''))continue;
    const offsets=pinOffsets({type});
    if(offsets.length!==2)continue;
    const [[ax,ay],[bx,by]]=offsets;
    const span=Math.hypot(ax-bx,ay-by);
    assert.ok(span>=96&&span<=120,`${type} has a ${span} px terminal span`);
  }
});

test('physical catalog pins have unique source terminal IDs',()=>{
  for(const [type,source] of Object.entries(sourceParts)){
    const count=pinOffsets({type}).length;
    if(source.logical||!count)continue;
    assert.equal(source.terminals?.length,count,type+' terminal definitions');
    const ids=source.terminals.map(terminal=>terminal.id);
    assert.ok(ids.every(id=>typeof id==='string'&&id.trim()),type+' terminal IDs');
    assert.equal(new Set(ids).size,count,type+' unique terminal IDs');
  }
});
