const STORAGE_KEY="as91934_app_state_v1";
const DEFAULT_STATE={completedLessons:{},quizScores:{},notes:"",savedFields:{},lastModule:"tectonics",lastLesson:"plates"};
let state=loadState();

function loadState(){try{return {...DEFAULT_STATE,...(JSON.parse(localStorage.getItem(STORAGE_KEY))||{})}}catch(e){return {...DEFAULT_STATE}}}
function saveState(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state));updateDashboard()}
function lessonKey(m,l){return m+":"+l}
function allLessons(){return COURSE.modules.flatMap(m=>m.lessons.map(l=>({...l,moduleId:m.id,moduleTitle:m.title})))}
function completedCount(){return Object.values(state.completedLessons).filter(Boolean).length}
function overallPercent(){const total=allLessons().length;return total?Math.round(completedCount()/total*100):0}

function renderNav(){
 const nav=document.getElementById("mainNav");nav.innerHTML="";
 const dash=document.createElement("button");dash.textContent="Dashboard";dash.id="nav-dashboard";dash.onclick=showDashboard;nav.appendChild(dash);
 COURSE.modules.forEach(module=>{const b=document.createElement("button");b.textContent=module.title;b.id="nav-"+module.id;b.onclick=()=>showModule(module.id,module.lessons[0].id);nav.appendChild(b)})
}
function setNavActive(id){document.querySelectorAll("#mainNav button").forEach(b=>b.classList.remove("active"));const el=document.getElementById("nav-"+id);if(el)el.classList.add("active")}
function showDashboard(){dashboardPage.classList.add("active-page");modulePage.classList.remove("active-page");setNavActive("dashboard");updateDashboard()}
function showModule(moduleId,lessonId){
 const module=COURSE.modules.find(m=>m.id===moduleId),lesson=module.lessons.find(l=>l.id===lessonId)||module.lessons[0];
 state.lastModule=moduleId;state.lastLesson=lesson.id;saveState();
 modulePage.innerHTML="";
 const heading=document.createElement("div");heading.className="panel";heading.innerHTML=`<p class="eyebrow">${module.title}</p><h2>${lesson.title}</h2><p>${module.summary}</p>`;modulePage.appendChild(heading);
 const ln=document.createElement("div");ln.className="lesson-nav";
 module.lessons.forEach(l=>{const b=document.createElement("button");b.textContent=(state.completedLessons[lessonKey(module.id,l.id)]?"✓ ":"")+l.title;if(l.id===lesson.id)b.classList.add("active");b.onclick=()=>showModule(module.id,l.id);ln.appendChild(b)});modulePage.appendChild(ln);
 const card=document.createElement("div");card.className="lesson-card";card.innerHTML=lesson.html||"";modulePage.appendChild(card);hydrateSavedFields(card);
 if(lesson.simulator==="tectonic")card.appendChild(buildTectonicSimulator());
 if(lesson.simulator==="glacial")card.appendChild(buildGlacialSimulator());
 if(lesson.quiz&&lesson.quiz.length){const qwrap=document.createElement("div");qwrap.className="panel";qwrap.innerHTML="<h3>Checkpoint quiz</h3>";renderQuiz(qwrap,module.id,lesson);modulePage.appendChild(qwrap)}
 const done=document.createElement("div");done.className="complete-row";
 const doneBtn=document.createElement("button");doneBtn.className="primary-btn";doneBtn.textContent=state.completedLessons[lessonKey(module.id,lesson.id)]?"Mark as not complete":"Mark lesson complete";
 doneBtn.onclick=()=>{const key=lessonKey(module.id,lesson.id);state.completedLessons[key]=!state.completedLessons[key];saveState();showModule(module.id,lesson.id)};done.appendChild(doneBtn);
 if(state.completedLessons[lessonKey(module.id,lesson.id)]){const badge=document.createElement("span");badge.className="complete-badge";badge.textContent="✓ Completed";done.appendChild(badge)}
 modulePage.appendChild(done);dashboardPage.classList.remove("active-page");modulePage.classList.add("active-page");setNavActive(module.id);window.scrollTo({top:0,behavior:"smooth"});
}
function renderQuiz(container,moduleId,lesson){
 const saved=state.quizScores[lessonKey(moduleId,lesson.id)];
 lesson.quiz.forEach((q,qi)=>{const d=document.createElement("div");d.className="quiz-q";d.innerHTML=`<strong>${qi+1}. ${q[0]}</strong>`;
 q[1].forEach((opt,oi)=>{const lab=document.createElement("label");lab.innerHTML=`<input type="radio" name="${moduleId}-${lesson.id}-${qi}" value="${oi}"> ${opt}`;d.appendChild(lab)});
 const fb=document.createElement("div");fb.className="feedback";fb.id=`fb-${moduleId}-${lesson.id}-${qi}`;d.appendChild(fb);container.appendChild(d)});
 const btn=document.createElement("button");btn.className="primary-btn";btn.textContent="Check answers";
 const scoreBox=document.createElement("div");scoreBox.className="score-box";scoreBox.style.display=saved?"block":"none";if(saved)scoreBox.textContent=`Last saved score: ${saved.score} / ${saved.total}`;
 btn.onclick=()=>{let score=0;lesson.quiz.forEach((q,qi)=>{const selected=document.querySelector(`input[name="${moduleId}-${lesson.id}-${qi}"]:checked`),fb=document.getElementById(`fb-${moduleId}-${lesson.id}-${qi}`);if(selected&&+selected.value===q[2]){score++;fb.className="feedback show correct";fb.textContent=q[3]}else{fb.className="feedback show incorrect";fb.textContent="Review this one. "+q[3]}});state.quizScores[lessonKey(moduleId,lesson.id)]={score,total:lesson.quiz.length,attemptedAt:new Date().toISOString()};saveState();scoreBox.textContent=`Score: ${score} / ${lesson.quiz.length}`;scoreBox.style.display="block"};
 container.appendChild(btn);container.appendChild(scoreBox);
}
function updateDashboard(){
 overallProgress.style.width=overallPercent()+"%";progressText.textContent=overallPercent()+"% complete";moduleGrid.innerHTML="";
 COURSE.modules.forEach(module=>{const total=module.lessons.length,done=module.lessons.filter(l=>state.completedLessons[lessonKey(module.id,l.id)]).length,pct=Math.round(done/total*100);
 const card=document.createElement("div");card.className="module-card";card.innerHTML=`<h3>${module.title}</h3><div class="status">${done} / ${total} lessons complete</div><div class="progress-bar"><span style="width:${pct}%"></span></div><p>${module.summary}</p>`;
 const b=document.createElement("button");b.className="ghost-btn";b.textContent=done===0?"Start module":"Continue module";const next=module.lessons.find(l=>!state.completedLessons[lessonKey(module.id,l.id)])||module.lessons[module.lessons.length-1];b.onclick=()=>showModule(module.id,next.id);card.appendChild(b);moduleGrid.appendChild(card)});
 renderRevisionTargets();
}
function renderRevisionTargets(){
 revisionTargets.innerHTML="";const targets=[];
 Object.entries(state.quizScores).forEach(([key,val])=>{if(val.total&&val.score/val.total<.75){const [m,l]=key.split(":"),module=COURSE.modules.find(x=>x.id===m),lesson=module?.lessons.find(x=>x.id===l);if(lesson)targets.push(`${module.title}: ${lesson.title}`)}});
 if(!targets.length){const li=document.createElement("li");li.textContent=Object.keys(state.quizScores).length?"No low quiz scores saved yet.":"Complete quizzes to generate revision targets.";revisionTargets.appendChild(li)}else targets.slice(0,6).forEach(t=>{const li=document.createElement("li");li.textContent=t;revisionTargets.appendChild(li)});
}
function hydrateSavedFields(root){
 root.querySelectorAll("[data-save]").forEach(el=>{const key=el.dataset.save;if(state.savedFields[key])el.value=state.savedFields[key]});
 root.querySelectorAll(".save-field").forEach(btn=>{btn.onclick=()=>{const key=btn.dataset.field,el=root.querySelector(`[data-save="${key}"]`);state.savedFields[key]=el.value;saveState();btn.textContent="Saved";setTimeout(()=>btn.textContent="Save response",1200)}})
}
function level(x){return x<25?"Low":x<50?"Moderate":x<75?"Strong":"Very strong"}

