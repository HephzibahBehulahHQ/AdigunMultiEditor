import test from 'node:test';
import assert from 'node:assert/strict';
import {nativeLesson,nativeLessonRoute} from '../native-lesson.mjs';
import {normalizeCircuit,pin,pinOffsets,geometry} from '../circuit.mjs';
import {solveDC} from '../simulation.mjs';
test('editable landing example retains native20px terminals and genuine DC response',()=>{
 const doc=structuredClone(nativeLesson.pages[0]);normalizeCircuit(doc);
 assert.equal(nativeLessonRoute.startsWith('#studio?circuit='),true);
 assert.deepEqual(JSON.parse(decodeURIComponent(nativeLessonRoute.split('circuit=')[1])),nativeLesson);
 for(const part of doc.parts){assert.equal(Math.abs(part.x%20),0);assert.equal(Math.abs(part.y%20),0);for(let i=0;i<pinOffsets(part).length;i++){const p=pin(part,i);assert.equal(Math.abs(p.x%20),0);assert.equal(Math.abs(p.y%20),0)}}
 for(const wire of doc.wires){const points=geometry(doc,wire);assert.deepEqual(points[0],pin(doc.parts.find(p=>p.id===wire.a.part),wire.a.pin));assert.deepEqual(points.at(-1),pin(doc.parts.find(p=>p.id===wire.b.part),wire.b.pin))}
 assert.equal(Math.abs(solveDC(doc).find(r=>r.id==='lesson-R1').currentA),.05);
 doc.parts.find(p=>p.id==='lesson-R1').value='200 Ω';
 assert.equal(Math.abs(solveDC(doc).find(r=>r.id==='lesson-R1').currentA),.025);
 assert.equal(nativeLesson.pages[0].parts.find(p=>p.id==='lesson-R1').value,'100 Ω','source example stays unchanged');
});
