// Share buttons at the end of each article.
(function(){
  var label={ku:["هاوبەشی بکە","کۆپیکردنی لینک","کۆپی کرا"],en:["Share","Copy link","Copied"],ar:["شارك","نسخ الرابط","تم النسخ"]};
  var root=document.documentElement;
  var c=document.querySelector('link[rel="canonical"]');
  var url=c?c.href:location.href.split("?")[0];
  var u=encodeURIComponent(url), t=encodeURIComponent(document.title);
  var box=document.createElement("div");
  box.style.cssText="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;max-width:820px;margin:28px auto;padding:16px";
  var head=document.createElement("strong");
  box.appendChild(head);
  var style="display:inline-block;padding:9px 16px;border-radius:999px;border:0;color:#fff;text-decoration:none;font:600 14px system-ui,sans-serif;cursor:pointer;background:";
  [["WhatsApp","https://wa.me/?text="+t+"%20"+u,"#128c4a"],
   ["Facebook","https://www.facebook.com/sharer/sharer.php?u="+u,"#1877f2"],
   ["X","https://twitter.com/intent/tweet?text="+t+"&url="+u,"#111"]].forEach(function(s){
    var a=document.createElement("a");
    a.textContent=s[0];a.href=s[1];a.target="_blank";a.rel="noopener noreferrer";
    a.style.cssText=style+s[2];box.appendChild(a);
  });
  var copy=document.createElement("button");
  copy.type="button";copy.style.cssText=style+"#101d35";box.appendChild(copy);
  function words(){return label[(root.lang||"ku").slice(0,2)]||label.ku;}
  function update(){head.textContent=words()[0];copy.textContent=words()[1];}
  copy.addEventListener("click",function(){
    navigator.clipboard.writeText(url).then(function(){copy.textContent=words()[2];setTimeout(update,2000);});
  });
  new MutationObserver(update).observe(root,{attributes:true,attributeFilter:["lang"]});
  update();
  var footer=document.querySelector("footer");
  if(footer) footer.parentNode.insertBefore(box,footer); else document.body.appendChild(box);
})();
