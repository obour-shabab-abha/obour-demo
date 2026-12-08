/* Single source for the copyright notice; injected into every page. */
(function(){
  var TXT="© 2026 Abdelrhman M. All rights reserved";
  var css=document.createElement("style");
  css.textContent=".site-foot{clear:both;text-align:center;direction:ltr;color:#6b7f7a;font:500 12px/1.4 'Segoe UI',Tahoma,sans-serif;padding:18px 12px 22px;opacity:.9}";
  document.head.appendChild(css);
  function add(){ if(document.querySelector(".site-foot"))return; var f=document.createElement("footer"); f.className="site-foot"; f.textContent=TXT; document.body.appendChild(f); }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",add); else add();
  /* keep footer last if the app re-renders root */
  setInterval(function(){ var f=document.querySelector(".site-foot"); if(f&&f!==document.body.lastElementChild) document.body.appendChild(f); },1500);
})();
