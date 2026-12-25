/* small machines: optional behaviour. Call SmallMachines.init(element) after adding markup. */
(function(){
  function init(root){
    root=root||document;
    root.querySelectorAll('.sm-knob input,.sm-fader input').forEach(function(i){
      var box=i.closest('.sm-knob,.sm-fader'),out=box.querySelector('output');
      function set(){var p=(i.value-i.min)/((i.max||100)-i.min)*100;box.style.setProperty('--v',p);if(out)out.textContent=i.value+(i.dataset.unit||'')}
      i.addEventListener('input',set);set();
    });
    root.querySelectorAll('.sm-steps button,.sm-key[aria-pressed]').forEach(function(b){
      b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')});
    });
    root.querySelectorAll('.sm-select').forEach(function(s){
      s.addEventListener('click',function(e){var b=e.target.closest('button');if(b)[].forEach.call(s.children,function(x){x.setAttribute('aria-pressed',x===b)})});
    });
  }
  window.SmallMachines={init:init};
})();
