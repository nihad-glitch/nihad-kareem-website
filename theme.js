// Dark mode: follows the phone's setting, with a button to choose.
(function(){
  var root=document.documentElement, saved=null;
  try{saved=localStorage.getItem("nk-theme");}catch(e){}
  var mq=window.matchMedia("(prefers-color-scheme: dark)");
  var dark=saved?saved==="dark":mq.matches;
  var css=document.createElement("style");
  css.textContent="html.nk-dark{color-scheme:dark;background:#0b1220}"+
    "html.nk-dark body{background:#0b1220!important;color:#e6eaf2}"+
    "html.nk-dark .dk-bg{background-color:#152036!important;background-image:none!important;border-color:#2a3852!important}"+
    "html.nk-dark .dk-text{color:#e6eaf2!important}"+
    "html.nk-dark .dk-link{color:#8fc0ff!important}"+
    "html.nk-dark .dk-muted{color:#9aa6bb!important}"+
    "html.nk-dark .cat-btn[aria-pressed=true]{background:#c9a052!important;border-color:#c9a052!important;color:#101d35!important}"+
    "#nk-theme{position:fixed;left:14px;bottom:14px;z-index:999;width:44px;height:44px;border-radius:50%;border:1px solid #c9a052;background:#101d35;color:#fff;font-size:20px;cursor:pointer}";
  document.head.appendChild(css);
  root.classList.toggle("nk-dark",dark);

  function rgb(v){var m=v.match(/[\d.]+/g);return m?m.map(Number):[0,0,0,0];}
  function light(c){return (Math.max(c[0],c[1],c[2])+Math.min(c[0],c[1],c[2]))/510;}
  function solid(c){return c.length<4||c[3]>0.5;}
  function behind(el){
    for(;el&&el!==root;el=el.parentElement){
      var c=rgb(getComputedStyle(el).backgroundColor);
      if(solid(c)) return light(c);
    }
    return 0;
  }
  function paint(){
    if(!dark||!document.body) return;
    var all=document.body.querySelectorAll("*");
    for(var i=0;i<all.length;i++){
      var el=all[i];
      if(el.id==="nk-theme"||/^(IMG|SCRIPT|STYLE|SVG|PATH)$/i.test(el.tagName)) continue;
      var bg=rgb(getComputedStyle(el).backgroundColor);
      if(solid(bg)&&light(bg)>0.82) el.classList.add("dk-bg");
      var c=rgb(getComputedStyle(el).color);
      if(behind(el)<0.3&&light(c)<0.55){
        var blue=c[2]>c[0]+60;
        var grey=light(c)>0.35&&!blue;
        el.classList.add(blue&&el.closest("a")?"dk-link":grey?"dk-muted":"dk-text");
      }
    }
  }
  function ready(){
    var b=document.createElement("button");
    b.id="nk-theme";b.type="button";
    function label(){b.textContent=dark?"☀️":"🌙";b.setAttribute("aria-label",dark?"Light mode":"Dark mode");}
    label();
    b.addEventListener("click",function(){
      dark=!dark;
      try{localStorage.setItem("nk-theme",dark?"dark":"light");}catch(e){}
      root.classList.toggle("nk-dark",dark);label();paint();
    });
    document.body.appendChild(b);
    paint();
    new MutationObserver(paint).observe(document.body,{childList:true,subtree:true});
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",ready); else ready();
})();
