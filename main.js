(function(){
  var form=document.querySelector('form.cform');
  if(!form){return;}
  var status=document.getElementById('form-status');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    if(!form.checkValidity()){form.reportValidity();return;}
    var name=(form.elements['name'].value||'').trim();
    status.textContent='';
    var p=document.createElement('p');
    p.style.margin='0';
    p.appendChild(document.createTextNode('Thank you'+(name?', '+name:'')+'. To arrange your personal consultation, please call '));
    var tel=document.createElement('a');tel.href='tel:+441902844177';tel.textContent='01902 844177';
    p.appendChild(tel);
    p.appendChild(document.createTextNode(' or email '));
    var mail=document.createElement('a');mail.href='mailto:enquiries@stallardwealth.co.uk';mail.textContent='enquiries@stallardwealth.co.uk';
    p.appendChild(mail);
    p.appendChild(document.createTextNode('. We are available 9am to 5pm, Monday to Friday.'));
    status.appendChild(p);
    status.classList.add('show');
    status.setAttribute('tabindex','-1');
    status.focus();
  });
})();

/* Testimonials turntable (lazy susan) */
(function(){
  var root=document.querySelector('[data-susan]');
  if(!root){return;}
  var ring=root.querySelector('.quote-row');
  var controls=root.querySelector('.susan-controls');
  if(!ring||!controls){return;}
  var cards=[].slice.call(ring.querySelectorAll('.qcard'));
  var n=cards.length;
  var supports3d=window.CSS&&CSS.supports&&CSS.supports('transform-style','preserve-3d');
  if(n<2||!supports3d){return;}

  var prevB=root.querySelector('[data-susan-prev]');
  var nextB=root.querySelector('[data-susan-next]');
  var playB=root.querySelector('[data-susan-play]');
  var dotsWrap=root.querySelector('.susan-dots');
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var angle=360/n, radius=0, step=0, timer=null, playing=!reduce, held=false, DELAY=5500;
  var dots=[];

  root.classList.add('is-susan');
  root.setAttribute('role','region');
  root.setAttribute('aria-roledescription','carousel');
  root.setAttribute('aria-label','Client testimonials');
  ring.setAttribute('aria-label','Client testimonials, use the left and right arrow keys to turn');
  controls.hidden=false;

  cards.forEach(function(c,i){
    c.setAttribute('role','group');
    c.setAttribute('aria-roledescription','slide');
    c.setAttribute('aria-label',(i+1)+' of '+n);
    var d=document.createElement('button');
    d.type='button';
    d.className='susan-dot';
    d.setAttribute('aria-label','Show testimonial '+(i+1));
    d.addEventListener('click',function(){goTo(i);restart();});
    dotsWrap.appendChild(d);
    dots.push(d);
  });

  function active(){return ((step%n)+n)%n;}

  function render(){
    ring.style.transform='translateZ('+(-radius)+'px) rotateY('+(-step*angle)+'deg)';
    var a=active();
    cards.forEach(function(c,i){
      var on=i===a;
      c.classList.toggle('is-front',on);
      c.setAttribute('aria-hidden',on?'false':'true');
      dots[i].setAttribute('aria-current',on?'true':'false');
    });
  }

  function layout(){
    root.style.removeProperty('--ch');
    var w=cards[0].offsetWidth||320;
    var h=0;
    cards.forEach(function(c){h=Math.max(h,c.offsetHeight);});
    root.style.setProperty('--ch',h+'px');
    radius=Math.round(w/(2*Math.tan(Math.PI/n))*1.12);
    cards.forEach(function(c,i){
      c.style.transform='rotateY('+(i*angle)+'deg) translateZ('+radius+'px)';
    });
    render();
  }

  function go(delta){step+=delta;render();}
  function goTo(i){
    var diff=((i-active())%n+n)%n;
    if(diff>n/2){diff-=n;}
    go(diff);
  }

  function stop(){if(timer){clearInterval(timer);timer=null;}}
  function start(){
    stop();
    if(playing&&!held&&!document.hidden){timer=setInterval(function(){go(1);},DELAY);}
  }
  function restart(){start();}

  function syncPlay(){
    playB.classList.toggle('is-paused',!playing);
    playB.setAttribute('aria-label',playing?'Pause testimonials':'Play testimonials');
    ring.setAttribute('aria-live',playing?'off':'polite');
  }

  prevB.addEventListener('click',function(){go(-1);restart();});
  nextB.addEventListener('click',function(){go(1);restart();});
  playB.addEventListener('click',function(){playing=!playing;syncPlay();start();});

  ring.addEventListener('keydown',function(e){
    if(e.key==='ArrowLeft'){e.preventDefault();go(-1);}
    else if(e.key==='ArrowRight'){e.preventDefault();go(1);}
  });

  root.addEventListener('mouseenter',function(){held=true;stop();});
  root.addEventListener('mouseleave',function(){held=root.contains(document.activeElement);start();});
  root.addEventListener('focusin',function(){held=true;stop();});
  root.addEventListener('focusout',function(e){
    if(!e.relatedTarget||!root.contains(e.relatedTarget)){held=root.matches(':hover');start();}
  });
  document.addEventListener('visibilitychange',start);

  var rt=null;
  window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(layout,150);});
  window.addEventListener('load',layout);

  layout();
  syncPlay();
  start();
})();
