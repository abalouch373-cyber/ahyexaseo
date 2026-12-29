document.addEventListener('DOMContentLoaded',function(){
 var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 var b=document.querySelector('.burger'),m=document.querySelector('.menu');
 if(b&&m)b.addEventListener('click',function(){m.classList.toggle('open')});

 /* ---- inject scroll progress bar + infinite marquee loop ---- */
 var progress=document.createElement('div');
 progress.className='scroll-progress';progress.setAttribute('aria-hidden','true');
 document.body.appendChild(progress);
 var hero=document.querySelector('.hero,.page-hero');
 if(hero&&!document.querySelector('.marquee')){
  var words='ON-PAGE SEO • TECHNICAL SEO • MANUAL AUDITS • BLOGGING • RANK HIGHER • GROW FASTER • ';
  var mq=document.createElement('div');mq.className='marquee';mq.setAttribute('aria-hidden','true');
  mq.innerHTML='<div class="marquee-track"><span>'+words.repeat(3)+'</span><span>'+words.repeat(3)+'</span></div>';
  hero.parentNode.insertBefore(mq,hero.nextSibling);
 }

 if(!reduced){
  document.documentElement.classList.add('js-motion');

  /* ---- scroll-reveal LOOP: animates in AND out, up and down scroll ---- */
  document.querySelectorAll('.cards,.steps,.checks,.stat-grid').forEach(function(group){
   Array.prototype.forEach.call(group.children,function(el,i){el.style.setProperty('--d',(i*0.12)+'s')});
  });
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
   e.target.classList.toggle('in',e.isIntersecting);
  })},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});

  /* ---- animated counters, replay every time they enter view ---- */
  var counters=[];
  document.querySelectorAll('.trust b,.stat b').forEach(function(el){
   var match=el.textContent.trim().match(/^(\d+)(%?)$/);
   if(match)counters.push({el:el,end:parseInt(match[1],10),suffix:match[2]});
  });
  var cio=new IntersectionObserver(function(es){es.forEach(function(e){
   if(!e.isIntersecting)return;
   var c=counters.filter(function(x){return x.el===e.target})[0];if(!c)return;
   var start=null;
   function step(ts){if(!start)start=ts;var p=Math.min((ts-start)/1200,1);
    c.el.textContent=Math.round(c.end*(1-Math.pow(1-p,3)))+c.suffix;
    if(p<1)requestAnimationFrame(step)}
   requestAnimationFrame(step);
  })},{threshold:.5});
  counters.forEach(function(c){cio.observe(c.el)});

  /* ---- cinematic scroll engine: hero zoom, parallax, progress ---- */
  var dash=document.querySelector('.dash');
  var heroCopy=document.querySelector('.hero-grid > div:first-child');
  var pageTitle=document.querySelector('.page-hero h1');
  var parallaxEls=document.querySelectorAll('.split img,.cta h2,.sec-head h2');
  var ticking=false;
  function onScroll(){
   var y=window.scrollY||window.pageYOffset;
   var max=document.documentElement.scrollHeight-window.innerHeight;
   progress.style.transform='scaleX('+(max>0?Math.min(y/max,1):0)+')';
   if(hero){
    var r=hero.getBoundingClientRect();
    var span=Math.max(hero.offsetHeight-window.innerHeight,1);
    var p=Math.min(Math.max(-r.top/span,0),1); /* 0 → 1 through pinned hero */
    hero.style.setProperty('--zoom',p.toFixed(4));
    if(dash)dash.style.setProperty('--zoom',p.toFixed(4));
    if(heroCopy)heroCopy.style.setProperty('--zoom',p.toFixed(4));
    if(pageTitle)pageTitle.style.setProperty('--zoom',Math.min(Math.max(-r.top/420,0),1).toFixed(4));
   }
   parallaxEls.forEach(function(el){
    var rect=el.getBoundingClientRect();
    var off=(rect.top+rect.height/2-window.innerHeight/2)/window.innerHeight;
    el.style.setProperty('--par',(off*-26).toFixed(1)+'px');
   });
   ticking=false;
  }
  window.addEventListener('scroll',function(){
   if(!ticking){ticking=true;requestAnimationFrame(onScroll)}
  },{passive:true});
  window.addEventListener('resize',onScroll,{passive:true});
  onScroll();

  /* ---- hover tilt on cards (desktop pointers only) ---- */
  if(window.matchMedia('(hover:hover) and (pointer:fine)').matches){
   document.querySelectorAll('.card,.step,.dash').forEach(function(el){
    el.addEventListener('mousemove',function(ev){
     var r=el.getBoundingClientRect();
     var rx=((ev.clientY-r.top)/r.height-.5)*-7;
     var ry=((ev.clientX-r.left)/r.width-.5)*9;
     el.style.setProperty('--rx',rx.toFixed(2)+'deg');
     el.style.setProperty('--ry',ry.toFixed(2)+'deg');
    });
    el.addEventListener('mouseleave',function(){
     el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg');
    });
   });
  }
 }

 /* ---- contact order form (unchanged) ---- */
 var f=document.getElementById('orderForm');
 if(f)f.addEventListener('submit',function(ev){ev.preventDefault();
  var d=new FormData(f);
  var brief='AhyexaSEO — New Order\n\nName: '+d.get('name')+'\nEmail: '+d.get('email')+'\nWebsite: '+d.get('website')+'\nService: '+d.get('service')+'\n\nProject details:\n'+d.get('details');
  var out=document.getElementById('briefOut');
  out.style.display='block';out.value=brief;out.select();
  document.getElementById('briefNote').textContent='Your brief is ready below. Copy it and send it to AhyexaSEO, or use the email button.';
  var mail=document.getElementById('mailBtn');
  mail.href='mailto:?subject='+encodeURIComponent('AhyexaSEO Order — '+d.get('service'))+'&body='+encodeURIComponent(brief);
  mail.style.display='inline-block';
 });
});
