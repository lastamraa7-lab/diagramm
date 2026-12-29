const $=s=>document.querySelector(s),KEY="pva4";
let A={dark:false,cur:1,l:{}},S,L;
try{Object.assign(A,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
if("note" in A&&!A.l[4])A.l[4]={done:A.done,mark:A.mark,note:A.note,best:A.best};
var C={d:"-22,-17,-7,3,11",type:"line",color:"#4f63e7",w:2,p:4,title:"Температур (жишээ өгөгдөл)",x:"Сар",y:"°C",legend:true,grid:true};
const open_=id=>{L=LESSONS.find(x=>x.id==id)||LESSONS[0];A.cur=L.id;C.type=L.type||"line";S=A.l[L.id]||(A.l[L.id]={done:false,mark:false,note:"",best:null})};
open_(A.cur);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(A))}catch(e){}};
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
const hl=c=>esc(c).replace(/(#.*$)|(&quot;.*?&quot;)|\b(import|as|for|in|print|True)\b/gm,(m,a,b)=>a?`<i>${m}</i>`:b?`<em>${m}</em>`:`<b>${m}</b>`);
const code=c=>`<div><button data-copy>Код хуулах</button><pre tabindex="0">${hl(c)}</pre></div>`;
let chart,timer,left=5400,tab="theory";
const views={
theory:()=>`<h2>Танилцуулга</h2>${L.intro}<h2>Онол</h2>${L.theory}`,
code:()=>`<h2>Жишээ код</h2>${code(L.code)}<h2>Мөр бүрийн тайлбар</h2><ol>${L.code.split("\n").map((l,i)=>`<li><code>${esc(l)}</code><br>${L.lines[i]}</li>`).join("")}</ol><h2>Түгээмэл алдаа</h2>${L.errors.map(e=>`<div class="box"><b>${e[0]}</b><br>${e[1]}</div>`).join("")}`,
chart:()=>`<h2>Интерактив график</h2><div class="ch"><canvas id="cv" aria-label="Интерактив график"></canvas></div><div class="row">${[["d","Өгөгдөл (таслалаар, 30 хүртэл)","text"],["title","Гарчиг","text"],["x","X нэр","text"],["y","Y нэр","text"],["color","Өнгө","color"],["w","Шугамын өргөн","range"],["p","Цэгийн хэмжээ","range"],["legend","Legend","checkbox"],["grid","Grid","checkbox"]].map(([k,n,t])=>`<label>${n} <input type="${t}" data-c="${k}" ${t=="checkbox"?(C[k]?"checked":""):`value="${esc(C[k])}"`} ${t=="range"?'min="1" max="10"':""}></label>`).join("")}<label>Төрөл <select data-c="type"><option value="line">Line</option>${["bar","scatter","hist","box","pie","doughnut"].map(t=>`<option value="${t}" ${C.type==t?"selected":""}>${t}</option>`).join("")}</select></label><button id="png">PNG болгох</button></div><div id="out"></div><div id="gen"></div>`,
ex:()=>`<h2>Дасгал</h2><p>${L.id>2?"Код бүрийн эхэнд <code>import matplotlib.pyplot as plt</code> бичиж, ":""}VS Code дээр ажиллуул.</p>${L.ex.map((e,i)=>`<div class="box"><b>${i+1}. ${e[0]}</b><p>${e[1]}<br>Үр дүн: ${e[2]}</p><details><summary>Тусламж</summary>${esc(e[3])}</details><details><summary>Show Answer</summary>${code(e[4])}</details></div>`).join("")}`,
quiz:()=>`<h2>Шалгалт</h2><p>Шилдэг оноо: ${S.best??"—"}/${L.quiz.length}</p>${L.quiz.map((q,i)=>`<fieldset class="box"><legend>${i+1}. ${esc(q[0])}</legend>${q[1].map((o,j)=>`<label style="display:block"><input type="radio" name="q${i}" value="${j}"> ${o}</label>`).join("")}<div id="f${i}"></div></fieldset>`).join("")}<div class="row"><button id="grade">Оноо бодох</button><button data-tab="quiz">Дахин өгөх</button><b id="score" role="status"></b></div>`,
hw:()=>`<h2>Гэрийн даалгавар</h2>${L.hw}<details><summary>Жишиг хариулт</summary>${code((L.id>2?"import matplotlib.pyplot as plt\n":"")+L.hwKey)}</details>`,
teacher:()=>`<h2>Teacher Mode</h2><div class="row"><b id="clock"></b><button id="start">Эхлүүлэх / зогсоох</button><button id="reset">Дахин</button></div><h2>90 минутын төлөвлөгөө</h2>${L.plan.map(p=>`<p><b>${p[0]} мин</b>: ${p[1]}</p>`).join("")}<h2>Юу хэлэх, юу асуух</h2><ol>${L.teach.map(t=>`<li>${t}</li>`).join("")}</ol><p>Дасгалын хариулт «Дасгал», үнэлгээний шалгуур «Даалгавар» хэсэгт бий.</p>`};
const names={theory:"Онол",code:"Код",chart:"График",ex:"Дасгал",quiz:"Шалгалт",hw:"Даалгавар",teacher:"Багш"};
function side(){const n=Object.values(A.l).filter(x=>x.done).length;$("#side").innerHTML=`<p>Ахиц: ${n}/18</p><progress max="18" value="${n}"></progress>${LESSONS.map(x=>`<p><button data-l="${x.id}" class="${x.id==L.id?"on":""}">${x.id}. ${x.title}${A.l[x.id]?.done?" ✓":""}${A.l[x.id]?.mark?" ★":""}</button><br>${x.level}, ${x.min} минут</p>`).join("")}`}
function render(){chart&&chart.destroy();chart=null;
$("#main").innerHTML=`<h1>Хичээл ${L.id}. ${L.title}</h1><div class="row"><button id="done">${S.done?"Дууссан ✓":"Дууссан гэж тэмдэглэх"}</button><button id="mark">${S.mark?"★ Bookmark":"☆ Bookmark"}</button></div><div class="tabs">${Object.keys(names).map(k=>`<button data-tab="${k}" class="${k==tab?"on":""}">${names[k]}</button>`).join("")}</div>${views[tab]()}<h2>Тэмдэглэл</h2><textarea id="note" aria-label="Тэмдэглэл">${esc(S.note)}</textarea>`;
side();tab=="chart"&&draw();tab=="teacher"&&clock()}
function draw(){const T=C.type,d=C.d.split(",").filter(x=>x.trim()).map(Number).filter(Number.isFinite).slice(0,30);
chart&&chart.destroy();chart=null;$("#out").innerHTML="";if(!d.length){$("#gen").textContent="Тоон утга оруулна уу.";return}
const css=getComputedStyle(document.documentElement),g={display:C.grid,color:css.getPropertyValue("--ln")},round=/pie|dough/.test(T),q=JSON.stringify;
Chart.defaults.color=css.getPropertyValue("--mu");
const nm=(C.l||"").split(",").map(v=>v.trim());let labels=d.map((_,i)=>nm[i]||i+1+"-р"),type=T,x=C.x,y=C.y,body;
let set={label:"Өгөгдөл",data:d,borderColor:C.color,backgroundColor:round?[C.color,"#8b5cf6","#38bdf8","#94a3b8","#1e3a8a"]:C.color,borderWidth:+C.w,pointRadius:+C.p},sets=[set];
if(T=="scatter"){set.data=d.map((v,i)=>({x:i+1,y:v}));body=`plt.scatter(x, y, color="${C.color}", s=${C.p*C.p*4}, label="Өгөгдөл")`}
else if(T=="hist"){type="bar";const lo=Math.min(...d),step=(Math.max(...d)-lo)/5||1,n=[0,0,0,0,0];d.forEach(v=>n[Math.min(4,Math.floor((v-lo)/step))]++);labels=n.map((_,i)=>`${+(lo+i*step).toFixed(1)}…${+(lo+(i+1)*step).toFixed(1)}`);set.data=n;x="Интервал";y="Давтамж";body=`plt.hist(y, bins=5, color="${C.color}", edgecolor="white", label="Өгөгдөл")`}
else if(T=="box"){type="bar";const s=[...d].sort((a,b)=>a-b),Q=f=>{const h=(s.length-1)*f,l=Math.floor(h);return s[l]+(h-l)*((s[l+1]??s[l])-s[l])},a=Q(.25),m=Q(.5),b=Q(.75),k=1.5*(b-a),inn=s.filter(v=>v>=a-k&&v<=b+k),t=(b-a||1)*.02;labels=["Өгөгдөл"];
const bar=(label,v,pct,col)=>({label,data:[v],backgroundColor:col,barPercentage:pct,grouped:false});
sets=[bar("Median",[m-t,m+t],.6,"#f59e0b"),bar("Q1–Q3",[a,b],.6,C.color),bar("Whisker",[Math.min(a,inn[0]),Math.max(b,inn.at(-1))],.04,C.color),{type:"line",label:"Outlier",showLine:false,pointRadius:+C.p,data:s.filter(v=>v<a-k||v>b+k).map(v=>({x:"Өгөгдөл",y:v}))}];x="";body=`plt.boxplot(y)`}
else if(round)body=`plt.pie(y, labels=x, autopct="%1.0f%%"${T=="doughnut"?', wedgeprops={"width": 0.4}':""})`;
else if(T=="bar")body=`plt.bar(x, y, color="${C.color}", label="Өгөгдөл")`;
else body=`plt.plot(x, y, color="${C.color}", linewidth=${C.w}, marker="o", markersize=${C.p*2}, label="Өгөгдөл")`;
chart=new Chart($("#cv"),{type,data:{labels,datasets:sets},options:{maintainAspectRatio:false,animation:false,plugins:{title:{display:true,text:C.title},legend:{display:C.legend}},scales:round?{}:{x:{grid:g,title:{display:!!x,text:x}},y:{beginAtZero:T=="bar"||T=="hist",grid:g,title:{display:true,text:y}}}}});
const nox=T=="hist"||T=="box",xs=T=="scatter"?d.map((_,i)=>i+1):labels;
$("#gen").innerHTML=code(`import matplotlib.pyplot as plt\n${nox?"":`x = ${q(xs)}\n`}y = ${q(d)}\n${body}\nplt.title(${q(C.title)})\n${round?"":`${T=="box"?"":`plt.xlabel(${q(T=="hist"?x:C.x)})\n`}plt.ylabel(${q(y)})\n${C.grid?"plt.grid(True)\n":""}`}${C.legend&&T!="box"?"plt.legend()\n":""}plt.show()`)}
function clock(){const e=$("#clock");e&&(e.textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,"0")}`)}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
if(b.dataset.l){open_(b.dataset.l);tab="theory";clearInterval(timer);timer=null;left=5400;save();render();scrollTo(0,0)}
else if(b.dataset.tab){tab=b.dataset.tab;render()}
else if("copy"in b.dataset){const p=b.nextElementSibling,sel=()=>{getSelection().selectAllChildren(p);b.textContent="Сонгогдлоо, хуулна уу"};navigator.clipboard?navigator.clipboard.writeText(p.textContent).then(()=>b.textContent="Хуулагдлаа",sel):sel()}
else if(b.id=="menu")$("#side").classList.toggle("hide");
else if(b.id=="theme"){A.dark=!A.dark;save();document.documentElement.classList.toggle("dark",A.dark);tab=="chart"&&draw()}
else if(b.id=="done"||b.id=="mark"){S[b.id]=!S[b.id];save();render()}
else if(b.id=="png"){const u=chart.toBase64Image();$("#out").innerHTML=`<p>Зургийг удаан дарж (эсвэл баруун товчоор) хадгална уу.</p><img src="${u}" alt="Графикийн PNG">`}
else if(b.id=="grade"){let n=0;L.quiz.forEach((q,i)=>{const c=$(`input[name=q${i}]:checked`),ok=c&&+c.value==q[2];ok&&n++;$("#f"+i).textContent=(ok?"Зөв. ":`Буруу. Зөв нь: ${q[1][q[2]]}. `)+q[3]});S.best=Math.max(n,S.best||0);save();$("#score").textContent=`Оноо: ${n}/${L.quiz.length}`}
else if(b.id=="start"){if(timer){clearInterval(timer);timer=null}else timer=setInterval(()=>{left=Math.max(0,left-1);clock()},1000)}
else if(b.id=="reset"){clearInterval(timer);timer=null;left=5400;clock()}});
document.addEventListener("input",e=>{const k=e.target.dataset.c;if(e.target.id=="note"){S.note=e.target.value;save()}else if(k){C[k]=e.target.type=="checkbox"?e.target.checked:e.target.value;draw()}});
document.documentElement.classList.toggle("dark",A.dark);render();
