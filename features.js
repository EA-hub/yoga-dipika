function atlas(){
 main.innerHTML=`<div class="spread wrap"><h2>Справочник асан</h2><small>По разделам книги</small></div>
 <div class="panel row wrap"><input class="grow" type="search" id="query" placeholder="Название или номер раздела" aria-label="Поиск асан" oninput="findPose()"><select id="category" aria-label="Раздел" onchange="findPose()"><option value="all">Все асаны</option><option value="now">В этом занятии</option><option value="star">Избранное</option><option value="breath">Дыхание и замки</option></select></div><p id="matches"></p><div id="results" class="gallery"></div>`
 findPose()
}
function findPose(){
 const cat=$('category').value,term=$('query').value.toLowerCase().trim().replaceAll('ё','е')
 let entries=(cat==='now'?[...new Set(list.map(x=>x[0]))]:cat==='star'?(db.stars||[]):[...library,486].filter(p=>cat==='breath'?poses[p][3]>200:poses[p][3]<=200))
 .filter(p=>poses[p]&&(poses[p][0].toLowerCase().replaceAll('ё','е').includes(term)||term==poses[p][3]))
 $('matches').textContent='Найдено · '+entries.length
 $('results').innerHTML=entries.map(p=>`<article><button class="card" onclick="tech(${p})"><img loading="lazy" alt="" src="${photoURLs[poses[p][1]]}"><small>§ ${poses[p][3]}${p===486?'а':''}</small><br>${poses[p][0]}</button><button class="star" aria-label="Избранное" onclick="favourite(${p},this)">${star(p)}</button></article>`).join('')||'Здесь пока пусто. Выберите другой раздел или измените запрос.'
}
function star(p){return db.stars?.includes(p)?'★':'☆'}
function favourite(p,button){db.stars=db.stars||[];if(db.stars.includes(p))db.stars=db.stars.filter(x=>x!==p);else db.stars.push(p);save();button.textContent=star(p);if(page===2)findPose()}
function tech(p){
 const [name,img,lines,k]=poses[p],frames=[...new Set([img,...(plates[k]||[])])],a=intro[k]||[]
 popup(name,`<div class="spread"><small>§ ${k}${p===486?'а':''} · Б. К. С. Айенгар</small><button class="round" aria-label="Избранное" onclick="favourite(${p},this)">${star(p)}</button></div>
 <img id="plate" class="photo" src="${photoURLs[img]}" alt="${name}">${frames.length>1?'<div class="row wrap">'+frames.map(i=>'<button onclick="$(\'plate\').src=this.firstChild.src"><img style="height:52px;max-width:80px;object-fit:contain" src="'+photoURLs[i]+'" alt="Фото"></button>').join('')+'</div>':''}
 ${p===2?treeMotion():''}
 <div class="panel"><small>Ориентир для практики</small><p>${instruction(p,{},'')}</p><button class="round" onclick="sample(${p})">▶ Подсказка</button></div>
 ${a.length&&a[0]!==lines[0]&&!/^\d+\./.test(a[0])?'<details><summary>Описание из книги</summary>'+a.map(t=>'<p>'+t+'</p>').join('')+'</details>':''}
 <h3 class="section">Техника</h3>
 ${window.speechSynthesis?'<div class="row"><button class="round" onclick="silence();readTechnique('+p+')">Прослушать технику</button><button class="round" onclick="silence()">Стоп</button></div>':''}
 ${lines.map(t=>'<p>'+t+'</p>').join('')}`)
}
function treeMotion(){return `<details><summary>Анимация · руки во Врикшасане</summary><p>Пункт 4. Соедините ладони и вытяните руки над головой. Схема показывает только движение рук.</p><svg viewBox="0 0 240 245" style="width:100%;height:240px;background:#e5ece3;border-radius:20px" fill="none" stroke="#245447" stroke-linecap="round" stroke-width="10"><circle cx="120" cy="86" r="12" fill="#245447"/><path d="M120 103V158M100 109Q120 101 140 109M120 156L130 218L143 218M120 156L75 179L118 168" stroke-width="13"/><g stroke="#b66c41" stroke-width="7">${[1,-1].map(s=>`<g transform="translate(120 0) scale(${s} 1)"><path d="M20 108L48 126L4 110"><animate attributeName="d" dur="9s" repeatCount="indefinite" values="M20 108L48 126L4 110;M20 108L48 126L4 110;M20 108L49 88L4 73;M20 108L30 72L4 36;M20 108L12 69L4 24;M20 108L12 69L4 24;M20 108L30 72L4 36;M20 108L49 88L4 73;M20 108L48 126L4 110"/></path></g>`).join('')}</g></svg></details>`}
function meals(){
 main.innerHTML=`<h2>Питание и практика</h2><p class="muted">Рекомендации Айенгара из трёх разделов книги. Это взгляды автора, а не индивидуальное медицинское назначение.</p>
 <div class="panel"><h3>Когда заниматься после еды</h3><div class="mealgrid">${[['1 час','Минимум после совсем лёгкой еды до асан'],['4 часа','Минимум после плотной еды до асан'],['30 минут','От завершения асан до еды']].map(([a,b])=>'<div><h2>'+a+'</h2>'+b+'</div>').join('')}</div><small>Часть II · «Пища», пункт 5</small></div>
 <h3>До и после практики</h3><p>Для асан и пранаямы автор предпочитает пустой желудок. Если так заниматься трудно, он допускает чай, кофе, какао или молоко. После пранаямы он предлагает подождать полчаса перед лёгкой едой.</p>
 <div class="panel"><h3>Рассчитать время по книге</h3><div class="row wrap section"><select onchange="calc()" id="kind" aria-label="Тип события"><option value="60">Лёгкая еда</option><option value="240">Плотная еда</option><option value="30">Конец асан</option><option value="31">Конец пранаямы</option></select><input type="time" aria-label="Время события" value="${pad(today.getHours())}:${pad(today.getMinutes())}" id="mealAt" onchange="calc()"></div><b id="answer"></b></div>
 <h3>Принципы питания</h3><p><b>Выбор продуктов.</b> Айенгар описывает простую, свежую, питательную пищу. Советует избегать слишком острого, солёного, кислого, горького, обжигающе горячего и тяжёлого.</p><p><b>Умеренность.</b> Обращать внимание на голод, избегать и переедания, и недоедания. Соблюдать чистоту при приготовлении.</p><p><b>Вегетарианство.</b> Автор связывает его с духовной практикой. Это часть его философии. В программе нет ограничений по рациону.</p>
 ${[['Часть I · Чистота и умеренность',food.slice(0,4)],['Часть II · Пища',food.slice(4,5)],['Часть III · Чистота и пища',food.slice(5)]].map(([a,b])=>'<details><summary>'+a+' · текст книги</summary>'+b.map(t=>'<p>'+t+'</p>').join('')+'</details>').join('')}`
 calc()
}
function calc(){let [h,m]=$('mealAt').value.split(':').map(Number),k=+$('kind').value,n=h*60+m+(k===31?30:k);$('answer').textContent=isNaN(n)?'Укажите время':(k>31?'Асаны':k===31?'Лёгкая еда':'Еда')+' по книге — с '+pad(Math.floor(n/60)%24)+':'+pad(n%60)+(n>=1440?' следующего дня':'')}
const detail={1:'Подтяните мышцы бёдер. Удлините шею. Руки можно оставить вдоль тела.',2:'Сохраняйте равновесие. Дышите глубоко.',4:'Вытяните руки в одну линию. Дышите глубоко и равномерно.',8:'Удлиняйте боковую поверхность корпуса. Дышите равномерно.',14:'Лицо, грудь и согнутое колено направлены в одну сторону.',15:'Вытягивайте руки в стороны. Дышите глубоко.',26:'Удлиняйте позвоночник. Дышите в обычном ритме.',223:'Поддерживайте спину ладонями. Дышите равномерно.',244:'Вытяните руки в противоположную сторону от ног. Дышите спокойно.',592:'Отпустите нижнюю челюсть. Позвольте всему телу расслабиться.'}
function exitLine(p){return ({2:'Опустите руки. Вернитесь в Тадасану.',4:'На вдохе поднимите корпус.',8:'На вдохе выпрямите согнутую ногу.',15:'На вдохе выпрямите ногу.'})[p]}
function instruction(p,x,special){
 if(p===600||p===607)return 'Медитация. Сохраняйте устойчивое положение.'
 if(p===486)return 'Слегка подайте таз вперёд. С выдохом прогнитесь назад. Осваивайте с преподавателем.'
 let text=guide[p===601||p===602?203:poses[p][3]]
 return special?special+' '+text:text
}
// One clock for both tracks. No OS speech or second media element during practice.
let ctx,bed,voiceBus,duck,bedBuffer,program=[],active=[],origin=null,previewNode,reading=false
const packs=new Map(),decoded=new Map()
function setupMixer(){
 if(ctx)return
 ctx=new AudioContext()
 bed=ctx.createGain();duck=ctx.createGain();voiceBus=ctx.createGain()
 bed.connect(duck).connect(ctx.destination);voiceBus.connect(ctx.destination)
 ctx.onstatechange=()=>{if(ctx.state==='running'&&player.open&&!v.paused&&!v.seeking)syncMix()}
}
function initSound(){
 setupMixer()
 try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
 if(ctx.state!=='running')ctx.resume().catch(()=>{})
 setLevel(db.music??32)
}
function setLevel(n){
 db.music=Math.min(100,Math.max(0,+n||0));$('volume').value=db.music;$('level').textContent=db.music+'%'
 if(bed)bed.gain.setTargetAtTime(db.music/100,ctx.currentTime,.04)
 save()
}
function getBytes(file){
 if(!packs.has(file))packs.set(file,fetch(file).then(r=>{if(!r.ok)throw Error(file);return r.arrayBuffer()}).catch(e=>{packs.delete(file);throw e}))
 return packs.get(file)
}
const decoder=new OfflineAudioContext(1,1,22050)
async function piece(key){
 if(decoded.has(key))return decoded.get(key)
 let [part,from,to]=tracks[key],raw=await getBytes('ru'+part+'.bin')
 let data=await decoder.decodeAudioData(raw.slice(from,to))
 decoded.set(key,data);return data
}
function extraCue(p){
 if(p===601&&w>=9||p===602&&w>=26||p===605&&[45,55,61,71].includes(id))return 's1'
 if(p===602)return 's2'
 if(p===605&&id===31)return 's3'
}
async function prepareMix(items,button){
 const keys=new Set()
 const parts=items.map(x=>{
   const p=x.p,arr=[[0,x.side===2?'side':x.z>1?'repeat':'n'+p]]
   if(extraCue(p))arr.push([3,extraCue(p)])
   arr.push([3,'c'+p])
   if(detail[p])arr.push([13,'d'+p])
   if(exitLine(p))arr.push([x.end-x.start-4,'e'+p])
   for(const [,key] of arr)keys.add(key)
   return [x,arr]
 })
 for(const k of decoded.keys())if(!keys.has(k))decoded.delete(k)
 if(!bedBuffer)bedBuffer=await decoder.decodeAudioData((await getBytes('calm.mp3')).slice(0))
 let queue=Array.from(keys),done=0
 await Promise.all(Array.from({length:4},async()=>{
  while(queue.length&&button.isConnected){
    await piece(queue.shift());done++
    button.textContent='Подготовка звука · '+Math.round(100*done/keys.size)+'%'
  }
 }))
 if(!button.isConnected)return []
 const plan=[]
 for(const [x,arr] of parts){
   let free=x.start
   for(const [offset,key] of arr){
     const buffer=decoded.get(key),at=Math.max(x.start+offset,free)
     plan.push({buffer,at,key});free=at+buffer.duration+.09
   }
 }
 return plan
}
function quiet(){
 for(const src of active){try{src.stop()}catch{}src.disconnect()}
 active=[];origin=null
 if(duck){duck.gain.cancelScheduledValues(0);duck.gain.value=1}
}
function silence(){
 if(reading){window.speechSynthesis?.cancel();reading=false}
 if(previewNode){previewNode.stop();previewNode=null}
}
function scheduleMix(){
 quiet()
 if(!ctx||v.paused||v.seeking||!player.open||!bedBuffer||v.ended)return
 const t=v.currentTime,now=ctx.currentTime
 origin=now-t
 function source(buf,dest,start,skip,loop=false){
   const node=ctx.createBufferSource();node.buffer=buf;node.loop=loop
   node.connect(dest);node.start(start,skip);active.push(node)
 }
 source(bedBuffer,bed,now,t%bedBuffer.duration,true)
 if(!db.voice)return
 const vol=duck.gain
 let last=now
 for(const {at,buffer} of program){
   const end=origin+at+buffer.duration
   if(end<=now+.015)continue
   const when=Math.max(now,origin+at)
   source(buffer,voiceBus,when,Math.max(0,t-at))
   vol.setValueAtTime(1,Math.max(last,when-.18))
   vol.linearRampToValueAtTime(.24,when)
   vol.setValueAtTime(.24,end-.01)
   last=end+.05
   vol.linearRampToValueAtTime(1,last)
 }
}
function syncMix(){
 if(!ctx||v.paused||v.seeking||!player.open||v.readyState<2)return
 if(origin===null||Math.abs(ctx.currentTime-origin-v.currentTime)>.4)scheduleMix()
}
async function sample(p){
 initSound();silence()
 let b=await piece('c'+p)
 if(!info.open||!v.paused)return
 silence();previewNode=ctx.createBufferSource();previewNode.buffer=b;previewNode.connect(ctx.destination);previewNode.start()
}
