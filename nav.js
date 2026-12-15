(function(){
 var T=window.T||function(d,e){return e};
 var P=[["./","index.html",T("📡 Master","📡 Masts"),T("Find nærmeste master","Find the nearest masts")],["sted.html","sted.html",T("🏙️ Dit sted 3D","🏙️ Your place 3D"),T("Bygninger og master i 3D","Buildings and masts in 3D")],["signal.html","signal.html",T("📶 Frit udsyn","📶 Line of sight"),T("Afstand vs. frit udsyn","Distance vs. line of sight")]];
 var cur=location.pathname.split("/").pop()||"index.html";
 var st=document.createElement("style");
 st.textContent="#gnav{display:flex;gap:6px;height:44px;box-sizing:border-box;padding:5px 8px;background:#070d18;border-bottom:1px solid #22304a;position:sticky;top:0;z-index:5000;font:14px system-ui,-apple-system,Segoe UI,Roboto,sans-serif}"+
 "#gnav a{flex:1;display:flex;align-items:center;justify-content:center;text-align:center;white-space:nowrap;color:#b8c6de;text-decoration:none;border:1px solid #22304a;border-radius:10px;background:#0e182b;font-weight:600;padding:0 6px;min-width:0}"+
 "#gnav a.on{background:#38bdf8;color:#04202e;border-color:transparent}"+
 "#gnav button{flex:none;width:46px;border:1px solid #22304a;border-radius:10px;background:#0e182b;color:#b8c6de;font-weight:700;font-size:13px;cursor:pointer;padding:0;min-height:0}"+
 ".cbar{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);display:flex;gap:4px;z-index:5;background:#070d18cc;border:1px solid #22304a;border-radius:12px;padding:4px;max-width:96%}"+
 ".cbar button{min-height:44px;min-width:44px;padding:0 10px;border:1px solid #22304a;border-radius:9px;background:#0e182b;color:#e6edf7;font:600 13px system-ui,sans-serif;cursor:pointer;white-space:nowrap}"+
 ".cbar button.on{background:#38bdf8;color:#04202e;border-color:transparent}"+
 "@media(max-width:420px){#gnav a{font-size:12.5px;padding:0 3px}#gnav button{width:38px;font-size:12px}.cbar button{padding:0 7px;font-size:12px}}";
 document.head.appendChild(st);
 var n=document.createElement("nav");n.id="gnav";n.setAttribute("aria-label","Sider");
 P.forEach(function(p){var a=document.createElement("a");a.href=p[0];a.textContent=p[2];a.title=p[3];if(cur===p[1])a.className="on",a.setAttribute("aria-current","page");n.appendChild(a)});
 var lb=document.createElement("button"),en=window.LANG==="en";
 lb.textContent=en?"DA":"EN";lb.title=en?"Dansk":"English";lb.setAttribute("aria-label",lb.title);
 lb.onclick=function(){window.setLang&&window.setLang(en?"da":"en")};
 n.appendChild(lb);
 document.body.insertBefore(n,document.body.firstChild);
 var cp=document.createElement("div");cp.textContent="© 2026 MiraiTech Denmark. All rights reserved. Adresser og terræn (DHM): Klimadatastyrelsen (CC BY 4.0). Mastedata: Mastedatabasen, Digitaliseringsstyrelsen (CC0), may be outdated. Free, non-commercial tool.";
 cp.style.cssText="position:fixed;left:6px;bottom:2px;font:10px system-ui,sans-serif;color:#8ea0bd;opacity:.6;pointer-events:none;z-index:4";
 document.body.appendChild(cp);
 // camera view bar: prev / next arrows + one button per view, also left/right arrow keys
 window.camBar=function(host,views,go,visible){
  host.style.position="relative";
  var bar=document.createElement("div");bar.className="cbar";bar.setAttribute("role","group");
  var i=0,bs=[];
  function set(k){i=(k+views.length)%views.length;bs.forEach(function(b,j){b.classList.toggle("on",j===i)});go(views[i][0])}
  function mk(t,f,l){var b=document.createElement("button");b.textContent=t;b.setAttribute("aria-label",l||t);b.onclick=f;bar.appendChild(b);return b}
  mk("◀",function(){set(i-1)},T("Forrige visning","Previous view"));
  views.forEach(function(v,j){bs.push(mk(v[1],function(){set(j)}))});
  mk("▶",function(){set(i+1)},T("Næste visning","Next view"));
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
