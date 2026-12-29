let home=true;
const lessonRender=render;
function homeRender(){chart&&chart.destroy();chart=null;tab="theory";side();
const all=Object.entries(A.l),done=all.filter(([,v])=>v.done).length,sc=LESSONS.filter(l=>A.l[l.id]?.best!=null).map(l=>A.l[l.id].best/l.quiz.length*100);
const date=d=>{if(!A.start)return"";const t=new Date(A.start+"T12:00:00");t.setDate(t.getDate()+d-1);return`${t.getMonth()+1}/${t.getDate()}`};
$("#main").innerHTML=`<h1>Dashboard</h1><div class="box"><b>${done}/18 хичээл дууссан (${Math.round(done/18*100)}%)</b><progress max="18" value="${done}"></progress>Үлдсэн: ${18-done}. Шалгалтын дундаж: ${sc.length?Math.round(sc.reduce((a,b)=>a+b)/sc.length)+"%":"—"}<br>Сүүлд үзсэн: ${L.id}. ${L.title}<div class="row"><button class="on" data-l="${L.id}">Continue Learning</button></div></div>
<h2>Хичээл хайх</h2><input id="q" type="search" placeholder="Жишээ: histogram" aria-label="Хичээл хайх" style="width:100%"><div id="found" class="row"></div>
<h2>35 хоногийн календарь</h2><label>Эхлэх өдөр <input type="date" id="startday" value="${A.start||""}"></label><div class="cal">${Array.from({length:35},(_,i)=>{const d=i+1,n=(d+1)/2;return d%2?`<button data-l="${n}" class="${A.l[n]?.done?"on":""}" aria-label="${d}-р өдөр, ${n}-р хичээл">${date(d)||d+"-р өдөр"}<br><b>№${n}${A.l[n]?.done?" ✓":""}</b></button>`:`<div>${date(d)||d+"-р өдөр"}<br>амралт</div>`}).join("")}</div>`;find("")}
function find(q){const s=q.trim().toLowerCase();$("#found").innerHTML=s?LESSONS.filter(l=>(l.title+l.intro+l.theory+l.code).toLowerCase().includes(s)).map(l=>`<button data-l="${l.id}">${l.id}. ${l.title}</button>`).join("")||"Илэрц алга. Өөр үг оруулна уу.":""}
render=function(){if(home)return homeRender();lessonRender();$("#main").insertAdjacentHTML("beforeend",`<div class="row">${L.id>1?`<button data-l="${L.id-1}">Өмнөх хичээл</button>`:""}${L.id<18?`<button data-l="${L.id+1}">Дараагийн хичээл</button>`:""}</div>`)};
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.l)home=false;if(b.id=="home"){home=true;clearInterval(timer);timer=null;render();scrollTo(0,0)}},true);
document.addEventListener("input",e=>{if(e.target.id=="q")find(e.target.value);if(e.target.id=="startday"){A.start=e.target.value;save();render()}});
render();
