(function(){var t=document.querySelector('.menu-btn'),m=document.getElementById('menu');if(!t||!m)return;
function set(o){m.classList.toggle('open',o);t.setAttribute('aria-expanded',o)}
t.onclick=function(){set(!m.classList.contains('open'))};
document.addEventListener('click',function(e){if(!e.target.closest('.top-nav')||e.target.closest('#menu a'))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
})();
['contextmenu','dragstart'].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()})});
document.addEventListener('selectstart',function(e){if(e.target.tagName==='IMG')e.preventDefault()});
document.addEventListener('keydown',function(e){var k=e.key?e.key.toLowerCase():'';if(e.key==='F12'||(e.ctrlKey&&'sucp'.split('').indexOf(k)>-1)||(e.metaKey&&['s','c','p'].indexOf(k)>-1)||(e.ctrlKey&&e.shiftKey&&['i','j','c'].indexOf(k)>-1))e.preventDefault()});
(function(){var f=document.querySelectorAll('.masonry-grid figure'),b=document.querySelector('.lightbox');if(!f.length||!b)return;
var im=b.querySelector('img'),n=0,x=null;
function show(i){n=(i+f.length)%f.length;im.src=f[n].querySelector('img').getAttribute('src').replace(/w_\d+/,'w_1600')}
function close(){b.classList.remove('open');document.body.style.overflow=''}
f.forEach(function(el,i){el.addEventListener('click',function(){show(i);b.classList.add('open');document.body.style.overflow='hidden'})});
b.querySelector('.lightbox-close').onclick=close;
b.querySelector('.lightbox-prev').onclick=function(){show(n-1)};
b.querySelector('.lightbox-next').onclick=function(){show(n+1)};
b.addEventListener('click',function(e){if(e.target===b)close()});
b.addEventListener('touchstart',function(e){x=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
b.addEventListener('touchend',function(e){if(x===null)return;var d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)show(n+(d<0?1:-1));x=null},{passive:true});
document.addEventListener('keydown',function(e){if(!b.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(n-1);if(e.key==='ArrowRight')show(n+1)});
})();
