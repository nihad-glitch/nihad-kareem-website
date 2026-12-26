// Translates the line under the site name whenever the page language changes.
(function(){
  var text={
    ku:"ڕۆژنامەوانی · شیکردنەوە · هەواڵ",
    en:"JOURNALISM · ANALYSIS · NEWS",
    ar:"صحافة · تحليل · أخبار"
  };
  var root=document.documentElement;
  function update(){
    var l=(root.lang||"ku").slice(0,2);
    if(l==="ck")l="ku";
    var t=text[l]||text.ku;
    document.querySelectorAll(".tag").forEach(function(e){
      e.textContent=t;
      e.dir=l==="en"?"ltr":"rtl";
      e.style.letterSpacing=l==="en"?"":"0";
      e.style.fontSize=l==="en"?"":"12px";
    });
  }
  new MutationObserver(update).observe(root,{attributes:true,attributeFilter:["lang"]});
  update();
})();
