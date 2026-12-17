// makes the embedded pages fill the window on lescieur.xyz (computers; phones and tablets keep their Readymag layout)
(function(){
  var h=document.documentElement,K='iframe[src*="cathlescieur.github.io/portfolio"]';
  function set(e,o){for(var k in o)if(e.style.getPropertyValue(k)!==o[k])e.style.setProperty(k,o[k],'important')}
  var full={position:'absolute',top:'0px',left:'0px',width:'100%',height:'100%',margin:'0px',transform:'none'};
  function fit(){
    if(/ (ismobile|istablet|isphone|isipad) /.test(' '+h.className+' '))return;
    var w=h.clientWidth,s=Math.max(1,Math.min(1.4,w/1024));
    [].forEach.call(document.querySelectorAll(K),function(i){
      var b=i.parentElement,r=i.closest('.rmwidget');if(!r||b===r)return;
      var c=i.closest('.page-content-container'),n=i.closest('.content-bounds'),v=i.closest('.content-scroll-wrapper');
      set(i,{width:'100%',height:'100%',border:'0px',display:'block'});
      set(b,{width:'100%',height:'100%',zoom:String(s)});
      set(r,full);
      if(c){set(c,full);set(c,{zoom:'1'})}
      if(n)set(n,full);
      if(v)set(v,{overflow:'hidden'});
    });
  }
  fit();addEventListener('resize',fit);addEventListener('load',fit);setInterval(fit,250);
})();
