(function(){
  var f=document.querySelector('.stage iframe');
  if(f){f.addEventListener('load',function(){f.style.opacity=1});}
  document.querySelectorAll('a[target="_blank"]').forEach(function(a){
    a.addEventListener('click',function(){ if(window.console) console.log('open',a.href); });
  });
})();
