(function(){
 var P=[["./","index.html","📡 Master","Find nærmeste master"],["sted.html","sted.html","🏙️ Dit sted 3D","Bygninger og master i 3D"],["signal.html","signal.html","📶 Frit udsyn","Afstand vs. frit udsyn"]];
 var cur=location.pathname.split("/").pop()||"index.html";
 var st=document.createElement("style");
 st.textContent="#gnav{display:flex;gap:6px;height:44px;box-sizing:border-box;padding:5px 8px;background:#070d18;border-bottom:1px solid #22304a;position:sticky;top:0;z-index:5000;font:14px system-ui,-apple-system,Segoe UI,Roboto,sans-serif}"+
 "#gnav a{flex:1;display:flex;align-items:center;justify-content:center;text-align:center;white-space:nowrap;color:#b8c6de;text-decoration:none;border:1px solid #22304a;border-radius:10px;background:#0e182b;font-weight:600;padding:0 6px;min-width:0}"+
 "#gnav a.on{background:#38bdf8;color:#04202e;border-color:transparent}"+
 "@media(max-width:420px){#gnav a{font-size:12.5px;padding:0 3px}}";
 document.head.appendChild(st);
 var n=document.createElement("nav");n.id="gnav";n.setAttribute("aria-label","Sider");
 P.forEach(function(p){var a=document.createElement("a");a.href=p[0];a.textContent=p[2];a.title=p[3];if(cur===p[1])a.className="on",a.setAttribute("aria-current","page");n.appendChild(a)});
 document.body.insertBefore(n,document.body.firstChild);
})();