function buildTectonicSimulator(){
 const wrap=document.createElement("div");wrap.className="panel";wrap.innerHTML=`<h3>Tectonic process simulator</h3><p>Conceptual model only.</p><div class="sim-grid"><div>
 <div class="control"><strong>Plate movement</strong><input id="pmove" type="range" min="1" max="10" value="5"><span id="pmoveV">5</span>/10</div>
 <div class="control"><strong>Compression</strong><input id="compress" type="range" min="1" max="10" value="5"><span id="compressV">5</span>/10</div>
 <div class="control"><strong>Fault locking</strong><input id="lock" type="range" min="0" max="10" value="5"><span id="lockV">5</span>/10</div><button class="primary-btn" id="runTect">Run system</button></div>
 <div><div class="scene tect-scene"><div class="plate left-plate" id="lp"></div><div class="plate right-plate" id="rp"></div><div class="fault"></div><div class="mountain" id="mountain"></div></div>
 <div class="meters"><div class="meter"><strong>Uplift potential</strong><div class="bar"><div class="fill" id="upliftFill"></div></div><span id="upliftTxt">Not tested</span></div>
 <div class="meter"><strong>Stored stress</strong><div class="bar"><div class="fill" id="stressFill"></div></div><span id="stressTxt">Not tested</span></div></div><div class="callout tect" id="tectExplain">Adjust the settings and run the system.</div></div></div>`;
 setTimeout(()=>{["pmove","compress","lock"].forEach(id=>{const el=document.getElementById(id),v=document.getElementById(id+"V");el.oninput=()=>v.textContent=el.value});
 runTect.onclick=()=>{const m=+pmove.value,c=+compress.value,l=+lock.value,up=Math.min(100,Math.round((m*.4+c*.6)*10)),st=Math.min(100,Math.round((m*.45+l*.55)*10));
 lp.style.transform=`translateX(${c*1.7}px)`;rp.style.transform=`translateX(-${c*1.7}px)`;mountain.style.borderBottomWidth=(up*1.02)+"px";upliftFill.style.width=up+"%";stressFill.style.width=st+"%";upliftTxt.textContent=`${level(up)} (${up}%)`;stressTxt.textContent=`${level(st)} (${st}%)`;
 let txt=`<strong>Interpretation:</strong> Uplift potential is ${level(up).toLowerCase()}. Stored stress is ${level(st).toLowerCase()}. `;if(c>=7)txt+="Strong compression increases deformation and uplift. ";if(l>=7)txt+="Strong fault locking allows more stress to build. ";if(st>=75)txt+="If rupture occurs, stored energy would be released as an earthquake.";tectExplain.innerHTML=txt}},0);return wrap;
}
function buildGlacialSimulator(){
 const wrap=document.createElement("div");wrap.className="panel";wrap.innerHTML=`<h3>Abrasion and plucking simulator</h3><div class="sim-grid"><div>
 <div class="control"><strong>Ice thickness</strong><input id="thickness" type="range" min="1" max="10" value="5"><span id="thicknessV">5</span>/10</div>
 <div class="control"><strong>Glacier speed</strong><input id="speed" type="range" min="1" max="10" value="5"><span id="speedV">5</span>/10</div>
 <div class="control"><strong>Basal debris</strong><input id="debris" type="range" min="0" max="10" value="5"><span id="debrisV">5</span>/10</div>
 <div class="control"><strong>Meltwater / refreezing</strong><input id="melt" type="range" min="0" max="10" value="5"><span id="meltV">5</span>/10</div>
 <div class="control"><strong>Bedrock fractures</strong><input id="fracture" type="range" min="0" max="10" value="5"><span id="fractureV">5</span>/10</div><button class="primary-btn" id="runGlacier">Run glacier</button></div>
 <div><div class="scene glacier-scene"><div class="bed"></div><div class="glacier" id="glacier"><div class="rock" style="left:18%;bottom:4px"></div><div class="rock" style="left:35%;bottom:7px"></div><div class="rock" style="left:53%;bottom:5px"></div><div class="rock" style="left:68%;bottom:6px"></div></div>
 <div class="scratch" id="sa" style="left:20%;bottom:86px;width:135px;transform:rotate(4deg)"></div><div class="scratch" id="sb" style="left:39%;bottom:68px;width:150px;transform:rotate(-3deg)"></div><div class="scratch" id="sc" style="left:52%;bottom:48px;width:110px;transform:rotate(2deg)"></div><div class="crack" style="left:70%"></div><div class="crack" style="left:73%;height:32px"></div><div class="plucked" id="plucked"></div></div>
 <div class="meters"><div class="meter"><strong>Abrasion strength</strong><div class="bar"><div class="fill" id="abrFill"></div></div><span id="abrTxt">Not tested</span></div><div class="meter"><strong>Plucking strength</strong><div class="bar"><div class="fill" id="plkFill"></div></div><span id="plkTxt">Not tested</span></div></div><div class="callout glac" id="glacExplain">Adjust the settings and run the glacier.</div></div></div>`;
 setTimeout(()=>{["thickness","speed","debris","melt","fracture"].forEach(id=>{const el=document.getElementById(id),v=document.getElementById(id+"V");el.oninput=()=>v.textContent=el.value});
 runGlacier.onclick=()=>{const t=+thickness.value,s=+speed.value,d=+debris.value,m=+melt.value,f=+fracture.value,a=Math.min(100,Math.round((t*.32+s*.34+d*.34)*10)),p=Math.min(100,Math.round((s*.20+m*.38+f*.42)*10));
 abrFill.style.width=a+"%";plkFill.style.width=p+"%";abrTxt.textContent=`${level(a)} (${a}%)`;plkTxt.textContent=`${level(p)} (${p}%)`;glacier.style.transform=`translateX(${s*4}px)`;["sa","sb","sc"].forEach(x=>document.getElementById(x).style.opacity=a/100);plucked.style.transform=p>55?`translate(${s*5}px,-55px)`:"translate(0,0)";
 let txt=`<strong>Interpretation:</strong> Abrasion is ${level(a).toLowerCase()}. Plucking is ${level(p).toLowerCase()}. `;if(t>=7)txt+="Thicker ice increases pressure at the glacier base. ";if(d>=7)txt+="More basal debris provides more material for scraping. ";if(m>=7)txt+="More meltwater/refreezing supports plucking. ";if(f>=7)txt+="More fractures provide weaknesses for blocks to be removed.";glacExplain.innerHTML=txt}},0);return wrap;
}

continueBtn.onclick=()=>showModule(state.lastModule,state.lastLesson);
saveGlobalNotes.onclick=()=>{state.notes=globalNotes.value;saveState();noteSaved.textContent="Saved";setTimeout(()=>noteSaved.textContent="",1200)};
resetProgressBtn.onclick=()=>{if(confirm("Reset all saved progress, quiz scores and notes on this device?")){state={...DEFAULT_STATE};localStorage.removeItem(STORAGE_KEY);globalNotes.value="";showDashboard()}};
globalNotes.value=state.notes||"";
renderNav();updateDashboard();showDashboard();
