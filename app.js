const $=id=>document.getElementById(id),pad=x=>String(x).padStart(2,'0'),clock=t=>Math.floor(t/60)+':'+pad(Math.floor(t%60)),fmt=(x,opts)=>x.toLocaleDateString('ru-RU',opts),dateKey=x=>x.getFullYear()+'-'+pad(x.getMonth()+1)+'-'+pad(x.getDate()),today=new Date(),key='dipika-v1'
let db=JSON.parse(localStorage.getItem(key)||'null')||{date:dateKey(today),days:{},pos:{},voice:true,day:0},day=db.day,page=0,w,id,group,list,total,timeline,current,idx,url,spoken='',pack,limit,awake,rest
function save(){db.day=day;localStorage.setItem(key,JSON.stringify(db))}
function date(n){let x=new Date(db.date+'T12:00:00');x.setDate(x.getDate()+n);return x}
function bounds(){limit=2100;day=Math.max(0,Math.min(day,limit-1))}
bounds();save()
function which(n){
 let week=1+Math.floor(n/7),g=Math.max(...Object.keys(source).map(Number).filter(a=>a<=week)),cycle=rot[g]
 return [week,g,cycle?cycle[(n-(g-1)*7)%cycle.length]:g]
}
function prepare(){
 ;[w,group,id]=which(day);list=lessons[id];total=0;timeline=[];rest=false
 list.forEach(([p,d,b,r],j)=>{for(let z=1;z<=r;z++)for(let side=1;side<=b;side++){
 timeline.push({p,d,b,r,j,z,side,start:total,end:total+d+10});total+=d+10
 }})
}
const ico=(path,size=20)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>'
const playIcon=ico('<path fill="currentColor" stroke="none" d="M6 3L21 12L6 21Z"/>'),timer=ico('<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'),book=ico('<path d="M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21"/>')
function scene(){
 let seed=17,rand=()=> (seed=seed*16807%2147483647)/2147483647
 let svg='<svg class="land" viewBox="0 0 1100 350" preserveAspectRatio="none"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#d1e0d7"/><stop offset=".53" stop-color="#ffdfb5"/><stop offset="1" stop-color="#a1c3bb"/></linearGradient><filter id="grain"><feTurbulence baseFrequency=".63" numOctaves="3" stitchTiles="stitch"/></filter></defs><rect width="1100" height="350" fill="url(#sky)"/><circle cx="809" cy="121" r="65" fill="#fff6d6"/>'
 for(let [k,c] of ['#e5ba93','#ccaa88','#91a696','#648c81','#386962'].entries()){
 let line='M0 255'
 for(let x=0;x<=1100;x+=4){
 let y=113+k*29+Math.sin(x*.015+k*4)*21+12*Math.cos(x*.03+k)+6*Math.sin(x*.065)+rand()*4
 y-=Math.max(0,x-940)*.49
 if(k>1)y+=Math.max(0,100-Math.abs(x-800)*.35)
 if(k==4)y-=rand()*10
 line+='L'+x+' '+Math.min(y,235+k*4)}
 svg+='<path fill="'+c+'" d="'+line+'L1100 '+(235+k*4)+'H0Z"/>'}
 for(let i=0;i<200;i++){let x=rand()*1100,y=252+rand()*100;svg+='<rect x="'+x+'" y="'+y+'" width="'+rand()*88+'" height="1" fill="'+(Math.abs(x-785)<72?'#fff4ce':'#699489')+'" opacity=".45"/>'}
 for(let i=0;i<110;i++){let x=835+rand()*290,y=357-(x-835)*.36+rand()*20,h=(x-825)*(.12+rand()*.53);svg+='<path fill="#214e48" d="M'+x+' '+(y-h)+'l-'+h*.13+' '+h+'h'+h*.26+'Z"/>'}
 svg+='<path d="M800 350Q950 337 1100 235V350Z" fill="#214e48"/>'
 for(let [x,y] of [[641,77],[674,58],[708,81],[626,102]])svg+='<path d="M'+x+' '+y+'q7 -2 12 5q3 -8 12 -8" stroke="#435e53" stroke-width="2" fill="none"/>'
 return svg+'<rect width="100%" height="100%" filter="url(#grain)" opacity=".13"/></svg>'
}
const land=scene()
function popup(title,s){if(!v.paused)v.pause();info.innerHTML='<div class="inside"><div class="spread top"><h3>'+title+'</h3><button onclick="info.close()" aria-label="Закрыть">✕</button></div>'+s+'</div>';if(!info.open)info.showModal();info.scrollTop=0}
function about(){popup('О программе',`<p>Б. К. С. Айенгар, «Йога Дипика. Прояснение йоги», приложение I. Календарь охватывает ровно 300 недель с выбранной даты. Один день открывает один ролик из фотографий книги. Инструкции звучат голосом устройства и в отдельных записях. Краткие подсказки пересказывают технику. Полный текст можно открыть во время занятия.</p>
<p>Недели 1–30, 31–78 и 79–300 соответствуют трём курсам. Перечень недели повторяется ежедневно, если не дано деление по дням. Для недель закрепления выбран один из пройденных комплексов или чередование. Варианты «или» представлены одним вариантом. Дополнительные схемы после отдельных курсов не заменяют основные недели.</p>
<p>В файле нет недель 206–225. Здесь повторяется комплекс 201–205. В разделе 226–250 автор ссылается на Раджакапотасану (551) в плане 200-й недели, где её нет. До неё использован список 201–205, с Хануманасаны — список 191–200.</p>
<p>Программа завершается на неделе 300. Итоговая схема автора приведена ниже для справки.</p>
<p>Таймер ориентировочный. На подготовку даётся 10 секунд, для многих поз без времени в плане отведено 15–20 секунд. Время можно прервать. Повторы и связки в ролике упрощены. Полные указания доступны в плане недели и технике.</p>
<h3>Дополнительные схемы</h3><p>Оригинальные варианты распределения по дням для уже освоивших соответствующую часть курса.</p>${extra.map((a,i)=>'<details><summary style="padding:9px;cursor:pointer">'+['После первого курса','После второго курса','После 180-й недели','После третьего курса'][i]+'</summary>'+a.map(x=>x.endsWith('день недели')?'<b>'+x+'</b>':'<p>'+x+'</p>').join('')+'</details>').join('')}<h3 style="margin-top:24px">Перед практикой</h3><p>Начинающим следует избегать стоек на голове и плечах, лотоса и форсированного дыхания. Сложные позы осваивайте с квалифицированным преподавателем. При боли или головокружении остановитесь. <a target="_blank" href="https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety">NCCIH</a></p>`+notes.map(x=>'<p>'+x+'</p>').join(''))}
function original(){popup('План из книги',source[group].map((x,i)=>i?'<p>'+x+'</p>':'<b>'+x+'</b>').join('')+(rot[group]?'<div class="panel">Вариант на этот день — '+(id===401?'важные асаны первого курса':id===402?'важнейшие асаны второго курса':id>=410?'повторение курса с дополнениями':'комплекс недели '+id)+'.</div>':'')+'<button class="link" onclick="about()">Как устроен календарь</button>')}
function readTechnique(p){if(!window.speechSynthesis)return;speechSynthesis.cancel();for(let line of poses[p][2]){for(let sentence of line.replace(/\(фото [^)]+\)/g,'').split(/(?<=[.!?]) (?=[А-ЯЁ])/)){let u=new SpeechSynthesisUtterance(sentence);u.lang='ru-RU';u.rate=.93;speechSynthesis.speak(u)}}}
const player=$('player'),v=$('v'),info=$('info'),main=$('main'),nav=$('nav'),seek=$('seek')
info.onclose=()=>{if(!player.open||v.paused)silence()}
function go(n){day=Math.min(limit-1,Math.max(0,Math.floor(n)||0));page=0;save();draw();window.scrollTo(0,0)}
function tab(n){page=n;draw();window.scrollTo(0,0)}
function draw(){
 prepare()
 nav.innerHTML=['Практика','Программа','Асаны','Питание','Прогресс'].map((x,i)=>'<button class="'+(page===i?'active':'')+'" onclick="tab('+i+')">'+x+'</button>').join('')
 if(page===1)return calendar()
 if(page===2)return atlas();if(page===3)return meals();if(page===4)return progress()
 let first=day-day%7,d=date(day),pos=db.pos[day]||0
 let note=group===206?'В книге пропущены недели 206–225. Здесь повторяется комплекс 201–205.':group===226?'В плане есть неоднозначная ссылка на неделю 200. Принятое решение описано в разделе «О курсе».':rest?'Сегодня можно полностью отдохнуть. Ниже — необязательная практика из книги.':rot[group]||[7,13,18].includes(group)?'Неделя закрепления. В книге нет отдельного списка на этот день. Показан вариант повторения.':''
 main.innerHTML=`<section class="hero">${land}<div class="label">Курс ${w<=30?'I':w<=78?'II':'III'}　·　Неделя ${w} из 300</div><h1>${rest?'День отдыха':'День '+(day+1)}</h1><div class="row">${timer} ${Math.floor(total/60)} мин${total%60?' '+total%60+' с':''}　·　${list.length} ${list.length%10===1&&list.length%100!==11?'этап':list.length%10>=2&&list.length%10<=4&&!(list.length%100>=12&&list.length%100<=14)?'этапа':'этапов'}</div><button class="primary" onclick="${rest&&!db.days[day]?'markRest()':'start()'}">${rest&&!db.days[day]?'Отметить отдых':playIcon+(pos?'Продолжить · '+clock(pos):db.days[day]?'Повторить занятие':'Начать занятие')}</button></section>
<section class="week"><div class="spread" style="margin-bottom:12px"><small>За неделю · ${count(first,first+7)} из 7</small><button class="link" onclick="tab(4)">Мой прогресс · ${count(0,limit)} / 2100</button></div><div class="spread"><div class="row"><button class="round" onclick="go(day-7)" ${w===1?'disabled':''} aria-label="Предыдущая неделя">‹</button><b>${fmt(d,{day:'numeric',month:'long',year:'numeric'})}</b><button class="round" onclick="go(day+7)" ${first+7>=limit?'disabled':''} aria-label="Следующая неделя">›</button></div><button class="round" onclick="go(Math.round((new Date(dateKey(today)+'T12:00:00')-date(0))/86400000))">Сегодня</button></div>
<div class="days">${Array.from({length:Math.min(7,limit-first)},(_,i)=>{let n=first+i;return `<button class="day ${day===n?'sel':''} ${db.days[n]?'done':''}" onclick="go(${n})"><span>${fmt(date(n),{weekday:'short'})}</span><strong>${date(n).getDate()}</strong></button>`}).join('')}</div></section>
${note?'<div class="tag">'+note+'</div>':''}
${db.days[day]?'<div class="panel spread">✓ '+(db.days[day]==='rest'?'День отдыха':'Занятие завершено')+'<button onclick="delete db.days[day];save();draw()">Отменить</button></div>':''}
<div class="spread section"><h2>План занятия</h2><button class="round" onclick="original()">${book} В книге</button></div>
${rest?'<button class="primary" onclick="start()">Открыть практику</button>':''}
${list.map(([p,d,b,r],i)=>`<div class="item"><small>${pad(i+1)}</small><img alt="" src="${photoURLs[poses[p][1]]}" loading="lazy"><button style="text-align:left" class="grow" onclick="tech(${p})"><b>${poses[p][0]}</b><small>${r>1?r+' × ':''}${clock(d)}${b===2?' на сторону':''} · Техника</small></button><button class="round" aria-label="Начать с этапа ${i+1}" onclick="start(${timeline.find(x=>x.j===i).start})">${playIcon}</button></div>`).join('')}
<small>Время ориентировочное. На каждый переход добавлено 10 секунд.</small>`
}
function markRest(){db.days[day]='rest';save();draw()}
function count(a,b){return Object.keys(db.days).filter(k=>+k>=a&&+k<b&&db.days[k]===true).length}
function calendar(y=Math.floor((w-1)/30)){
 let cards=''
 for(let j=y*30;j<y*30+30;j++){
 let n=j*7,[week,g]=which(n),q=count(n,n+7)
 cards+=`<button class="tile ${week===w?'sel':''}" onclick="go(${n})"><b>Неделя ${week}</b><br><small>${fmt(date(n),{day:'numeric',month:'short'})} · ${g===206?'Повтор*':rot[g]?'Повтор':'Курс '+(week<=30?1:week<=78?2:3)}</small><div class="bar"><div style="width:${100*q/7}%"></div></div><small>${q} / 7</small></button>`}
 main.innerHTML=`<h2>300 недель практики</h2><div class="row wrap section">${Array.from({length:10},(_,i)=>'<button class="round '+(i===y?'sel':'')+'" onclick="calendar('+i+')">'+(30*i+1)+'–'+(30*i+30)+'</button>').join('')}</div><div class="spread wrap panel"><label>Начало курса <input type="date" value="${db.date}" onchange="if(this.value){db.date=this.value;save();calendar(${y})}"></label><label>День <input style="width:94px" type="number" min="1" max="2100" value="${day+1}" onchange="if(this.value)go(Math.floor(this.value)-1)"> из 2100</label></div>${y===6||y===7?'<p>* В книге отсутствуют недели 206–225. В календаре повторяется блок 201–205.</p>':''}<div class="grid">${cards}</div>`
}
function progress(){
 let keys=Object.keys(db.days).map(Number).filter(i=>i<limit).sort((a,b)=>b-a),n=keys.filter(i=>db.days[i]!=='rest').length
 main.innerHTML=`<h2>Моя практика</h2><div class="panel"><h3>Занятий пройдено — ${n}</h3><p>Выполнено ${(100*n/limit).toFixed(2)}% · Осталось ${limit-n} из 2100</p><div class="bar"><div style="width:${100*n/limit}%"></div></div></div>${[[0,210],[210,546],[546,2100]].map(([a,b],i)=>`<div class="item"><b>Курс ${i+1}</b><span class="grow"></span>${count(a,b)} из ${b-a}</div>`).join('')}<p>Прогресс хранится в этом браузере. Сохраните копию перед сменой устройства или очисткой данных.</p><div class="row wrap"><button class="round" onclick="backup()">Сохранить копию</button><button class="round" onclick="pick.click()">Восстановить</button><input id="pick" hidden type="file" accept=".json" onchange="restore(this.files[0])"></div><h3 class="section">Мои дни</h3>${keys.map(i=>'<button class="item" onclick="go('+i+')">✓ День '+(i+1)+' · '+fmt(date(i))+(db.days[i]==='rest'?' · Отдых':'')+'</button>').join('')||'Пока нет завершённых занятий.'}`
}
function backup(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:'application/json'}));a.download='dipika.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
async function restore(f){if(!f)return;try{let x=JSON.parse(await f.text());if(!Object.values(x.days).every(a=>a===true||a==='rest')||!/^20\d\d-\d\d-\d\d$/.test(x.date)||isNaN(Date.parse(x.date))||![x.days,x.pos].every(o=>o&&Object.keys(o).every(k=>/^\d{1,4}$/.test(k)&&+k<2557))||!Object.values(x.pos).every(Number.isFinite)||!Number.isInteger(x.day))throw Error();if(confirm('Заменить текущий прогресс данными копии?')){db=x;day=db.day;bounds();go(day)}}catch{alert('Не удалось прочитать копию прогресса.')}}


