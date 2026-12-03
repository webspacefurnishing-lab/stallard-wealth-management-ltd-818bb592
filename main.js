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
