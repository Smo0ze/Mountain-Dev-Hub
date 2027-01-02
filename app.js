
 function rockRelease(){
 const m=D.mountain049
 return title('0.4.9 · Mountain Overhaul')+grid([card(h('Альпийский луг A3')+p('Полная игра · Windows x64 · 7 доступных инструментов, 3 ступени перевозки после карманов и 4 привода. Сохранены 24 стартовых камня, нож стоит $12.')+p(m.test)),card(h('Добыча на High')+p(m.long)+p(m.fall)+p('При обвале минимум 1% Low составил '+m.lowFall+' FPS.')),card(h('Профили · 1080p')+p('Средний FPS · 1% Low · 0,1% Low при добыче ножом')+join(m.scores.map(([quality,...values])=>line(quality,'<b>'+values.join(' / ')+'</b>')))+p('RTX 3050 Ti Laptop, Forward+, WASAPI. Выбор профиля через Esc → Настройки → Графика.'))])
 }
const $=q=>document.querySelector(q),out=$('article'),modal=$('dialog'),na='Нет данных'
const pages='Обзор|Дорожная карта|Механики|Инструменты|Логистика|Дробилка|Гора и породы|Экономика|Ошибки и тесты|Версии|Галерея|Решения|Задания Codex|Команда'.split('|'),ids='home roadmap mechanics tools logistics crusher mountain economy bugs versions gallery decisions codex team'.split(' ')
const paths=['M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z','M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15','M3 7l9-4 9 4-9 5zM3 12l9 5 9-5M3 17l9 5 9-5','M4 20L16 8m-8-4q10-2 12 10l-6-6zM3 19l2 2','M2 5h12v12H2zM14 10h4l4 4v3h-8M6 17a2 2 0 1 0 .1 0m12 0a2 2 0 1 0 .1 0','M3 4h18l-6 9v6l-6 2v-8zM7 9h10','M1 20L10 4l5 8 3-4 5 12zM7 10l3 2 3-2','M3 20V4m0 16h18M6 15l5-6 4 3 6-8','M12 3L2 21h20zM12 10v4m0 3v.1','M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v6l4 2','M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M16 8h.1','M5 3h14v18H5zM9 8h6M9 12h6M9 16h3','M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18','M3 18a10 10 0 1 1 18 0zM12 15l5-6','M3 11a9 9 0 1 0 .1-1M12 6v6l4 2']
paths[13]='M8 11a4 4 0 1 0 0-8 4 4 0 1 0 0 8M1 21v-2a7 6 0 0 1 14 0v2m1-18a4 4 0 0 1 0 8m2 3a6 6 0 0 1 5 6'
const icon=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'
const tags=['Реализовано','В разработке','Требует тестирования','Запланировано','Отложено','Отменено'],cats='Передвижение|Добыча|Инструменты|Инвентарь|Логистика|Дробилка|Экономика|Автоматизация|Гора и породы|Анимации|Звуки|Интерфейс|Сохранения|Достижения|Дерево навыков'.split('|'),gc='Окружение|Гора|Инструменты|Руки и анимации|Дробилка|Интерфейс|Концепт-арты|Забавные ошибки разработки'.split('|')
let D,hero=0
const join=a=>a.join(''),num=v=>typeof v=='number'?v.toLocaleString('ru-RU'):v??na,card=t=>'<section class="card">'+t+'</section>',grid=(a,c='grid')=>'<div class="'+c+'">'+(join(a)||'<p>'+na+'</p>')+'</div>',line=(a,b)=>'<div class="line">'+a+b+'</div>',h=x=>'<h3>'+x+'</h3>',p=x=>'<p>'+x+'</p>',title=x=>'<h2 class="section">'+x+'</h2>',link=(i,t)=>'<a class="link" href="#'+ids[i]+'">'+(t||pages[i])+' ↗</a>',tag=(t,n=0)=>'<span class="tag '+(['','orange','grey'][n])+'">'+t+'</span>',fields=o=>'<dl>'+join(Object.entries(o).map(([k,v])=>'<dt>'+k+'</dt><dd>'+num(v)+'</dd>'))+'</dl>',photo=(id,small=true)=>id?'<img loading="lazy" class="shot" data-photo="'+id+'" alt="'+(D.gallery.find(x=>x[0]==id)?.[1]||'Предметная съёмка')+'" src="media/'+id+(small&&!id.startsWith('p')?'-sm':'')+'.webp">':'',select=(id,opts,val=0)=>'<select aria-label="'+opts[0]+'" id="'+id+'">'+join(opts.map((x,i)=>'<option value="'+i+'" '+(i==val?'selected':'')+'>'+x+'</option>'))+'</select>',sec=n=>Math.floor(n/60)+' мин '+n%60+' с',metric=(i,t,v,s,to=i)=>'<a href="#'+ids[to]+'" class="card">'+line(t,icon(i))+'<span class="metric">'+v+'</span><span class="muted">'+s+'</span></a>',range=(a,f=num)=>a.length?f(Math.min(...a))+'–'+f(Math.max(...a)):na
const money=x=>'$'+num(x),benchNames={start:'Старт',crawler:'Транспорт',chisel:'Добыча',unload:'Разгрузка'}
function chart(labels,vals){return vals.length?'<div class="chart">'+join(vals.map((n,i)=>'<div class="bar" style="height:'+Math.max(3,83*n/Math.max(...vals))+'%"><strong>'+num(n)+'</strong><span>'+labels[i]+'</span></div>'))+'</div>':p(na)}
function stage(i){let [name,goal,tasks,n,pic]=D.stages[i],a=tasks.split('|'),status=stageStatus(D.stages[i])
return line(h(D.stageIds[i]+' ・ '+name),tag(tags[status],status?status==2?1:2:0))+p(goal)+'<progress max="'+a.length+'" value="'+n+'"></progress>'+line('<small>'+n+' из '+a.length+' задач</small>','<b>'+Math.round(n*100/a.length)+'%</b>')+join(a.map((x,j)=>'<div class="task">'+(j<n?'<b>✓</b>':'○')+'　'+x+'</div>'))+p(i===13?'Изолированная проверка • без новой версии основной игры':i?'После v'+D.stageIds[i-1]:'Основа серии v0.4')+photo(pic)}
function home(){
let [id,caption]=D.gallery.filter(x=>['start0481','play048facade','play048knife','play048mining'].includes(x[0]))[hero],fps=D.bench.map(x=>x[1]),r=D.runs,counts=D.rows.map(a=>a.filter(x=>x.name&&x.a).length),open=D.issues.filter(x=>x[5]!='Исправлено').length
return '<div class="hero"><img style="transform:scale(1.17)" data-photo="'+id+'" alt="'+caption+'" src="media/'+id+'.webp" srcset="media/'+id+'-sm.webp 720w,media/'+id+'.webp 1920w" sizes="(max-width:820px) 100vw,80vw"><div class="line">'+tag('●　Игровой тест · '+D.gallery.find(x=>x[0]==id)[3])+'<span class="over">'+D.stages[D.focus.stage][0]+'</span></div><h1>A Game About<br>Removing a Mountain</h1><div>'+D.focus.status+'</div><a href="#roadmap">Дорожная карта　→</a><div class="controls"><small>0'+(hero+1)+' / 04</small><button aria-label="Назад" data-slide="-1">‹</button><button aria-label="Вперёд" data-slide="1">›</button></div></div>'+
grid([metric(6,'Объём F3','948','Чанков исходной горы'),metric(3,'Инструменты',7+'','Без голых рук'),metric(2,'Механики',D.mechanics.filter(x=>x[3]).length,'Реализовано в каталоге'),metric(8,'Открытые баги',open,'В журнале ошибок')],'stats')+
grid([card(line(h('Текущий этап'),link(1,'Все этапы'))+'<br>'+stage(D.focus.stage)),card(line(h('На проверке · 0.4.9'),link(8,'Тесты'))+p(D.focus.done)+p(D.focus.now)+p(D.focus.next))],'pair')+
grid([metric(6,'Породы',D.rocks.length+' / 9','Типов породы'),metric(4,'Логистика',3+'','Без карманов'),metric(5,'Дробилка','4','Варианта привода'),metric(14,'Vertical Slice','60 мин','Цель первого часа',7)],'stats')+
rockRelease()+card(h('Последний опубликованный кадр · 0.4.8.1')+photo('start0481')+link(10))}
function impact45(){
let rows=['Старт','Транспортёр','Добыча','Разгрузка']
return title('Анимации и звук · 0.4.6.1')+card(h('Пиковый кадр при смене инструментов')+p('В 30-секундном тесте WASAPI максимум снизился со 104,8 до 36,3 мс после переноса загрузки на старт. Введена подготовка отрисовки кучек породы. В итоговом тесте WASAPI за 90 с получено 136,33 FPS, 1% Low 77,01, максимум 25,4 мс. Первый скол требует дальнейшей проверки.')+p('Звуки Freesound под CC0, обработка FFmpeg. Скрежет ножей, звон наковальни и дробление бетона смешиваются по типу инструмента.'))+title('Сравнение 0.4.5 → 0.4.6')+grid([card(h('Средний FPS / 1% Low')+join(rows.map((n,i)=>line(n,'<b>'+D.ab46.before[i].join(' / ')+' → '+D.ab46.after[i].join(' / ')+'</b>')))+p('RTX 3050 Ti, 1080p. Сцена Godot без VSync и аудиовывода, по 3,2 с на сценарий.')),card(h('Инструменты и отклик')+p('В Blender заменены десять моделей для более читаемых силуэтов и естественного хвата. Четыре из них используют материалы и геометрию Poly Haven, CC0.')+p('С аудио WASAPI за 180 с получено 435 попаданий по восстанавливаемой мишени. Среднее 156,2 FPS, 1% Low 66,8. Пик 103 мс.'))],'pair')+title('Сравнение 0.4.3.1 → 0.4.5')+grid([card(h('Средний FPS / 1% Low')+join(rows.map((n,i)=>line(n,'<b>'+D.ab45.before[i].slice(0,2).join(' / ')+' → '+D.ab45.after[i].slice(0,2).join(' / ')+'</b>')))+p('1080p, RTX 3050 Ti, без VSync. Два прогона Windows EXE по 3,2 с, порядок запуска версий менялся.')),card(h('Изменения')+p('Более выраженный рельеф, металл и дерево, свет и тени. 28 записей для шагов, дробилки, ударов и магазина. Материалы подготовлены в Material Maker и Godot. Audacity установлен отдельно.')+p('Остаётся проверить на слух громкость и повторяемость. Холодный запуск может вызвать задержку.'))],'pair')+link(10,'Сравнить скриншоты')
}
function roadmap(){
 const timeline=D.versions.map(([v,date,description,limit,test,t,r,c,f,img])=>{
  const item=D.history[v]
  if(item)return {v,date,test,description,parts:[...item,item[2].split('|').length,img]}
  return {v,date,test,description,parts:D.stages[D.stageIds.indexOf(v)]}
 })
 D.stages.forEach((parts,i)=>{const v=D.stageIds[i];if(!timeline.some(x=>x.v===v))timeline.push({v,parts,...(i===5?{date:D.versions.find(x=>x[0]==='0.4.3.1')[1],test:'Аудит в составе выпуска. Интеграций нет.'}:{})})})
 const eras=['Начало','Облик игры','Руки и прогрессия','Системы 0.4','Vertical Slice','Backlog']
 filter(['Все статусы',...tags],['Все главы',...eras],(state,era)=>{
  let last=-1,html=''
  timeline.forEach(({v,date,test,description,parts},i)=>{
   const group=v==='Этап 0'||v==='0.4.7'||v===D.stageIds[D.focus.stage]?4:stageStatus(parts)===4?5:v.startsWith('0.4.')?3:v.startsWith('0.35')?2:v.startsWith('0.3')?1:0
   const status=stageStatus(parts)
   if(state>=0&&state!==status||era>=0&&era!==group)return
   if(group!==last){html+=title(eras[group]);last=group}
   const [name,goal,tasks,n,pic]=parts,arr=tasks.split('|'),future=!date&&(status===3||status===4)
   const steps=join(arr.map((x,j)=>'<div class="step">'+(j<n?'<b>✓</b>':'○')+'　'+x+'</div>'))
   const visual=pic?'<div class="visual">'+photo(pic)+(future?tag('Концепт · ИИ',1):'')+'</div>':''
   html+='<section class="milestone '+(v===D.stageIds[D.focus.stage]?'current':'')+'"><div class="stamp"><strong>'+(v==='Этап 0'||v.startsWith('Архив')?v:'v'+v)+'</strong>'+(date?'<small>'+date+'</small>':'')+'</div><div class="card">'+line(h(name),tag(tags[status],status?status===2?1:2:0))+
   '<div class="milestone-body"><div>'+p(goal)+steps+(future?p('Backlog · сроки не назначены'):p(test?'Проверка · '+test:v==='0.4.7'?'Геймдиректор выбрал F3.':v==='0.4.7.1'?'Windows x64 • отдельный профиль.':'Согласование первого часа. Без новой сборки.'))+
   (v===D.stageIds[D.focus.stage]?'<progress max="'+arr.length+'" value="'+n+'"></progress>'+p(n+' из '+arr.length+' задач'):'')+
   '<small>'+(future?'Расширение приостановлено':v==='0.4.7'?'После аудита':i?'После v'+timeline[i-1].v:'Старт проекта')+'</small></div>'+visual+'</div></div></section>'
  })
  return html||p('В этой выборке этапов нет')
 })
 out.insertAdjacentHTML('afterbegin','<div class="maphead">'+h('Vertical Slice · 60 минут')+p('Записей в архиве — '+D.versions.length+' · Текущая игровая сборка 0.4.9 · Архив до '+D.version+' · Будущие этапы показаны без сроков.')+'<button id="now">К интеграции ↓</button> <button id="plans">Backlog</button></div>')
 $('#now').onclick=()=>{$('#f').value=0;$('#g').value=0;$('#f').onchange();$('.current')?.scrollIntoView({block:'center'})}
 $('#plans').onclick=()=>{$('#f').value=5;$('#g').value=0;$('#f').onchange()}
}
function stageStatus(x){return x[5]??(x[3]==x[2].split('|').length?0:x[3]?2:3)}
function checks(){return join(D.checks.map(([t,ok])=>'<div class="row">'+t+tag(ok==null?na:ok?'Пройдено':'Проверить',ok?0:1)+'</div>'))}
function filter(a,b,fn){out.innerHTML='<div class="controls">'+select('f',a)+(b?select('g',b):'')+'</div><div id="result"></div>';function update(){$('#result').innerHTML=fn(+$('#f').value-1,b?+$('#g').value-1:-1)}$('#f').onchange=update;if(b)$('#g').onchange=update;update()}
function mechanics(){filter(['Все категории',...cats],['Все статусы',...tags,'Идея'],(a,b)=>grid(D.mechanics.map(([k,n,t,v,test,lim,img,type])=>{let s=tags.includes(type)?tags.indexOf(type):v?0:type=='Идея'?6:3;return a>=0&&a!=k||b>=0&&b!=s?'':card(line('<small>'+cats[k]+'</small>',tag(tags[s]||'Идея',v?0:2))+photo(img)+h(n)+p(t)+fields({'Версия реализации':v,'Проверка':test,'Ограничения':lim}))})))}
const logDesc=['Сбор вручную','Лёгкая переноска','Ручная переноска','Последняя переносная ступень','Одно колесо, режим V','Ручная грузовая платформа','Управление гусеничным шасси','Игрок загружает, робот везёт','Сам собирает и доставляет','Массовый сбор','Промежуточный приём','Перевозка лентой','Сеть приёмников']
function products(k){
let labels=[['Урон','Удары/с'],['Вместимость, кг','Сбор, кг/с'],['Приёмник, кг','Переработка, кг/с']][k],list=D.rows[k]
return (k==1?'<div class="rail">'+join(list.map((x,i)=>'<a class="tag '+(x.a?'':'grey')+'" href="#gear-'+i+'">'+i+' · '+x.name+' →</a>'))+'</div>'+card(h('Добыча → Сбор → Транспортировка → Переработка → Доход')+p('V — перевозка, E — разгрузка. Груз общий с инвентарём.')):'')+p((k==2?'Предварительная линейка. ':'')+'Базовое значение → I → II. Цены показаны по рангам. При 2/2 по обеим характеристикам следующая доступная ступень выдаётся без доплаты. Бонусы находок не учтены.')+
grid(list.map((x,i)=>{
if(!x.name)return ''
let ok=!!x.a,cost=!ok?na:!i||k==2&&i==1?'Со старта':i==1?money(D.entry[k]):'После улучшений предыдущей на '+money(list[i-1].prices.flat().reduce((a,b)=>a+b)),f={'Получение':cost}
labels.forEach((l,j)=>{let r=x.prices?.[j];f[l]=(k==0&&!i?'Только сбор':x[j?'b':'a']?.map(num).join(' → ')||na)+(r?'<br><b>'+r.map(money).join(' / ')+'</b>':'')})
if(k==0){f['Доступные породы']=!ok?na:i?D.rocks.filter((_,j)=>D.minTool[j]<=i).join(', '):'Свободные камни';f['Модель / анимация / звук']=ok?'Есть / есть / есть':na;f['Ограничения']=i==4?'Писк из существующего звукового банка':na}
if(k==1){f['Выгрузка, кг/с']=ok?x.feed*x.batch*.5:na;f['Ход, м/с']=x.travel;f['Автоматизация']=i<7?'Ручное управление':'Отложено'}
return card('<div id="product'+k+'-'+i+'" class="product">'+(ok&&i?photo('p'+k+'-'+i):ok?photo('shop'):icon(k+3))+'</div>'+line('<small>Уровень '+i+'</small>',tag(ok?tags[0]:tags[4],ok?0:2))+h(x.name)+(k==1?p(logDesc[i]):'')+fields(f))
}))}
function rocks(){return grid(D.rocks.map((n,i)=>card(photo('p3-'+i)+h(n)+fields({'Прочность':D.hp[i],'Цена за кг':money(D.rate[i]),'Первый инструмент':D.rows[0][D.minTool[i]].name}))))}
function labCards(){
 const x=D.lab
 return title('Destruction Lab • эксперимент '+x.version)+p('Отдельная сцена без экономики, опыта и сохранений. Версия игры '+x.control+' не менялась. Сравните F1, F2 и F3. Киркой подрубите узкую опору под выступом.')+
 grid([card(photo('cliff047')+h('A • локальная прочность')+p('Узлы с накоплением повреждения. '+x.a)),card(photo('fall047')+h('B • объёмный рез')+p('Непрерывное поле, профиль зависит от инструмента. '+x.b))],'pair')+
 card(h('RTX 3050 Ti • 1080p')+p('Сценарная серия добычи. '+x.cut)+p('Обвалы проверены на тестовой скале, обе схемы также испытаны на 30 000 узлов. Выбран F3. Режимы доступны в архивной лаборатории.'))
}
function integrationCards(){
 const x=D.integration
 return title('0.4.7.1 • интеграция F3')+grid([card(photo('valley471')+h('Полная долина')+p(x.score)+p(x.scope)),card(photo('mining471')+h('Учёт и восстановление')+p(x.ledger))],'pair')+card(h('RTX 3050 Ti • 1080p')+p(x.timing)+p(x.risk))
}
function mountain(){return integrationCards()+labCards()+title('Архив • 0.4.6.3')+photo('ridge',false)+grid([card(h(num(D.cells)+' / 30 000 участков')+p('Surface Nets · 657 чанков 4×4×4, 404 тела коллизии на старте v0.4.2. После удара колонка уплотняется. Геометрия и коллизии обновляются локально.')),card(h('Синтетический тест · v0.4.2')+p('Без окружения и рендера. Генерация 30 000 за 422 мс, 50 000 за 646 мс. По 300 изменений, коллизии сверены с полной пересборкой.')+link(8,'Замеры игровой сцены'))])+grid(['old','new','aerial'].map((id,i)=>card(h(['v0.3 • блоки','v0.3.1 • склоны','v0.4.2 • масштаб'][i])+photo(id))))+rocks()}
function hourCards(){
 const {checkpoints:c,outcomes:o}=D.slice
 return title('Первый час · 0.4.6.3')+p('Модель без ручного прохождения. Время в лавке останавливает дробилку. Путь пешком, приоритет инструмента. За 60 минут на добычу ушло 32:08, на дорогу 18:32, на сбор 2:26, на разгрузку 3:49 и на лавку 3:05.')+
 grid([card(h('К десятой минуте')+p('Через булыжники — 111 $ и нет сколов горы. Сразу к горе — 92 $ и уже 24 ячейки.')),card(h('Разброс прогрессии')+p('Первый нож в 3:23. Кухонный в 11:59 либо в 52:54 при приоритете логистики.'))],'pair')+
 title('Контрольные точки')+grid(c.map(x=>card(h(x[0]+' мин · '+D.rows[0][+x[1][1]].name)+fields({'Баланс':money(x[2]),'Доход за минуту':money(x[3]),'Добыто':num(x[5])+' кг','Снято':x[7]+' • '+num(x[8])+'%','Разгрузки':x[9],'До следующего инструмента':x[11]}))))+
 title('Девять маршрутов • 60 минут')+grid(o.map(x=>card(h(x[0])+fields({'Выручка':money(x[7]),'Ячейки':x[8],'Рейсы':x[9],'Покупки':x[10]}))))+title('Архивный расчёт')
}
function economy(){let r=D.runs
return hourCards()+card(h('Полная гора · '+r.length+' маршрута')+p('Архив полной игры. Отдельная модель с другими допущениями. Цель 10–15 часов приостановлена.')+fields({'Время до победы':range(r.map(x=>x.sec),sec),'Рейсы':range(r.map(x=>x.trips))}))+grid(r.map((x,i)=>card(h('Маршрут '+(i+1))+p('Доход, $/мин по четвертям горы')+chart(['25%','50%','75%','100%'],x.income)+p(sec(x.sec)+' · '+x.trips+' рейсов')+join(x.tools.map((v,j)=>'<div class="row">'+D.rows[0][j+1].name+'<b>'+sec(v)+'</b></div>')))))+title('Продажа пород')+rocks()+join([0,1,2].map(k=>'<details><summary>'+pages[3+k]+' · цены и улучшения</summary>'+products(k)+'</details>'))}
function bugs(){
let st=['Открыто','Исправлено'],sev=['Низкая','Средняя','Высокая','Критическая']
filter(['Все статусы',...st],['Любая серьёзность',...sev],(a,b)=>grid(D.issues.filter(x=>(a<0||x[5]==st[a])&&(b<0||x[4]==sev[b])).map(([id,n,t,v,s,l,r,f])=>card(line(id,tag(l))+h(n)+p(t)+fields({'Серьёзность':s,'Версия обнаружения':v,'Воспроизведение':r,'Исправление':f})))))
out.insertAdjacentHTML('beforeend',title('Архив проверок v'+D.version)+grid([card(h('Ручные тесты')+tag('Ожидают оценки',1)+p('Хват, осмотр, первый удар и отдача. Полного ручного прохождения нет.')+p('Ограничения прототипа — общий инвентарь, нет хвата рукояток, у препятствий транспорт убирается.')),card(h('Автоматические проверки')+checks()+p('Резервная копия, отклонение повреждений, загрузка после 22 500 участков. Частичный сбор, повторный обмен, три вида транспорта.')),card(h('Полная сцена в Godot • 1080p')+p('RTX 3050 Ti Laptop · VSync выключен · 3,2 с на замер. Средний FPS и время кадра p95.')+join(D.bench.map(([n,v,t])=>'<div class="row">'+benchNames[n]+'<b>'+num(v)+' FPS · '+num(t)+' мс</b></div>'))+p('Транспортёр измерен на месте. Отдельно проведён пятиминутный прогон с кучками и эффектами. Длительное прохождение не проверено.'))]))}
function version(x){let [v,date,text,lim,test,t,r,c,f,img,fix]=x;return card(line(h('v'+v),tag(date||na))+photo(img)+p(text)+fields({'Инструменты':t,'Породы':r,'Участки':c,'FPS на старте':f,'Исправления':fix,'Ограничения на момент выпуска':lim,'Проверки':test}))}
function compare(items,fn,at){let opts=items.map(x=>x[0]);out.innerHTML=title('Сравнение')+'<div class="controls">'+select('first',opts,at)+select('second',opts,0)+'</div><div id="diff"></div>';function update(){$('#diff').innerHTML=grid([fn(items[$('#first').value]),fn(items[$('#second').value])],'pair')}$('#first').onchange=update;$('#second').onchange=update;update()}
function versions(){let a=D.versions.slice().reverse();compare(a,version,2);out.insertAdjacentHTML('beforeend',title('История выпусков')+grid(a.map(version)))}
function gallery(){
let arr=D.gallery.map(([id,n,k,v])=>[v+' · '+n,id,k])
compare(arr,x=>card(photo(x[1],false)+x[0]),arr.findIndex(x=>x[1]=='alpinea2wall'))
out.insertAdjacentHTML('beforeend',title('Материалы')+select('category',['Все категории',...gc])+'<div id="images"></div>')
function show(){$('#images').innerHTML=grid(arr.filter(x=>!+$('#category').value||x[2]==$('#category').value-1).map(x=>card(photo(x[1])+x[0])),'gallery')}
$('#category').onchange=show;show()}
function decisions(){return title('Игровые и визуальные референсы')+grid(D.references.map(([n,author,url,style,ideas])=>card(h(n)+p(style)+p(ideas)+'<a href="https://patch.gg/games/jakey/eat-the-earth" target="_blank" rel="noopener noreferrer">'+author+' ↗</a>')))+title('Решения')+grid(D.decisions.map(([n,s,t,m,l,d])=>card(tag(s,s=='Утверждено'?0:2)+h(n)+p(t)+fields({'Связи':m,'История':l,'Дата':d}))))}
const tl=['Задача','Версия','Цель','Требования','Ограничения','Критерии готовности','Reasoning','Статус','Результат']
function tasks(){return grid(D.tasks.map((x,i)=>card(tag(x[7],i?1:0)+h(x[0])+fields(Object.fromEntries(tl.slice(1).map((k,j)=>[k,x[j+1]])))+'<br><button data-copy="'+i+'">Копировать ТЗ</button>')))}
function teamView(){
 const d=D.team
 if(!d)return card(p('Сводка команды пока не загружена.'))
 const escape=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const role=id=>d.roles.find(r=>r.id===id)?.title||na
 const effort=k=>({medium:'Medium',high:'High',xhigh:'Extra High'})[k]||na
 const pending=d.tasks.filter(t=>!['Принято','Отменено'].includes(t.status))
 const writing=pending.filter(t=>t.locks>0)
 const locks=writing.reduce((n,t)=>n+t.locks,0)
 const tasks=pending.map(t=>card(line(tag(escape(t.id)),tag(escape(t.status),1))+h(escape(t.title))+p(escape(t.scope))+fields({'Ответственный':escape(role(t.role)),'Режим задачи':effort(t.effort),'Зависимости':t.depends.map(escape).join(', ')||'Нет','Файлы под блокировкой':t.locks,'Проверки':escape(t.result)||'Нет данных'})))
 const people=d.roles.map(r=>card(line(tag('Агент '+escape(r.id),2),'<b>'+effort(r.effort)+(r.id==='05'?' · High при расследовании':'')+'</b>')+h(escape(r.title))+p(escape(r.scope))+line('<small>В работе</small>','<b>'+(writing.filter(t=>t.role===r.id).map(t=>escape(t.id)).join(', ')||'—')+'</b>')))
 const bugs=d.bugs.map(b=>card(line(tag(escape(b.severity)+' · '+escape(b.id),1),'<small>'+escape(b.status)+'</small>')+h(escape(b.title))+p(escape(role(b.owner)))))
 return '<section class="crew"><small>СНИМОК РЕЕСТРА　 /　'+escape(d.updated)+'</small>'+h('Полировка первого часа')+p('Эксперимент F3 · 0.4.7.1　 /　Резерв · 0.4.6.3')+'<div class="crew-count">'+[['Активных задач',writing.length],['На согласовании',pending.filter(t=>t.status==='Ждёт решения геймдиректора').length],['Занятых файлов',locks]].map(([l,n])=>'<div><strong>'+n+'</strong><span>'+l+'</span></div>').join('')+'</div></section>'+
 title('Задачи и блокировки')+(tasks.length?grid(tasks):p('Нет открытых задач.'))+
 title('Команда')+p('Роли вызываются по задаче. Указаны рекомендуемые режимы. Постоянного мониторинга сессий нет.')+
 grid([card(tag('Game Director')+h('Геймдиректор')+p('Видение, приоритеты, ручная проверка и окончательная приёмка.')),...people])+
 title('Риски эксперимента')+(bugs.length?grid(bugs):p('Нет опубликованных записей.'))+
 title('История интеграций')+grid(d.history.map(a=>card(tag(escape(a.id))+h(escape(a.title))+p(escape(a.result)))))
}

