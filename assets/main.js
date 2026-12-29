
document.addEventListener('DOMContentLoaded',function(){
 var b=document.querySelector('.burger'),m=document.querySelector('.menu');
 if(b&&m)b.addEventListener('click',function(){m.classList.toggle('open')});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.12});
 document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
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
