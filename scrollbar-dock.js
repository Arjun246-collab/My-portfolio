/* Portfolio scroll dock - full height, transparent.
   Transparent, full-height, floats over the right edge and appears only while scrolling.
   Add before </body>:  <script src="scrollbars/scrollbar-dock.js" defer></script>
   Hide the section counter (01 /02): add  data-nocount.
   Fully transparent by default; add  data-blur  to the script tag for a frosted-glass background.
   The dock always spans the full height; its content automatically starts below any fixed
   header button at the top right (force a value with  data-top="76", in pixels).
   Optional: name a section with data-sb="My name". */

(function(){
  if(window.__sbRail)return;
  var me=document.currentScript||document.querySelector('script[src*="scrollbar-dock"]'),BLUR=!!(me&&me.hasAttribute('data-blur')),NOCOUNT=!!(me&&me.hasAttribute('data-nocount')),TOPSET=me&&me.hasAttribute('data-top'),TOP=Math.max(0,parseInt(me&&me.getAttribute('data-top'),10)||0);
  window.__sbRail=1;

  var W=56,HIDE_MS=1400,
      mq=matchMedia('(max-width:860px),(hover:none) and (pointer:coarse)'),
      rm=matchMedia('(prefers-reduced-motion:reduce)'),
      de=document.documentElement;

  var css=[
  ':root{--sbd-w:0px}',
  '.sbd{--sa:var(--blue,#c6a66b);--sb:var(--page,#fff);--sl:var(--hl,rgba(130,130,130,.35));--si:var(--ink,var(--text,#14120d));--sm:color-mix(in srgb,var(--si) 55%,transparent);',
  'position:fixed;right:0;top:0;bottom:0;z-index:9990;',
  'display:flex;flex-direction:column;align-items:center;gap:12px;',
  'width:'+W+'px;padding:18px 0;',
  'box-sizing:border-box;border-radius:0;',
  'background:transparent;pointer-events:none;',
  'opacity:0;translate:14px 0;',
  'transition:opacity .4s ease,translate .5s cubic-bezier(.2,.8,.2,1);',
  'user-select:none;-webkit-user-select:none}',
  '.sbd.on{opacity:1;translate:0 0}',
  '.sbd.nocount .sbd-c{display:none}',
  '.sbd.blur{background:color-mix(in srgb,var(--sb) 45%,transparent);-webkit-backdrop-filter:blur(22px) saturate(1.5);backdrop-filter:blur(22px) saturate(1.5);border-left:1px solid color-mix(in srgb,var(--sl) 70%,transparent)}',
  '.sbd.on .sbd-seg,.sbd.on .sbd-up{pointer-events:auto}',
  '.sbd[hidden]{display:none}',
  'html.sbd-on{scrollbar-width:none}html.sbd-on::-webkit-scrollbar{display:none}',
  '.sbd button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}',
  '.sbd-c{flex:none;display:flex;flex-direction:column;align-items:center;gap:2px;',
  'font:700 .82rem/1 system-ui,-apple-system,"Segoe UI",sans-serif;',
  'font-variant-numeric:tabular-nums;color:var(--si);text-shadow:0 0 8px var(--sb),0 0 3px var(--sb)}',
  '.sbd-c span{font-weight:600;font-size:.68rem;color:var(--sm)}',
  '.sbd-seg{flex:1;min-height:0;width:100%;display:flex;flex-direction:column;',
  'align-items:center;gap:4px;cursor:pointer;touch-action:none}',
  '.sbd-s{position:relative;flex:var(--w,1) 1 0;min-height:8px;width:100%;}',
  '.sbd-s::before,.sbd-s i{content:"";position:absolute;top:0;left:50%;width:4px;',
  'translate:-50% 0;border-radius:4px;transition:width .25s ease}',
  '.sbd-s::before{bottom:0;background:color-mix(in srgb,var(--si) 22%,transparent)}',
  '.sbd-s i{height:var(--f,0%);background:var(--sa)}',
  '.sbd-s:hover::before,.sbd-s:hover i,.sbd-s.cur::before,.sbd-s.cur i{width:6px}',
  '.sbd-s.cur::after{content:"";position:absolute;top:var(--f,0%);left:50%;',
  'width:10px;height:10px;translate:-50% 0;border-radius:50%;',
  'background:var(--sa);border:2px solid #fff;box-sizing:border-box;',
  'box-shadow:0 0 0 2px color-mix(in srgb,var(--sa) 22%,transparent)}',
  '.sbd.end .sbd-s.cur::after{opacity:0}',
  '.sbd-tip{position:absolute;right:calc(100% + 10px);top:50%;',
  'translate:6px -50%;display:flex;align-items:center;gap:8px;',
  'height:30px;padding:0 13px 0 11px;box-sizing:border-box;border-radius:99px;',
  'font:600 .74rem/1 system-ui,-apple-system,"Segoe UI",sans-serif;',
  'white-space:nowrap;color:var(--si);',
  'background:color-mix(in srgb,var(--sb) 92%,transparent);',
  'border:1px solid var(--sl);-webkit-backdrop-filter:blur(14px);',
  'backdrop-filter:blur(14px);box-shadow:0 12px 26px -14px rgba(0,0,0,.45);',
  'opacity:0;pointer-events:none;',
  'transition:opacity .2s,translate .28s cubic-bezier(.2,.8,.2,1)}',
  '.sbd-tip b{font-size:.66rem;font-weight:700;letter-spacing:.06em;',
  'color:var(--sa);font-variant-numeric:tabular-nums}',
  '.sbd-s:hover .sbd-tip{opacity:1;translate:0 -50%}',
  '.sbd-p{flex:none;text-align:center;',
  'font:700 .78rem/1 system-ui,-apple-system,"Segoe UI",sans-serif;',
  'font-variant-numeric:tabular-nums;color:var(--si)}',
  '.sbd-up{flex:none;width:30px;height:30px;border-radius:50%;',
  'display:grid;place-items:center;color:var(--sm);',
  'transition:color .2s,background-color .2s,opacity .3s,scale .2s}',
  '.sbd-up svg{width:15px;height:15px;fill:none;stroke:currentColor;',
  'stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
  '.sbd-up:hover{color:var(--sa);background:color-mix(in srgb,var(--sa) 14%,transparent);scale:1.08}',
  '.sbd-up[disabled]{opacity:.3;pointer-events:none}',
  '.sbd button:focus-visible{outline:2px solid var(--sa);outline-offset:2px;border-radius:6px}',
  '@media print{.sbd{display:none}}',
  '@media (prefers-reduced-motion:reduce){.sbd,.sbd *{transition-duration:.01ms!important}}'
  ].join('');

  var st=document.createElement('style');
  st.textContent=css;
  document.head.appendChild(st);

  var dock=document.createElement('nav');
  dock.className='sbd';
  dock.hidden=true;
  if(BLUR)dock.classList.add('blur');
  if(NOCOUNT)dock.classList.add('nocount');
  if(TOPSET)dock.style.paddingTop=TOP+'px';
  dock.setAttribute('aria-label','Page progress and sections');

  dock.innerHTML=
    '<div class="sbd-c"><b>1</b><span>/1</span></div>'+
    '<div class="sbd-seg"></div>'+
    '<div class="sbd-p">0%</div>'+
    '<button type="button" class="sbd-up" aria-label="Back to top" disabled>'+
    '<svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg>'+
    '</button>';

  document.body.appendChild(dock);

  var seg=dock.querySelector('.sbd-seg'),
      cn=dock.querySelector('.sbd-c'),
      pp=dock.querySelector('.sbd-p'),
      up=dock.querySelector('.sbd-up'),
      secs=[],max=0,drag=false,moved=false,
      sy=0,raf=0;

  function esc(s){
    return String(s).replace(/[&<>"]/g,function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]
    });
  }

  function pad(n){return n<10?'0'+n:''+n}

  function collect(){
    var list=[].slice.call(
      document.querySelectorAll('[data-sb],main > section,body > section,section[id],article[id]')
    ),out=[],seen=[];

    list.forEach(function(el){
      if(seen.indexOf(el)>-1||el.offsetHeight<80)return;
      seen.push(el);

      var h=el.querySelector('h1,h2,h3'),
          n=el.getAttribute('data-sb')||
            el.getAttribute('aria-label')||
            (h&&h.textContent.trim())||
            el.id||'';

      n=n.replace(/\s+/g,' ').trim();
      if(!n)return;

      out.push({el:el,name:n.slice(0,30)});
    });

    out=out.filter(function(a){
      return !out.some(function(b){
        return b!==a&&b.el.contains(a.el)
      });
    });

    return out.slice(0,12);
  }

  function build(){
    max=de.scrollHeight-innerHeight;

    var on=!mq.matches&&max>200;
    dock.hidden=!on;
    de.classList.toggle('sbd-on',on);

    if(!on)return;

    if(!TOPSET){
      /* start below any fixed header control that would sit under the dock */
      var left=innerWidth-W-4,bot=0,cx=0;
      [].forEach.call(document.body.querySelectorAll('*'),function(el){
        if(dock.contains(el)||el===dock)return;
        var r=el.getBoundingClientRect();
        if(r.width<2||r.height<2||r.bottom<=0||r.top>160||r.right<=left||r.width>300||r.height>200)return;
        for(var n=el;n&&n!==document.body;n=n.parentElement){
          if(getComputedStyle(n).position==='fixed'){
            if(getComputedStyle(el).visibility!=='hidden'&&r.bottom>=bot){bot=r.bottom;cx=r.left+r.width/2}
            return;
          }
        }
      });
      /* line the bar up directly under that control */
      dock.style.right=(bot&&cx?Math.max(0,Math.round(innerWidth-cx-W/2)):0)+'px';
      dock.style.paddingTop=(bot?Math.ceil(bot+10):18)+'px';
    }

    secs=collect().map(function(s){
      s.S=Math.max(0,Math.min(
        max,
        s.el.getBoundingClientRect().top+scrollY-innerHeight*.35
      ));
      return s;
    })
    .sort(function(a,b){return a.S-b.S})
    .reduce(function(o,s){
      if(!o.length||s.S-o[o.length-1].S>max*.025)o.push(s);
      return o;
    },[]);

    if(!secs.length)
      secs=[{el:document.body,name:'Page',S:0}];

    secs[0].S=0;

    secs.forEach(function(s,i){
      s.E=i<secs.length-1?secs[i+1].S:max;
      s.span=Math.max(1,s.E-s.S);
    });

    seg.innerHTML=secs.map(function(s,i){
      return '<div class="sbd-s" data-i="'+i+'" style="--w:'+s.span.toFixed(0)+'" role="button" tabindex="0" aria-label="Go to '+esc(s.name)+'">'+
        '<i></i><span class="sbd-tip"><b>'+pad(i+1)+'</b>'+esc(s.name)+'</span></div>';
    }).join('');

    update();
  }

  function update(){
    raf=0;
    if(dock.hidden)return;

    var p=max>0?Math.max(0,Math.min(1,scrollY/max)):0,
        cur=0,segs=seg.children;

    secs.forEach(function(s,i){
      if(scrollY>=s.S-1)cur=i;

      var f=Math.max(0,Math.min(1,(scrollY-s.S)/s.span));

      segs[i].style.setProperty('--f',(f*100).toFixed(2)+'%');
    });

    [].forEach.call(segs,function(b,i){
      b.classList.toggle('cur',i===cur);
    });

    cn.innerHTML='<b>'+pad(cur+1)+'</b><span>/'+pad(secs.length)+'</span>';
    pp.textContent=Math.round(p*100)+'%';
    up.disabled=scrollY<40;

    dock.classList.toggle('end',max>0&&scrollY>=max-2);
  }

  var timer,inside=false;
  function show(){
    dock.classList.add('on');
    clearTimeout(timer);
    if(!drag&&!inside)
      timer=setTimeout(function(){dock.classList.remove('on')},HIDE_MS);
  }

  function scrubTo(y){
    var best=0,d=1e9,segs=seg.children;

    [].forEach.call(segs,function(b,i){
      var r=b.getBoundingClientRect(),
          dd=y<r.top?r.top-y:y>r.bottom?y-r.bottom:0;

      if(dd<d){d=dd;best=i}
    });

    var r=segs[best].getBoundingClientRect(),
        f=Math.max(0,Math.min(1,(y-r.top)/Math.max(1,r.height))),
        s=secs[best];

    scrollTo({top:s.S+f*s.span,behavior:'auto'});
  }

  addEventListener('scroll',function(){
    if(dock.hidden)return;
    if(!raf)raf=requestAnimationFrame(update);
    show();
  },{passive:true});

  addEventListener('resize',build);
  addEventListener('load',build);

  if(window.ResizeObserver){
    var t;
    new ResizeObserver(function(){
      clearTimeout(t);
      t=setTimeout(build,150);
    }).observe(document.body);
  }

  if(mq.addEventListener)
    mq.addEventListener('change',build);

  dock.addEventListener('pointerenter',function(){inside=true;clearTimeout(timer)});
  dock.addEventListener('pointerleave',function(){inside=false;show()});
  dock.addEventListener('focusin',function(){inside=true;clearTimeout(timer);dock.classList.add('on')});
  dock.addEventListener('focusout',function(){inside=false;show()});

  up.addEventListener('click',function(){
    scrollTo({
      top:0,
      behavior:rm.matches?'auto':'smooth'
    });
  });

  seg.addEventListener('pointerdown',function(e){
    drag=true;
    moved=false;
    sy=e.clientY;
    seg.setPointerCapture(e.pointerId);
    e.preventDefault();
  });

  seg.addEventListener('pointermove',function(e){
    if(!drag)return;
    if(!moved&&Math.abs(e.clientY-sy)>4)moved=true;
    if(moved)scrubTo(e.clientY);
  });

  function end(e){
    if(!drag)return;

    drag=false;

    try{
      seg.releasePointerCapture(e.pointerId);
    }catch(x){}

    if(!moved){
      var b=document.elementFromPoint(e.clientX,e.clientY),
          s=b&&b.closest&&b.closest('.sbd-s');

      if(s){
        var o=secs[+s.dataset.i];

        if(o&&o.el.scrollIntoView)
          o.el.scrollIntoView({
            behavior:rm.matches?'auto':'smooth',
            block:'start'
          });
      }
    }
    show();
  }

  seg.addEventListener('pointerup',end);
  seg.addEventListener('pointercancel',end);

  seg.addEventListener('keydown',function(e){
    var s=e.target.closest&&e.target.closest('.sbd-s');

    if(!s||(e.key!=='Enter'&&e.key!==' '))return;

    var o=secs[+s.dataset.i];

    if(o)
      o.el.scrollIntoView({
        behavior:rm.matches?'auto':'smooth',
        block:'start'
      });

    e.preventDefault();
  });

  build();
})();