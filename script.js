(function(){
  var g=document.getElementById('scan'),cap=g.querySelector('figcaption'),N=12;
  // soft blob pattern, like a highlighted region on a skin image
  for(var r=0;r<N;r++)for(var c=0;c<N;c++){
    var d=Math.hypot(r-5,c-6.5),o=Math.max(.12,1-d/6.5);
    var i=document.createElement('i');
    i.style.setProperty('--o',o.toFixed(2));
    i.style.setProperty('--d',((r/N)*2.6).toFixed(2)+'s');
    g.insertBefore(i,cap);
  }
})();
