/* Storyroom team passcode screen (Netlify site only).
   Stops casual visitors; it is not real security.
   To change the passcode: put the SHA-256 of the new lowercase passcode in H.
   To change the badge: edit LIVE_FROM / LIVE_TO (YYYY-MM-DD, LIVE_TO may be ""). */
(function(){
  var H="322ea7b7c2636d6efd8fbf2a6a0447476bac40f6c723150acacc5c2f35a16819";
  var LIVE_FROM="2026-12-01", LIVE_TO="";
  var KEY="sb-gate", DAYS=7;
  var M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  function day(v){var p=v.split("-");return (+p[2])+" "+M[+p[1]-1]+" "+p[0]}
  var LIVE=LIVE_TO?("Live: "+day(LIVE_FROM)+" to "+day(LIVE_TO)):("Live since "+day(LIVE_FROM));
  var css="html.sbg body>*:not(#sbgate){display:none!important}"
   +"#sbgate{position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 30% 20%,#3a1418,#141315 70%);font-family:Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif;color:#F6F1E7}"
   +"#sbgate .box{width:min(380px,90vw);background:#1E1D20;border:1px solid #3a383d;border-radius:16px;padding:28px 26px;box-shadow:0 20px 60px rgba(0,0,0,.5);text-align:center}"
   +"#sbgate h1{font:700 26px Georgia,serif;margin:6px 0 4px}#sbgate p{margin:0 0 18px;color:#b8b2a8;font-size:13.5px}"
   +"#sbgate .mark{width:44px;height:44px;margin:0 auto;border-radius:12px;background:#681015;color:#E3C27A;display:flex;align-items:center;justify-content:center;font:700 20px Georgia,serif}"
   +"#sbgate input{width:100%;box-sizing:border-box;padding:12px 14px;border-radius:10px;border:1px solid #4a474e;background:#141315;color:#F6F1E7;font-size:16px;letter-spacing:.08em;text-align:center}"
   +"#sbgate input:focus{outline:2px solid #E3C27A;outline-offset:1px}"
   +"#sbgate button{width:100%;margin-top:10px;padding:12px;border:0;border-radius:10px;background:#B8292F;color:#FFF7DE;font-weight:700;font-size:15px;cursor:pointer}"
   +"#sbgate .err{min-height:18px;margin-top:10px;color:#ff8a8a;font-size:13px}"
   +".sblive{display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:999px;border:1px solid rgba(227,194,122,.45);color:#E3C27A;font:600 11.5px Inter,system-ui,Arial,sans-serif;background:rgba(20,19,21,.85)}"
   +".sblive i{width:7px;height:7px;border-radius:50%;background:#7fd3a0;box-shadow:0 0 0 3px rgba(127,211,160,.2)}"
   +"#sbbadge{position:fixed;right:12px;bottom:46px;z-index:2147483645;opacity:.85}#sbbadge:hover{opacity:1}";
  var st=document.createElement("style");st.textContent=css;(document.head||document.documentElement).appendChild(st);
  function badge(){function add(){if(document.getElementById("sbbadge"))return;var b=document.createElement("div");b.id="sbbadge";b.className="sblive";b.innerHTML="<i></i>";b.appendChild(document.createTextNode(LIVE));b.title="Storyroom is live";document.body.appendChild(b)}
    if(document.body)add();else document.addEventListener("DOMContentLoaded",add)}
  try{var v=JSON.parse(localStorage.getItem(KEY)||"null");if(v&&v.h===H&&Date.now()<v.exp){badge();return}}catch(e){}
  document.documentElement.classList.add("sbg");
  function hex(buf){return Array.prototype.map.call(new Uint8Array(buf),function(x){return("0"+x.toString(16)).slice(-2)}).join("")}
  function show(){var g=document.createElement("div");g.id="sbgate";g.setAttribute("role","dialog");g.setAttribute("aria-modal","true");g.setAttribute("aria-labelledby","sbgt");
    g.innerHTML='<form class="box" autocomplete="off"><div class="mark">S</div><h1 id="sbgt">Storyroom</h1><p>Social Beat production team. Enter the team passcode.</p>'
     +'<label for="sbgp" style="position:absolute;left:-9999px">Passcode</label><input id="sbgp" type="password" placeholder="Passcode" required>'
     +'<button type="submit">Enter</button><div class="err" id="sbge" role="alert"></div><div style="margin-top:14px"><span class="sblive"><i></i></span></div></form>';
    g.querySelector(".sblive").appendChild(document.createTextNode(LIVE));
    document.body.appendChild(g);var inp=g.querySelector("#sbgp");inp.focus();
    g.querySelector("form").addEventListener("submit",function(e){e.preventDefault();var val=(inp.value||"").trim().toLowerCase();
      if(!(window.crypto&&crypto.subtle)){document.getElementById("sbge").textContent="Open this site over https to sign in.";return}
      crypto.subtle.digest("SHA-256",new TextEncoder().encode(val)).then(function(b){
        if(hex(b)===H){try{localStorage.setItem(KEY,JSON.stringify({h:H,exp:Date.now()+DAYS*864e5}))}catch(_){}
          g.remove();document.documentElement.classList.remove("sbg");badge()}
        else{document.getElementById("sbge").textContent="That passcode isn't right.";inp.select()}})})}
  if(document.body)show();else document.addEventListener("DOMContentLoaded",show);
})();
