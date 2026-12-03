document.querySelectorAll('.year').forEach(el=>el.textContent=new Date().getFullYear());
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
const form=document.getElementById('contactForm');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Tea boy enquiry from '+d.get('name'));const body=encodeURIComponent('Name: '+d.get('name')+'\nPhone: '+d.get('phone')+'\nEmail: '+d.get('email')+'\n\nMessage: '+d.get('message'));window.location.href='mailto:YOUR-EMAIL@example.com?subject='+subject+'&body='+body;});}
