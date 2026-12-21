// ===== এখানে নিজের কথা লিখুন =====
const CONFIG={
  // কে কার সাথে জুটি হবে: names = যা লিখলে মিলবে, bn = শেষের কার্ডে যে বাংলা নাম দেখাবে, partner = সঙ্গী
  pairs:[
    {names:["summa","সুম্মা"],bn:"সুম্মা",partner:"আলু"},
    {names:["siam","সিয়াম"],bn:"সিয়াম",partner:"মৌ"},
    {names:["rifat","রিফাত"],bn:"রিফাত",partner:"আবিদা"},
    {names:["mou","মৌ"],bn:"মৌ",partner:"সিমু"},
    {names:["abida","আবিদা"],bn:"আবিদা",partner:"রিফাত"}
  ],
  fallback:"Secret One",   // অন্য যেকোনো নাম দিলে এটা আসবে
  readings:[
    {icon:"🌙",title:"অতীত",text:"একজন মানুষ তোমার জীবনে বন্ধু হয়ে এসেছিল। সময়ের সাথে সাথে সে তোমার সবচেয়ে বিশ্বস্ত মানুষ হয়ে উঠেছে।"},
    {icon:"☀️",title:"বর্তমান",text:"এমন একজন আছে, যে তোমার হাসি দেখলে নিজের সব ক্লান্তি ভুলে যায়। সে প্রতিদিন তোমার কথা ভাবে।"},
    {icon:"⭐",title:"ভবিষ্যৎ",text:"তারারা বলছে, তোমার সামনে খুব সুন্দর একটা জীবন অপেক্ষা করছে। আর সেই জীবনে একজন মানুষ সারাক্ষণ তোমার পাশে থাকতে চায়।"}
  ],
  secret:"গোপন কার্ড বলছে: সেই মানুষটা তোমার খুব কাছেই আছে… আর সে তোমাকে একটা প্রশ্ন করতে চায়।",
  question:"{name}, তুমি কি আমার সাথে সারা জীবন থাকবে?",
  yesText:"তুমি সাথে থাকলে আমি পৃথিবীর সবচেয়ে ভাগ্যবান ব্যক্তি হবো।"
};
// ==================================
const $=id=>document.getElementById(id);
const bn=n=>Number(n).toLocaleString("bn-BD");
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const scenes=[0,1,2,3].map(i=>$("s"+i));
const show=i=>{scenes.forEach((s,k)=>s.hidden=k!==i);window.scrollTo(0,0)};
const TOTAL=CONFIG.readings.length;
let picked=0;

function heart(){if(calm)return;const e=document.createElement("span");e.className="h";e.textContent=["❤️","💖","💕","✨"][Math.floor(Math.random()*4)];
e.style.left=Math.random()*100+"%";e.style.fontSize=12+Math.random()*22+"px";e.style.animationDuration=6+Math.random()*6+"s";
$("hearts").appendChild(e);setTimeout(()=>e.remove(),12500)}
setInterval(heart,700);
function confetti(){if(calm)return;for(let i=0;i<70;i++){const e=document.createElement("span");e.className="f";e.textContent=["❤️","💖","💍","🌹","✨"][i%5];
e.style.left=Math.random()*100+"%";e.style.fontSize=16+Math.random()*22+"px";e.style.animationDuration=3+Math.random()*3+"s";e.style.animationDelay=Math.random()*1.5+"s";
$("hearts").appendChild(e);setTimeout(()=>e.remove(),8000)}}

function leftText(){$("left").textContent=picked<TOTAL?"কার্ড বেছে নাও ("+bn(TOTAL-picked)+"টি বাকি)":"তিনটা কার্ডই বলে দিয়েছে…"}
function buildDeck(){picked=0;$("deck").textContent="";$("read").textContent="";$("b1").hidden=true;leftText();
for(let i=0;i<5;i++){const b=document.createElement("button");b.className="tc";b.setAttribute("aria-label","কার্ড "+bn(i+1));
b.innerHTML='<span class="ti"><span class="cf">✦</span><span class="cb"></span></span>';
b.onclick=()=>pick(b);$("deck").appendChild(b)}}
function pick(b){if(b.classList.contains("on")||picked>=TOTAL)return;
const r=CONFIG.readings[picked];picked++;b.classList.add("on");b.querySelector(".cb").textContent=r.icon;b.setAttribute("aria-label",r.title);
const p=document.createElement("p");p.className="rd";const t=document.createElement("b");t.textContent=r.title+": ";p.append(t,r.text);$("read").appendChild(p);
leftText();
if(picked>=TOTAL){document.querySelectorAll(".tc:not(.on)").forEach(x=>x.classList.add("dim"));$("b1").hidden=false}}

$("t0").textContent="তোমার ভাগ্যগণনা করো";
$("sec").textContent=CONFIG.secret;
let who="";
const norm=s=>s.trim().toLowerCase();
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const findPair=n=>{const k=norm(n);return CONFIG.pairs.find(p=>p.names.some(x=>norm(x)===k))};
function start(){const v=$("nm").value.trim();if(!v){$("nm").focus();return}who=v;$("ask").textContent=CONFIG.question.replace("{name}",who);buildDeck();show(1)}
$("b0").onclick=start;
$("nm").onkeydown=e=>{if(e.key==="Enter")start()};
$("b1").onclick=()=>{$("flip").classList.remove("on");show(2)};
$("reveal").onclick=()=>$("flip").classList.add("on");
function result(){$("emo").textContent="💍";$("res").textContent=CONFIG.yesText;
const f=findPair(who);$("pair").textContent=(f?f.bn:cap(who))+" ❤️ "+(f?f.partner:CONFIG.fallback);show(3);confetti()}
["yes","sure","why"].forEach(id=>$(id).onclick=result);
$("again").onclick=()=>show(0);
