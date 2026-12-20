// Restore only existing public appearance preferences before asynchronous landing setup.
// This module mounts no controls and subscribes to no private/native workspace events.
let language='en',theme='Dark';
try{language=localStorage.getItem('adigun-multi-editor:language')||'en';theme=localStorage.getItem('adigun-multi-editor:theme')||'Dark';}catch{}
document.documentElement.lang=['en','de','yo','pcm'].includes(language)?language:'en';
const light=theme==='Light'||theme==='Automatic'&&typeof matchMedia==='function'&&matchMedia('(prefers-color-scheme:light)').matches;
document.documentElement.dataset.hbTheme=light?'light':'dark';
