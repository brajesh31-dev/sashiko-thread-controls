import {ITEMS} from './catalog.js';
const item=ITEMS.find(i=>i.slug===document.body.dataset.control);if(!item)throw Error('Unknown local control');
await import('./controls/'+item.slug+'/index.js');const form=document.querySelector('form'),e=document.createElement(item.slug);e.setAttribute('name','sample');document.querySelector('.workbench').append(e);
const render=()=>{const values={};for(const [key,value]of new FormData(form))values[key]=value;document.querySelector('#data').textContent=JSON.stringify({form:values,valid:form.checkValidity()},null,2)};
form.addEventListener('submit',ev=>ev.preventDefault());form.addEventListener('input',render);form.addEventListener('change',render);form.addEventListener('reset',()=>setTimeout(render,0));render();
