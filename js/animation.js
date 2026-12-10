(() => {
'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const header=document.querySelector('header');
const update=()=>header?.classList.toggle('sol-scrolled',scrollY>24);
addEventListener('scroll',update,{passive:true});update();
if(reduced.matches||!Element.prototype.animate)return;
const ease='cubic-bezier(.2,.75,.2,1)';
function play(el,delay=0,offset=24){if(!el||reduced.matches)return;el.animate([{opacity:0,transform:`translateY(${offset}px)`},{opacity:1,transform:'none'}],{duration:650,delay,easing:ease,fill:'backwards'});}
function enter(){const hero=document.querySelector('.hero,.pagehero');if(hero){hero.querySelectorAll('.eyebrow,h1,.lead,.actions,.hero-art,.pagehero .wrap > p').forEach((el,i)=>play(el,Math.min(i*105,420),20));}}
function observe(){if(!('IntersectionObserver' in window))return;const targets=[...document.querySelectorAll('.section .eyebrow,.section h2,.section .card,.section .feature-img,.section figure,.section .org-poster,.section iframe,.cta .wrap')].filter(el=>!el.parentElement.closest('.card,figure'));const observer=new IntersectionObserver(entries=>{let i=0;for(const e of entries){if(!e.isIntersecting)continue;observer.unobserve(e.target);play(e.target,Math.min(i++*85,255));}},{threshold:.08});targets.forEach(el=>observer.observe(el));}
function start(){enter();observe();}
let show=false;try{show=!!document.querySelector('.hero')&&!sessionStorage.getItem('soltech-intro-v1');if(show)sessionStorage.setItem('soltech-intro-v1','1');}catch{show=!!document.querySelector('.hero');}
if(!show){start();return;}
const intro=document.createElement('div');intro.className='sol-intro';intro.setAttribute('role','dialog');intro.setAttribute('aria-modal','true');intro.setAttribute('aria-label','SOLTECH welcome');intro.innerHTML='<div class="intro-inner"><img class="intro-logo" src="images/official-logo.webp" alt="SOLTECH logo"><div class="intro-name">SOL<span class="gold">TECH</span></div><p class="intro-tag">Powering Today. Securing Tomorrow.</p><div class="intro-track" aria-hidden="true"></div></div><button type="button" class="intro-skip">Skip intro →</button>';
const prior=document.activeElement;const siblings=[...document.body.children].filter(el=>!el.inert);siblings.forEach(el=>el.inert=true);document.body.append(intro);const overflow=document.body.style.overflow;document.body.style.overflow='hidden';const skip=intro.querySelector('button');skip.focus({preventScroll:true});let closed=false;let timer;function finish(){if(closed)return;closed=true;clearTimeout(timer);intro.classList.add('leaving');siblings.forEach(el=>el.inert=false);document.body.style.overflow=overflow;intro.inert=true;if(prior&&prior!==document.body)prior.focus({preventScroll:true});else document.querySelector('.brand')?.focus({preventScroll:true});start();setTimeout(()=>intro.remove(),480);}skip.onclick=finish;intro.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();finish();}if(e.key==='Tab'){e.preventDefault();skip.focus();}});timer=setTimeout(finish,2100);reduced.addEventListener?.('change',e=>{if(e.matches)finish();});
})();