function start(t=db.pos[day]||0){
 popup('Перед занятием',`<p>Это видеоряд из фотографий Айенгара. Таймер помогает следить за временем, но не оценивает готовность тела.</p><div class="tag">Начинающим стоит пропускать стойки на плечах и голове, лотос и форсированное дыхание. Сложные позы выполняйте только после обучения с преподавателем. При боли остановитесь.</div><p>Кнопка ▶| пропускает позу. Голос даёт краткие ориентиры, без полного разбора входа и выхода. Изучите технику заранее. Откройте «Технику», чтобы поставить видео на паузу и прочитать инструкцию.</p>${list.some(a=>a[0]>=593)?'<p>'+notes.slice(1).join(' ')+'</p>':''}<div class="row wrap"><button id="begin" class="primary" disabled>Подготовка видео…</button>${t?'<button class="round" id="again" disabled>С начала</button>':''}</div>`)
 let b=$('begin'),a=$('again'),selected=id
 if(!pack)pack=fetch('video.bin').then(r=>{if(!r.ok)throw Error();return r.blob()})
 pack.then(data=>{
 if(!b.isConnected||selected!==id)return
 if(url)URL.revokeObjectURL(url)
 url=URL.createObjectURL(new Blob(film[id].map(([l,r])=>data.slice(l,r)),{type:'video/mp4'}))
 v.src=url;v.load()
 b.textContent=t?'С позиции '+clock(t):'Смотреть занятие';b.disabled=false;b.onclick=()=>run(t)
 if(a){a.disabled=false;a.onclick=()=>run(0)}
 }).catch(()=>{pack=null;b.disabled=false;b.textContent='Загрузить ещё раз';b.onclick=()=>start(t)})
}
function run(t){
 initSound();info.close();player.showModal();seek.max=total;spoken='';idx=-1;voiceLabel()
 v.currentTime=Math.min(t,total-1);update();resume()
}
function resume(){initSound();v.play().catch(()=>{if(player.open&&!v.paused)return;$('cue').textContent='Нажмите воспроизведение. Если браузер не поддерживает MP4, откройте занятие в Safari или Chrome.'})}
function toggle(){if(v.paused)resume();else v.pause()}
function jump(t){silence();spoken='';v.currentTime=Math.max(0,Math.min(total,t));update()}
function move(dir){let k=current.j+dir;if(k>=list.length){finish();return}jump(timeline.find(x=>x.j===Math.max(k,0)).start)}
function voiceLabel(){$('sound').textContent=window.speechSynthesis?'Голос '+(db.voice?'вкл.':'выкл.'):'Без голоса'}
function voice(){silence();db.voice=!db.voice;save();voiceLabel();spoken='';window.speechSynthesis?.cancel();update()}
function update(){
 if(!player.open)return
 let t=v.currentTime,i=timeline.findIndex(x=>x.end>t);if(i<0)i=timeline.length-1
 let x=current=timeline[i],p=x.p,prep=t<x.start+10,side=x.b===2?(x.side===1?'Первая сторона':'Другая сторона'):'',rep=x.r>1?'Повтор '+x.z+' из '+x.r:'',name=poses[p][0]
 $('stamp').textContent='День '+(day+1)+' · '+(x.j+1)+' из '+list.length
 $('pose').textContent=name
 $('time').textContent=clock(Math.max(0,Math.ceil((prep?x.start+10:x.end)-t)))
 let special=p===601?(w>=9?'В плане указана задержка после вдоха. Только после освоения дыхания с преподавателем.':'Удджайи в Шавасане. Сверьтесь с техникой дыхания.'):p===602?(w>=26?'В плане указана антара кумбхака. Только после освоения с преподавателем.':'Удджайи без задержки дыхания.'):p===605&&[31].includes(id)?'Без задержки дыхания.':p===605&&[45,55,61,71].includes(id)?'В плане указана антара кумбхака. Только после освоения с преподавателем.':''
 let hint=instruction(p,x,special)
 let phase=prep&&t<x.start+3?'prepare':t>=x.end-4&&exitLine(p)?'exit':t>=x.start+13&&detail[p]?'hold':'cue'
 let line=phase==='prepare'?'Подготовка':phase==='exit'?exitLine(p):phase==='hold'?detail[p]:hint
 $('cue').textContent=[side,rep,line].filter(Boolean).join(' · ')
 $('motion').style.setProperty('--elapsed',(100*(t-x.start)/(x.end-x.start))+'%')
 $('elapsed').textContent=clock(t)+' / '+clock(total)
 $('up').textContent=timeline[i+1]?'Далее · '+(timeline[i+1].j===x.j?(x.b===2?'Смена стороны':'Повтор'):poses[timeline[i+1].p][0]):'Завершение'
 seek.value=t
 let token=i+'-'+phase
 if(!v.paused&&spoken!==token){
 spoken=token
 if(phase==='prepare')say(x.side===2?'Другая сторона':x.z>1?rep:name)
 else if(phase==='cue')speakCue(p,line)
 else say(line)
 }
 idx=i
 if(!v.ended&&Math.abs((db.pos[day]||0)-t)>3){db.pos[day]=Math.floor(t);save()}
}
v.ontimeupdate=update
v.onplay=()=>{musicPlay();$('play').innerHTML='Ⅱ';update();navigator.wakeLock?.request('screen').then(x=>awake=x).catch(()=>{})}
v.onpause=()=>{quiet();$('play').innerHTML=playIcon;window.speechSynthesis?.cancel();awake?.release();awake=null}
function stopFilm(){quiet();v.pause();window.speechSynthesis?.cancel();if(v.getAttribute('src')){v.removeAttribute('src');v.load()}draw()}
function finish(){
 v.pause()
 popup('Завершить занятие?',`<p>День ${day+1} · ${fmt(date(day))}</p><button class="primary" onclick="complete()">Отметить выполненным</button><button onclick="info.close()">Вернуться</button>`)
}
function complete(){player.close();db.days[day]=true;delete db.pos[day];save();info.close();popup('Практика завершена',`<p>День ${day+1} сохранён в прогрессе.</p><button class="primary" onclick="info.close();if(day+1===limit)tab(4);else go(day+1)">${day+1===limit?'Мой прогресс':'Следующий день'}</button>`)}
v.onended=finish
$('play').innerHTML=playIcon
draw()
