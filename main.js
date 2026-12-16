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

/* Testimonials marquee: cards drift slowly sideways and loop back round */
(function(){
  var root=document.querySelector('[data-susan]');
  if(!root){return;}
  var stage=root.querySelector('.susan-stage');
  var ring=root.querySelector('.quote-row');
  var controls=root.querySelector('.susan-controls');
  if(!stage||!ring||!controls||!window.requestAnimationFrame){return;}
  var cards=[].slice.call(ring.querySelectorAll('.qcard'));
  var n=cards.length;
  if(n<2){return;}

  var prevB=root.querySelector('[data-susan-prev]');
  var nextB=root.querySelector('[data-susan-next]');
  var playB=root.querySelector('[data-susan-play]');
  var reduce=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var SPEED=34;
  var playing=!reduce, held=false, offset=0, target=null, setW=0, stepW=0, last=0, clones=[];

  root.classList.add('is-marquee');
  root.setAttribute('role','region');
  root.setAttribute('aria-roledescription','carousel');
  root.setAttribute('aria-label','Client testimonials');
  ring.removeAttribute('tabindex');
  ring.removeAttribute('aria-label');
  stage.setAttribute('tabindex','0');
  stage.setAttribute('aria-label','Client testimonials, use the left and right arrow keys to move');
  controls.hidden=false;

  cards.forEach(function(c,i){
    c.setAttribute('role','group');
    c.setAttribute('aria-roledescription','slide');
    c.setAttribute('aria-label',(i+1)+' of '+n);
  });

  function addSet(){
    cards.forEach(function(c){
      var k=c.cloneNode(true);
      k.classList.add('is-clone');
      k.setAttribute('aria-hidden','true');
      k.removeAttribute('role');
      k.removeAttribute('aria-roledescription');
      k.removeAttribute('aria-label');
      ring.appendChild(k);
      clones.push(k);
    });
  }

  function build(){
    clones.forEach(function(c){if(c.parentNode){c.parentNode.removeChild(c);}});
    clones=[];
    addSet();
    setW=clones[0].offsetLeft-cards[0].offsetLeft;
    stepW=cards[1].offsetLeft-cards[0].offsetLeft;
    var sets=1;
    while(setW>0&&sets*setW<stage.clientWidth&&sets<6){addSet();sets++;}
    wrap();
    paint();
  }

  function wrap(){
    if(setW<=0){return;}
    var w=((offset%setW)+setW)%setW;
    var d=w-offset;
    offset=w;
    if(target!==null){target+=d;}
  }

  function paint(){ring.style.transform='translate3d('+(-offset)+'px,0,0)';}

  function tick(t){
    var dt=last?Math.min((t-last)/1000,0.1):0;
    last=t;
    if(target!==null){
      if(reduce){offset=target;target=null;}
      else{
        var diff=target-offset;
        offset+=diff*Math.min(1,dt*5);
        if(Math.abs(target-offset)<0.5){offset=target;target=null;}
      }
    }else if(playing&&!held){
      offset+=SPEED*dt;
    }
    wrap();
    paint();
    window.requestAnimationFrame(tick);
  }

  function nudge(dir){
    if(stepW<=0){return;}
    var base=target!==null?target:offset;
    var idx=Math.round(base/stepW)+dir;
    target=idx*stepW;
  }

  function syncPlay(){
    playB.classList.toggle('is-paused',!playing);
    playB.setAttribute('aria-label',playing?'Pause testimonials':'Play testimonials');
  }

  prevB.addEventListener('click',function(){nudge(-1);});
  nextB.addEventListener('click',function(){nudge(1);});
  playB.addEventListener('click',function(){playing=!playing;syncPlay();});

  stage.addEventListener('keydown',function(e){
    if(e.key==='ArrowLeft'){e.preventDefault();nudge(-1);}
    else if(e.key==='ArrowRight'){e.preventDefault();nudge(1);}
  });

  root.addEventListener('mouseenter',function(){held=true;});
  root.addEventListener('mouseleave',function(){held=root.contains(document.activeElement);});
  root.addEventListener('focusin',function(){held=true;});
  root.addEventListener('focusout',function(e){
    if(!e.relatedTarget||!root.contains(e.relatedTarget)){held=root.matches(':hover');}
  });
  document.addEventListener('visibilitychange',function(){last=0;});

  var rt=null;
  window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(build,150);});
  window.addEventListener('load',build);

  build();
  syncPlay();
  window.requestAnimationFrame(tick);
})();
