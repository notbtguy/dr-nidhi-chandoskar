(function(){
  var btn = document.getElementById('menubtn');
  var panel = document.getElementById('menupanel');
  if(!btn || !panel) return;
  function set(open){
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    panel.hidden = !open;
    document.documentElement.classList.toggle('menuopen', open);
  }
  btn.addEventListener('click', function(e){
    e.preventDefault();
    set(panel.hidden);
  });
  panel.addEventListener('click', function(e){
    if(e.target.closest('a') || e.target.closest('.menuclose')) set(false);
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' || e.keyCode === 27) set(false);
  });
  window.addEventListener('resize', function(){
    if(window.innerWidth > 700) set(false);
  });
})();
