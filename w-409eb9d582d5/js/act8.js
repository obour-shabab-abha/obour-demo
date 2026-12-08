/* g-* activities: images, matching, sorting, connect, memory, true/false */
(function(){
var H;
function key(it){ return it.i||it.g||it.c||it.t; }
function clockSVG(t){
  var p=t.split(":"), h=+p[0]%12, m=+p[1];
  var ah=(h+m/60)*30, am=m*6, ns="http://www.w3.org/2000/svg";
  var s='<svg viewBox="0 0 100 100" width="96" height="96"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#0f766e" stroke-width="5"/>';
  for(var i=0;i<12;i++){ var a=i*30*Math.PI/180; s+='<line x1="'+(50+38*Math.sin(a))+'" y1="'+(50-38*Math.cos(a))+'" x2="'+(50+43*Math.sin(a))+'" y2="'+(50-43*Math.cos(a))+'" stroke="#0f766e" stroke-width="3"/>'; }
  s+='<line x1="50" y1="50" x2="'+(50+24*Math.sin(ah*Math.PI/180))+'" y2="'+(50-24*Math.cos(ah*Math.PI/180))+'" stroke="#134e4a" stroke-width="6" stroke-linecap="round"/>';
  s+='<line x1="50" y1="50" x2="'+(50+36*Math.sin(am*Math.PI/180))+'" y2="'+(50-36*Math.cos(am*Math.PI/180))+'" stroke="#e11d48" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#134e4a"/></svg>';
  return s;
}
function node(it,lab,big){
  var w=H.el("div","g8n");
  if(it.i){ var im=document.createElement("img"); im.src="assets/c/"+it.i+".jpg"; im.alt=it.t||""; im.draggable=false; w.appendChild(im); }
  else if(it.c){ w.innerHTML=clockSVG(it.c); }
  else if(it.g!=null){ w.appendChild(H.el("div","g8g"+(big?" g8big":""),it.g)); }
  else w.appendChild(H.el("div","g8t",it.t));
  if(lab&&it.t&&(it.i||it.c)) w.appendChild(H.el("div","g8l",it.t));
  return w;
}
function btn(it,lab,big){ var b=H.el("button","choice g8"); b.appendChild(node(it,lab,big)); return b; }
function qid(s){ var x=5381; for(var i=0;i<s.length;i++){ x=((x*33)^s.charCodeAt(i))>>>0; } return "q-"+("00000000"+x.toString(16)).slice(-8); }
var qa=null;
function sayQ(text){ try{ if(qa){ qa.pause(); } qa=new Audio("assets/audio/"+qid(text)+".mp3"); var p=qa.play(); if(p&&p.catch) p.catch(function(){}); }catch(e){} }
function q(card,act){ if(!act.q) return; var d=H.el("div","q8",act.q); var sp=H.el("button","q8spk","<svg width='22' height='22' viewBox='0 0 24 24' fill='currentColor' style='vertical-align:-5px'><path d='M3 9v6h4l5 5V4L7 9H3z'/><path d='M16.5 8.5a5 5 0 010 7' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round'/><path d='M19 5.5a9 9 0 010 13' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round'/></svg>"); sp.type="button"; sp.setAttribute("aria-label","اسمع التعليمات"); sp.onclick=function(e){ e.stopPropagation(); sayQ(act.q); }; d.appendChild(sp); card.appendChild(d); setTimeout(function(){ sayQ(act.q); },250); }
var LABELIMG={"يعيش في الماء":"sea","يعيش في المزرعة":"farm","يعيش في البرية":"wild","للصيف الحار":"summer","للشتاء البارد":"winter","فيه أشجار":"trees","فيه رمل":"sand","فيه ماء":"water","يطير":"sky","يمشي":"land","يابسة":"land","ماء":"water","كوكب":"planet","نجم":"star","قمر":"moon","يعطي ضوء":"light","ما يعطي ضوء":"nolight","نرى به":"see","نسمع به":"hear","نشم به":"smell","نلمس به":"touch","له أجنحة":"wings","له أربع أرجل":"legs4","ما له أرجل":"nolegs"};
var B={};
B["g-pick"]=function(a,st,card,ok,bad){
  q(card,a);
  if(a.mode==="name") card.appendChild(node(a.target,false,true));
  if(a.mode==="glyph") card.appendChild(node({g:a.show},false,true));
  var ch=H.el("div","choices"); var tk=key(a.target);
  H.shuffle(a.choices).forEach(function(c){
    var b;
    if(a.mode==="name"){ b=H.el("button","choice txt"); b.textContent=c.t; }
    else b=btn(c,a.mode==="lab",false);
    if(key(c)===tk) b.dataset.correct="1";
    b.onclick=function(){ if(key(c)===tk){ b.classList.add("correct"); ok(); } else bad(b); };
    ch.appendChild(b);
  });
  st.appendChild(ch);
};
B["g-count"]=function(a,st,card,ok,bad){
  q(card,a); var cs=H.el("div","count-stage");
  for(var i=0;i<a.n;i++){ var im=document.createElement("img"); im.src="assets/c/"+a.obj.i+".jpg"; im.style.cssText="width:56px;height:56px"; cs.appendChild(im); }
  card.appendChild(cs);
  var ch=H.el("div","choices");
  H.shuffle(a.choices).forEach(function(c){ var b=btn(c,false,true); if(c.g===a.ans) b.dataset.correct="1";
    b.onclick=function(){ if(c.g===a.ans){ b.classList.add("correct"); ok(); } else bad(b); }; ch.appendChild(b); });
  st.appendChild(ch);
};
B["g-tf"]=function(a,st,card,ok,bad){
  q(card,a); var n=0, holder=H.el("div","g8tf"); card.appendChild(holder);
  var bw=H.el("div","choices"); bw.style.gridTemplateColumns="1fr 1fr";
  function show(){
    holder.innerHTML=""; var r=a.rounds[n];
    var it=r.it||{g:r.g}; holder.appendChild(node(it,false,true));
    holder.appendChild(H.el("div","g8st",r.st));
    holder.appendChild(H.el("div","g8cnt",(n+1)+" / "+a.rounds.length));
  }
  [["صح",true],["غلط",false]].forEach(function(p){
    var b=H.el("button","choice txt g8yn "+(p[1]?"yes":"no"),p[0]);
    b.onclick=function(){
      if(a.rounds[n].ans===p[1]){ b.classList.add("correct"); n++; if(n>=a.rounds.length){ ok(); } else setTimeout(function(){ b.classList.remove("correct"); show(); },450); }
      else bad(null);
    };
    bw.appendChild(b);
  });
  show(); st.appendChild(bw);
};
B["g-odd"]=function(a,st,card,ok,bad){
  q(card,a); var ch=H.el("div","choices");
  H.shuffle(a.items).forEach(function(c){ var b=btn(c,!!a.lab,false); if(key(c)===a.odd) b.dataset.correct="1";
    b.onclick=function(){ if(key(c)===a.odd){ b.classList.add("correct"); ok(); } else bad(b); }; ch.appendChild(b); });
  st.appendChild(ch);
};
B["g-sort"]=function(a,st,card,ok,bad){
  q(card,a); var q8=H.shuffle(a.items), n=0; var cur=H.el("div","g8cur"); card.appendChild(cur);
  function show(){ cur.innerHTML=""; cur.appendChild(node(q8[n].it,!!a.lab,true)); cur.appendChild(H.el("div","g8cnt",(n+1)+" / "+q8.length)); }
  var bw=H.el("div","bins");
  (a.groups||[a.la,a.lb]).forEach(function(lbl,gi){
    var b=H.el("button","bin g8bin"); if(LABELIMG[lbl]){ var pi=document.createElement("img"); pi.src="assets/c/bins/"+LABELIMG[lbl]+".jpg"; pi.alt=lbl; pi.className="g8pic"; pi.draggable=false; b.appendChild(pi); }
    b.appendChild(H.el("h4","g8lbl",lbl||("المجموعة "+(gi+1))));
    var placed=H.el("div","placed"); b.appendChild(placed);
    b.onclick=function(){
      if(n>=q8.length) return;
      if(q8[n].grp===gi){
        var m=node(q8[n].it,false,false); m.classList.add("g8mini"); placed.appendChild(m); n++;
        if(n>=q8.length){ cur.innerHTML=""; ok(); } else show();
      } else bad(null);
    };
    bw.appendChild(b);
  });
  show(); st.appendChild(bw);
};
B["g-connect"]=function(a,st,card,ok,bad){
  q(card,a); var wrap=H.el("div","g8conn"); st.appendChild(wrap);
  var svg=document.createElementNS("http://www.w3.org/2000/svg","svg"); svg.setAttribute("class","g8lines"); wrap.appendChild(svg);
  var cl=H.el("div","g8col"), cr=H.el("div","g8col"); wrap.appendChild(cl); wrap.appendChild(cr);
  var sel=null, left=a.pairs.length;
  a.pairs.forEach(function(p,i){
    var b=H.el("button","choice g8"); b.appendChild(node(p,false,false)); b.dataset.k=i;
    b.onclick=function(){ cl.querySelectorAll(".choice").forEach(function(x){x.classList.remove("selected");}); sel=i; b.classList.add("selected"); };
    cl.appendChild(b);
  });
  H.shuffle(a.pairs.map(function(p,i){return i;})).forEach(function(i){
    var p=a.pairs[i]; var b=H.el("button","choice txt g8r"); b.textContent=p.t; b.dataset.k=i;
    b.onclick=function(){
      if(sel===null){ H.toast("اختر من العمود الأول أولًا"); return; }
      if(sel===i){
        var l=cl.querySelector("[data-k='"+i+"']"); l.classList.add("correct"); b.classList.add("correct"); l.disabled=true; b.disabled=true;
        var w=wrap.getBoundingClientRect(), r1=l.getBoundingClientRect(), r2=b.getBoundingClientRect();
        var ln=document.createElementNS("http://www.w3.org/2000/svg","line");
        ln.setAttribute("x1",r1.left-w.left+(r1.width)); ln.setAttribute("y1",r1.top-w.top+r1.height/2);
        ln.setAttribute("x2",r2.left-w.left); ln.setAttribute("y2",r2.top-w.top+r2.height/2);
        ln.setAttribute("stroke","#16a34a"); ln.setAttribute("stroke-width","5"); ln.setAttribute("stroke-linecap","round"); svg.appendChild(ln);
        sel=null; cl.querySelectorAll(".choice").forEach(function(x){x.classList.remove("selected");});
        left--; if(!left) ok();
      } else { sel=null; cl.querySelectorAll(".choice").forEach(function(x){x.classList.remove("selected");}); bad(null); }
    };
    cr.appendChild(b);
  });
};
B["g-multi"]=function(a,st,card,ok,bad){
  q(card,a); var sel={}, ch=H.el("div","choices");
  H.shuffle(a.items).forEach(function(c){ var b=btn(c,!!a.lab,false); var k=key(c);
    if(a.good.indexOf(k)>=0) b.dataset.correct="1";
    b.onclick=function(){ if(sel[k]){ delete sel[k]; b.classList.remove("selected"); } else { sel[k]=1; b.classList.add("selected"); } };
    ch.appendChild(b); });
  st.appendChild(ch);
  var done=H.el("button","big-btn","خلصت الاختيار");
  done.onclick=function(){ var ks=Object.keys(sel); var good=ks.length===a.good.length&&ks.every(function(k){return a.good.indexOf(k)>=0;});
    if(good) ok(); else { st.querySelectorAll(".choice").forEach(function(x){x.classList.remove("selected");}); sel={}; bad(null); } };
  st.appendChild(done);
};
B["g-memory"]=function(a,st,card,ok,bad){
  q(card,a); var cards=[];
  a.pairs.forEach(function(p,i){ cards.push({p:p,i:i,side:0}); cards.push({p:p,i:i,side:1}); });
  cards=H.shuffle(cards); var open=[], left=a.pairs.length, lock=false;
  var ch=H.el("div","choices g8mem"); ch.style.gridTemplateColumns="repeat(3,1fr)";
  cards.forEach(function(c){
    var b=H.el("button","choice g8card"); var back=H.el("div","g8back","؟"); b.appendChild(back);
    function face(){ b.innerHTML=""; if(c.side===0) b.appendChild(node(c.p,false,false)); else { b.classList.add("txt"); b.appendChild(H.el("div","g8t",c.p.t)); } }
    b.onclick=function(){
      if(lock||b.classList.contains("open")||b.classList.contains("correct")) return;
      b.classList.add("open"); face(); open.push({b:b,c:c});
      if(open.length===2){
        lock=true; var x=open[0],y=open[1]; open=[];
        if(x.c.i===y.c.i&&x.c.side!==y.c.side){ x.b.classList.add("correct"); y.b.classList.add("correct"); lock=false; left--; if(!left) ok(); }
        else { bad(null); setTimeout(function(){ [x,y].forEach(function(z){ z.b.classList.remove("open"); z.b.classList.remove("txt"); z.b.innerHTML=""; z.b.appendChild(H.el("div","g8back","؟")); }); lock=false; },900); }
      }
    };
    ch.appendChild(b);
  });
  st.appendChild(ch);
};
window.G8={ build:function(a,st,card,ok,bad,h){ H=h; var f=B[a.type]; if(f) f(a,st,card,ok,bad); } };
})();
