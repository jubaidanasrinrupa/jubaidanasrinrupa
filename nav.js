(function () {
  var pages = [
    ['index.html', 'Home', '<path d="M3 11l9-7 9 7M5 10v10h14V10"/>'],
    ['about.html', 'About', '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>'],
    ['gallery.html', 'Gallery', '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M4 18l5-6 4 4 3-3 4 5"/>'],
    ['contact.html', 'Contact', '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>']
  ];
  var here = location.pathname.split('/').pop().replace('.html', '') || 'index';

  var css = [
    '.fnav{position:fixed;left:12px;right:12px;max-width:1056px;margin:0 auto;top:calc(10px + env(safe-area-inset-top,0px));z-index:50;display:flex;align-items:center;justify-content:space-between;height:62px;padding:0 14px 0 20px;border-radius:40px;background:rgba(43,32,18,.94);border:1px solid rgba(217,164,65,.45);box-shadow:0 10px 30px rgba(74,60,36,.28)}',
    'body{padding-top:76px}',
    '.fnav-logo img{height:32px;width:auto}',
    '.fnav-links{display:flex;gap:6px}',
    '.fnav-links a{display:flex;align-items:center;gap:8px;padding:9px 17px;border-radius:30px;font-size:15px;font-weight:600;color:#F3E9D8;transition:background-color .25s ease,color .25s ease,transform .25s ease}',
    '.fnav-links a:hover{background:rgba(222,196,148,.18);transform:translateY(-1px)}',
    '.fnav-links a[aria-current]{background:#DEC494;color:#2B2012}',
    '.fnav-links svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
    '.fnav-btn{display:none}',
    '@media(max-width:760px){',
    'body{background-attachment:scroll}',
    '.fnav{flex-direction:row;padding:0 18px 0 10px}',
    '.fnav-btn{display:block;order:-1;position:relative;width:44px;height:44px;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '.fnav-btn span{position:absolute;left:11px;top:21px;width:22px;height:2px;border-radius:2px;background:#F3E9D8;transition:transform .3s ease,opacity .2s ease}',
    '.fnav-btn span:nth-child(1){transform:translateY(-7px)}',
    '.fnav-btn span:nth-child(3){transform:translateY(7px)}',
    '.fnav.open .fnav-btn span:nth-child(1){transform:rotate(45deg)}',
    '.fnav.open .fnav-btn span:nth-child(2){opacity:0}',
    '.fnav.open .fnav-btn span:nth-child(3){transform:rotate(-45deg)}',
    '.fnav-links{position:absolute;top:70px;left:0;width:min(240px,100%);flex-direction:column;padding:10px;border-radius:24px;background:rgba(43,32,18,.97);box-shadow:0 14px 34px rgba(74,60,36,.3);opacity:0;visibility:hidden;transform:translate3d(0,-10px,0) scale(.97);transform-origin:top left;transition:opacity .25s ease,transform .3s cubic-bezier(.2,.8,.2,1),visibility .3s}',
    '.fnav.open .fnav-links{opacity:1;visibility:visible;transform:none}',
    '.fnav-links a{padding:13px 16px}',
    '}'
  ];
  var style = document.createElement('style');
  style.textContent = css.join('');
  document.head.appendChild(style);

  var nav = document.createElement('nav');
  nav.className = 'fnav';
  nav.setAttribute('aria-label', 'Main');
  nav.innerHTML =
    '<a class="fnav-logo" href="index.html"><img src="logo.svg" alt="Rupa"></a>' +
    '<button class="fnav-btn" type="button" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>' +
    '<div class="fnav-links">' + pages.map(function (p) {
      var on = p[0] === here + '.html' ? ' aria-current="page"' : '';
      return '<a href="' + p[0] + '"' + on + '><svg viewBox="0 0 24 24">' + p[2] + '</svg>' + p[1] + '</a>';
    }).join('') + '</div>';
  document.body.appendChild(nav);

  var btn = nav.querySelector('.fnav-btn');
  function setOpen(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  }
  btn.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });

  /* old Google Sites links -> pages in this repo */
  document.querySelectorAll('a[href*="sites.google.com/view/jubaidajebu-rupa"]').forEach(function (a) {
    var m = a.getAttribute('href').match(/\/(about|gallery|contact)\b/);
    a.setAttribute('href', m ? m[1] + '.html' : 'index.html');
    a.removeAttribute('target');
  });
})();
