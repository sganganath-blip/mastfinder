(function(){
 var L="en";
 try{var s=localStorage.getItem("lang");if(s==="da"||s==="en")L=s}catch(e){}
 window.LANG=L;
 window.T=function(da,en){return L==="en"?en:da};
 window.setLang=function(l){try{localStorage.setItem("lang",l)}catch(e){}location.reload()};
 // elements: data-en = English innerHTML, data-en-ph = placeholder, data-en-t = title
 window.I18N={apply:function(root){
  document.documentElement.lang=L;
  if(L!=="en")return;
  (root||document).querySelectorAll("[data-en]").forEach(function(e){e.innerHTML=e.getAttribute("data-en")});
  (root||document).querySelectorAll("[data-en-ph]").forEach(function(e){e.placeholder=e.getAttribute("data-en-ph")});
  (root||document).querySelectorAll("[data-en-t]").forEach(function(e){e.title=e.getAttribute("data-en-t")});
 }};
})();
