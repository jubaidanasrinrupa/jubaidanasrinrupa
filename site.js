['contextmenu','dragstart'].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()})});
document.addEventListener('keydown',function(e){var k=(e.key||'').toLowerCase();if(k==='f12'||((e.ctrlKey||e.metaKey)&&'sucp'.indexOf(k)>-1&&k.length===1)||(e.ctrlKey&&e.shiftKey&&(k==='i'||k==='j')))e.preventDefault()});
var f=[].slice.call(document.querySelectorAll('.masonry img')),b=document.querySelector('.lb');
if(b){var m=b.querySelector('img'),n=0,show=function(i){n=(i+f.length)%f.length;m.src=f[n].src;b.classList.add('open')},q=function(s){return b.querySelector(s)};
f.forEach(function(x,i){x.parentNode.onclick=function(){show(i)}});q('.x').onclick=function(){b.classList.remove('open')};q('.prev').onclick=function(){show(n-1)};q('.next').onclick=function(){show(n+1)};
b.onclick=function(e){if(e.target===b)b.classList.remove('open')};
document.addEventListener('keydown',function(e){if(!b.classList.contains('open'))return;if(e.key==='Escape')b.classList.remove('open');if(e.key==='ArrowLeft')show(n-1);if(e.key==='ArrowRight')show(n+1)})}