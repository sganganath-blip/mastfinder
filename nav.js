(function(){
 var EMB=/[?&]embed=1/.test(location.search);if(EMB)document.documentElement.classList.add("emb");
 var T=window.T||function(d,e){return e};
 var S={
  pin:'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  mast:'<path d="M12 11.5V21M8.5 21h7"/><circle cx="12" cy="9" r="1.5"/><path d="M8.6 5.9a4.8 4.8 0 000 6.2M15.4 5.9a4.8 4.8 0 010 6.2M5.8 3.4a8.6 8.6 0 000 11.2M18.2 3.4a8.6 8.6 0 010 11.2"/>',
  cube:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
  eye:'<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/>',
  locate:'<circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="1.8"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="M15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z"/>',
  camera:'<path d="M3.5 8h3.2l1.6-2.5h7.4L17.3 8h3.2v11h-17z"/><circle cx="12" cy="13.2" r="3.3"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  left:'<path d="M15 5l-7 7 7 7"/>',
  right:'<path d="M9 5l7 7-7 7"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>'
 };
 window.ic=function(n){return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+S[n]+'</svg>'};
 var IC=window.ic,en=window.LANG==="en";
 var P=[["app.html","mast",T("Master","Masts"),T("Find nærmeste master","Find the nearest masts")],["sted.html","cube",T("Sted 3D","Place 3D"),T("Bygninger og master i 3D","Buildings and masts in 3D")],["signal.html","eye",T("Signalforståelse","Signal understanding"),T("Afstand vs. frit udsyn","Distance vs. line of sight")]];
 var cur=location.pathname.split("/").pop()||"index.html";if(cur==="index.html")cur="app.html";
 var home=/[?&]home\b/.test(location.search);
 var n=document.createElement("nav");n.id="gnav";n.setAttribute("aria-label",T("Sider","Pages"));
 var h='<a class="all" href="https://sganganath-blip.github.io/" style="font:600 12px system-ui,sans-serif;color:inherit;text-decoration:none;padding:6px 8px;opacity:.85;white-space:nowrap" title="'+T("Alle værktøjer","All tools")+'">‹ '+T("Værktøjer","Tools")+'</a><a class="brand" href="index.html?home" title="'+T("Startside","Start page")+'"><i>'+IC("mast")+'</i><span>Mastfinder</span></a><div class="tabs">';
 P.forEach(function(p){h+='<a href="'+p[0]+'"'+(cur===p[0]&&!home?' class="on" aria-current="page"':'')+' title="'+p[3]+'">'+IC(p[1])+'<b>'+p[2]+'</b></a>'});
 n.innerHTML=h+'</div>';
 var lb=document.createElement("button");
 lb.className="lang";lb.textContent=en?"DA":"EN";lb.title=en?"Dansk":"English";lb.setAttribute("aria-label",lb.title);
 lb.onclick=function(){window.setLang&&window.setLang(en?"da":"en")};
 n.appendChild(lb);
 document.body.insertBefore(n,document.body.firstChild);
 if(EMB)n.style.display="none";
 var cp=document.createElement("div");cp.id="cprt";
 cp.textContent=en?"© 2026 MiraiTech Denmark. Addresses and terrain (DHM): Klimadatastyrelsen (CC BY 4.0). Mast data: Mastedatabasen, Digitaliseringsstyrelsen (CC0), may be outdated. Free, non-commercial tool.":"© 2026 MiraiTech Denmark. Adresser og terræn (DHM): Klimadatastyrelsen (CC BY 4.0). Mastedata: Mastedatabasen, Digitaliseringsstyrelsen (CC0), kan være forældet. Gratis, ikke-kommercielt værktøj.";
 cp.style.cssText="position:fixed;left:6px;bottom:2px;font:10px system-ui,sans-serif;opacity:.7;pointer-events:none;z-index:4";
 document.body.appendChild(cp);
 if(EMB)cp.style.display="none";
 var mvc=function(){if(!document.querySelector("footer"))document.body.appendChild(cp)};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mvc);window.addEventListener("load",mvc);
 // Start screen. cfg: brand, brandIcon, title, lead, cta, steps[[icon,title,text]], more[[href,icon,text]], fine, start()
 window.welcome=function(cfg){if(EMB)return;
  var show=home||(!/[?&](lat|lon|go|q)=/.test(location.search)&&!location.hash);
  var w=document.createElement("div");w.id="welcome";w.hidden=!show;
  var s='<div class="wbar"><div class="brand"><i>'+IC(cfg.brandIcon)+'</i>'+cfg.brand+'</div><a href="https://sganganath-blip.github.io/" style="margin-left:auto;margin-right:10px;font:600 13px system-ui,sans-serif;color:inherit;text-decoration:none;opacity:.85">‹ '+T("Alle værktøjer","All tools")+'</a><a href="https://ithjem.dk/#contact" style="margin-right:10px;font:600 13px system-ui,sans-serif;color:inherit;text-decoration:none;opacity:.85">'+T("Kontakt","Contact")+'</a><button class="lang" id="wl">'+(en?"DA":"EN")+'</button></div><main><h1>'+cfg.title+'</h1><p class="lead">'+cfg.lead+'</p><button class="p go" id="wgo">'+cfg.cta+IC("arrow")+'</button><ol>';
  cfg.steps.forEach(function(x,i){s+='<li><i>'+IC(x[0])+'</i><div>'+x[1]+(x[2]?'<small>'+x[2]+'</small>':'')+'</div></li>'});
  s+='</ol><div class="more">';
  (cfg.more||[]).forEach(function(m){s+='<a href="'+m[0]+'">'+IC(m[1])+m[2]+'</a>'});
  s+='</div></main><div class="fine">'+(cfg.fine||"")+'</div>';
  w.innerHTML=s;document.body.appendChild(w);
  document.getElementById("wl").onclick=lb.onclick;
  document.getElementById("wgo").onclick=function(){w.hidden=true;if(cfg.start)cfg.start();setTimeout(function(){dispatchEvent(new Event("resize"))},60)};
 };

 // Step guide: tells the user where they are and what to do next. steps=[label,...]; set(i,hint)
 window.guide=function(host,steps){
  var g=document.createElement("div");g.className="guide";g.setAttribute("aria-live","polite");
  g.innerHTML='<ol>'+steps.map(function(t,i){return '<li><span>'+(i+1)+'</span>'+t+'</li>'}).join("")+'</ol><p></p>';
  host.insertBefore(g,host.firstChild);
  var li=g.querySelectorAll("li"),p=g.querySelector("p");
  return {set:function(i,hint){li.forEach(function(e,j){e.className=j<i?"done":j===i?"now":"";if(j<i)e.firstChild.innerHTML=IC("check");else e.firstChild.textContent=j+1});p.textContent=hint||""},el:g};
 };

 // camera view bar: prev / next + one button per view, also left/right arrow keys
 window.camBar=function(host,views,go,visible){
  host.style.position="relative";
  var bar=document.createElement("div");bar.className="cbar";bar.setAttribute("role","group");
  var i=0,bs=[];
  function set(k){i=(k+views.length)%views.length;bs.forEach(function(b,j){b.classList.toggle("on",j===i)});go(views[i][0])}
  function mk(t,f,l){var b=document.createElement("button");b.innerHTML=t;b.setAttribute("aria-label",l||t);b.onclick=f;bar.appendChild(b);return b}
  mk(IC("left"),function(){set(i-1)},T("Forrige visning","Previous view"));
  views.forEach(function(v,j){bs.push(mk(v[1],function(){set(j)}))});
  mk(IC("right"),function(){set(i+1)},T("Næste visning","Next view"));
  host.appendChild(bar);
  ["pointerdown","pointermove","pointerup","wheel"].forEach(function(t){bar.addEventListener(t,function(e){e.stopPropagation()})});
  addEventListener("keydown",function(e){
   if(e.target&&/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
   if(visible&&!visible())return;
   if(e.key==="ArrowRight")set(i+1);else if(e.key==="ArrowLeft")set(i-1)});
  bs[0].classList.add("on");
  return {set:set,el:bar};
 };
})();