function render(){document.body.classList.remove('open');modal.close();let i=Math.max(0,ids.indexOf(location.hash.slice(1)))
$('nav').innerHTML=join(pages.map((t,j)=>({0:'Проект',3:'Игровые системы',8:'Разработка'}[j]?'<small>'+({0:'Проект',3:'Игровые системы',8:'Разработка'}[j])+'</small>':'')+'<a href="#'+ids[j]+'" class="'+(i==j?'active':'')+'">'+icon(j)+t+'</a>'))
$('header h2').textContent=pages[i];document.title=pages[i]+' · Mountain Dev Hub'
let view=[home,roadmap,mechanics,()=>products(0),()=>products(1),()=>products(2),mountain,economy,bugs,versions,gallery,decisions,tasks,teamView][i]()
if(view)out.innerHTML=view; if([6,8,9].includes(i))out.insertAdjacentHTML('afterbegin',rockRelease())
scrollTo(0,0)}
function pop(t){modal.innerHTML='<button class="close" aria-label="Закрыть">✕</button>'+t;modal.showModal()}
$('#menu').onclick=()=>document.body.classList.toggle('open')
document.addEventListener('click',async e=>{
let el=e.target.closest('button,a,img')||e.target,a=el.dataset
if(!el.closest('aside')&&el.id!='menu'||el.closest('nav'))document.body.classList.remove('open')
if(el==modal||el.classList.contains('close')||el.closest('dialog a'))modal.close()
if(el.getAttribute?.('href')?.startsWith('#gear-')){e.preventDefault();$('#product1-'+el.getAttribute('href').slice(6))?.scrollIntoView({block:'center'});return}
if(a.photo)pop((D.gallery.some(x=>x[0]==a.photo&&x[2]==6)?tag("Концепт · Художественное предложение",1):"")+'<img src="media/'+a.photo+'.webp" alt="Увеличенное изображение">')
if(a.slide){hero=(hero+4+Number(a.slide))%4;out.innerHTML=home()}
if(a.copy!==undefined){let t=tl.map((k,j)=>k+' — '+(D.tasks[a.copy][j]??na)).join('\n')
try{await navigator.clipboard.writeText(t)}catch{let n=document.createElement('textarea');document.body.append(n);n.value=t;n.select();let ok=document.execCommand('copy');n.remove();if(!ok){pop('Выделите текст для копирования<br><textarea></textarea>');$('dialog textarea').value=t;return}}
el.textContent='Скопировано'}
})
$('#search').innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="6"/><path d="M15 15L21 21"/></svg>'
$('#search').onclick=()=>{pop('<input placeholder="Поиск по разделам и оборудованию"><div id="matches"></div>')
let input=$('dialog input');input.focus();input.oninput=()=>{$('#matches').innerHTML=join(pages.map((t,j)=>{let names=[t,...(D.rows[j-3]||[]).map(x=>x.name),...(j==2?D.mechanics.map(x=>x[1]):[]),...(j==6?D.rocks:[])];let match=names.find(n=>n.toLowerCase().includes(input.value.toLowerCase()));return match?'<p>'+link(j,t+(match==t?'':' · '+match))+'</p>':''}))||na};input.oninput()}
$('#search').disabled=true
async function init(){
if(location.protocol=='file:'){await new Promise((ok,no)=>{let s=document.createElement('script');s.src='local.js';s.onload=ok;s.onerror=no;document.head.append(s)});D=window.snapshot}
else D=Object.assign({},...await Promise.all(['metrics','project'].map(n=>fetch('data/'+n+'.json?v=49').then(r=>r.json()))))
if(D.mountain049?.entry&&!D.versions.some(x=>x[0]==='0.4.9'))D.versions.push(D.mountain049.entry)
window.onhashchange=render;$('#search').disabled=false;$('#date').textContent='Обновлено '+(D.updated||D.versions.at(-1)[1])
render()}
init().catch(e=>{out.textContent='Не удалось прочитать данные';console.error(e)})
