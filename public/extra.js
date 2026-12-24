/* Разделы: настолки, хобби, видеоигры, экраны, книги, словарь, галерея, испытание. Данные о релизах актуальны на 25.12.2026. */
const S=(label,url)=>`<a href="${url}" target="_blank" rel="noreferrer">${label} ↗</a>`;
const page=(art,kicker,title,body)=>{$('#view').innerHTML=`${banner(img(art),kicker,title)}<div class="wrap">${body}</div>`};
const info=(kicker,title,text,more='')=>`<div class="card"><div><small>${kicker}</small><h3>${title}</h3><div class="txt">${text}</div>${more}</div></div>`;
const grid=a=>`<div class="cards wide">${a.join('')}</div>`;
const src=a=>`<p class="src">Источники: ${a.join(' · ')}</p>`;
const acc=a=>a.map(([h,b])=>`<details class="acc"><summary>${h}</summary><div>${b}</div></details>`).join('');

function tabletop(){
  page('orks-war','Миниатюры, кубики, рулетка','Настольные игры',`
  <p class="lead">Всё началось со стола. Warhammer 40,000 вышел в 1987 году, а в июне 2026 года началась одиннадцатая редакция. Стартовый набор «Армагеддон» содержит 61 миниатюру: космодесант против орков.</p>
  <h2>Основные игры</h2>${grid([
    info('Армии · главная игра','Warhammer 40,000','Два игрока собирают армии по очкам и сражаются за цели миссии. Основные правила доступны бесплатно.'),
    info('Малые отряды','Kill Team','Скирмиш для элитных групп из нескольких бойцов. Партии короче, а каждая модель действует как отдельный персонаж.'),
    info('Банды Подулья','Necromunda','Дома мира-улья делят территорию. Бойцы получают опыт и травмы, банда меняется от игры к игре.'),
    info('30-е тысячелетие','The Horus Heresy','Варгейм о гражданской войне легионов за десять тысяч лет до основного сеттинга.'),
    info('Эпический масштаб','Legions Imperialis','Сотни маленьких фигурок: целые армии времён Ереси на одном столе.'),
    info('Машины-боги','Adeptus Titanicus','Поединки титанов эпохи Ереси: управление реактором, щитами и орудиями.')])}
  <h2>Как проходит ход в 40K</h2><ol class="steps"><li><b>Командование</b>Очки команд и проверки боевого духа.</li><li><b>Движение</b>Отряды маневрируют и прибывают из резерва.</li><li><b>Стрельба</b>Броски на попадание, ранение и спасбросок.</li><li><b>Натиск</b>Отряды пытаются добежать до врага.</li><li><b>Рукопашная</b>Обе стороны бьются вблизи.</li></ol>
  <p>Это упрощённая схема. Точный порядок и исключения смотрите в правилах действующей редакции.</p>
  <h2>Форматы</h2>${acc([['Combat Patrol','Небольшие готовые отряды из одной коробки. Самый простой вход.'],['Игра по очкам','Обычно около 1000 очков для короткой партии и около 2000 для полной.'],['Крестовый поход (Crusade)','Нарративная кампания: отряды копят опыт, шрамы и награды.']])}
  <h2>Ролевые игры (Cubicle 7)</h2>${grid([
    info('Боевик','Wrath &amp; Glory','Динамичная система, где можно играть очень разными героями: от гвардейца до орка.'),
    info('Расследование','Imperium Maledictum','Обычные подданные Империума на службе покровителя. Интриги, ереси и высокая смертность.')])}
  ${src([S('Wikipedia: Warhammer 40,000','https://en.wikipedia.org/wiki/Warhammer_40,000'),S('Wargamer: 11-я редакция','https://www.wargamer.com/warhammer-40k/11th-edition'),S('Lexicanum: игры','https://wh40k.lexicanum.com/wiki/Portal:Games'),S('Cubicle 7','https://cubicle7games.com/')])}`);
}

function hobby(){
  page('mechanicus-forge','Сборка, покраска, первый бой','Хобби',`
  <p class="lead">Миниатюры продаются несобранными и некрашеными. Это не экзамен: первая модель и не должна быть идеальной.</p>
  <h2>Путь новичка</h2><ol class="steps"><li><b>Выберите фракцию</b>По внешнему виду и истории, а не по силе правил: баланс меняется.</li><li><b>Купите малый набор</b>Начните с 5–20 моделей.</li><li><b>Соберите и загрунтуйте</b>Дайте грунту полностью высохнуть.</li><li><b>Покрасьте отряд</b>Одна схема на всех ускоряет работу.</li><li><b>Сыграйте малую партию</b>В клубе или магазине обычно подскажут.</li></ol>
  <h2>Покраска в пять шагов</h2>${acc([['1. Грунт','Тонкий ровный слой с расстояния. Чёрный прощает ошибки, белый и серый делают цвета ярче.'],['2. Базовые цвета','Разбавляйте краску до консистенции молока. Два тонких слоя лучше одного толстого.'],['3. Проливка','Жидкая тёмная краска затекает в углубления и показывает детали.'],['4. Высветление','Почти сухой кистью или тонкой линией пройдите по рёбрам.'],['5. Подставка','Песок, клей и один цвет сразу делают модель законченной.']])}
  <h2>Что понадобится</h2>${grid([info('Сборка','Инструменты','Кусачки для литников, нож или скребок, клей для пластика.'),info('Покраска','Минимум','Грунт, 5–6 красок, проливка, средняя и тонкая кисти, вода.'),info('Игра','Для стола','Шестигранные кубики, рулетка в дюймах, правила и датащиты армии.')])}
  <p class="src">Работайте с ножом от себя, а грунтуйте из баллона на открытом воздухе или при сильной вентиляции.</p>`);
}

const GAMES=[
 [2004,'Dawn of War','Стратегия','Классическая RTS о Кровавых Воронах.'],[2009,'Dawn of War II','Стратегия','Малые отряды, герои и развитие.'],[2011,'Space Marine','Экшен','Капитан Тит против орков и Хаоса.'],
 [2018,'Mechanicus','Тактика','Пошаговые бои Адептус Механикус в гробницах некронов.'],[2018,'Gladius — Relics of War','Стратегия','Пошаговая 4X-стратегия.'],[2018,'Inquisitor — Martyr','Ролевой экшен','Инквизитор в секторе Калигари.'],
 [2019,'Battlefleet Gothic: Armada 2','Стратегия','Космические сражения флотов.'],[2021,'Battlesector','Тактика','Кровавые Ангелы против тиранидов.'],[2022,'Chaos Gate — Daemonhunters','Тактика','Серые Рыцари против чумы Нургла.'],
 [2022,'Darktide','Кооператив','Команда арестантов очищает улей Терциум.'],[2023,'Boltgun','Шутер','Ретро-шутер с болтером в главной роли.'],[2023,'Rogue Trader','RPG','Большая партийная ролевая игра о вольном торговце.'],
 [2024,'Space Marine 2','Экшен','Тит возвращается: тираниды и Тысяча Сынов.'],[2026,'Mechanicus II','Тактика','Вышла 21 мая 2026.'],[2026,'Boltgun 2','Шутер','Продолжение ретро-шутера, октябрь 2026.'],
 [2026,'Dawn of War IV','Стратегия','Вышла 3 декабря 2026: Кронус, Тёмные Ангелы и играбельные Механикус.'],['Анонс','Total War: Warhammer 40,000','Стратегия','В разработке у Creative Assembly для ПК, PS5 и Xbox Series. Точной даты нет.']];
function games(){
  const genres=[...new Set(GAMES.map(g=>g[2]))];
  page('imperial-fists-siege','От 2004 года до новинок','Видеоигры',`<div class="filters">${['Все',...genres].map((g,i)=>`<button class="chip" aria-pressed="${!i}">${g}</button>`).join('')}</div><div id="gl"></div>
  ${src([S('Wargamer','https://www.wargamer.com/warhammer-40k/games'),S('Dawn of War IV','https://en.wikipedia.org/wiki/Warhammer_40,000:_Dawn_of_War_IV'),S('Mechanicus II','https://en.wikipedia.org/wiki/Warhammer_40,000:_Mechanicus_II'),S('Total War','https://www.space.com/entertainment/space-games/total-war-warhammer-40-000-release-date-gameplay-factions-and-everything-else-we-know')])}`);
  const draw=g=>{$('#gl').innerHTML=grid(GAMES.filter(x=>g==='Все'||x[2]===g).map(([y,n,k,d])=>info(`${y} · ${k}`,n,d)));reveal()};
  $$('.chip').forEach(b=>b.onclick=()=>{$$('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));draw(b.textContent)});draw('Все');
}

function screen(){
  page('lion-hero','Анимация и сериалы','На экране',`
  <h2>Свежее</h2>${grid([info('Декабрь 2026 · Warhammer TV','Astartes II','Продолжение работы Сиамы Педерсена: терминаторы Караула Смерти в космическом скитальце. Первая часть вышла 18 декабря, вторая назначена на 24 декабря. Нужна подписка Warhammer+.'),info('Ноябрь 2026','Hammer and Bolter: The Butcher’s Nails','Эпизод антологии о берсерке Пожирателей Миров.')])}
  <h2>Библиотека анимации</h2>${grid([info('Фан-фильм, затем официальный','Astartes','Короткометражки, после которых автора пригласили в команду Games Workshop.'),info('Сериал','Angels of Death','Отделение Кровавых Ангелов в стильной чёрно-белой гамме.'),info('Антология','Hammer and Bolter','Отдельные истории о разных фракциях.'),info('Сериал','Interrogator','Нуар о бывшем дознавателе-псайкере.'),info('Сериал','Pariah Nexus','CGI-история в некронской военной зоне.'),info('2024 · Prime Video','Secret Level','Антология по играм с эпизодом о Warhammer 40,000.')])}
  <h2>В разработке у Amazon</h2>${grid([info('Игровой сериал','С Генри Кавиллом','Кавилл играет и продюсирует, к проекту присоединился Майк Флэнаган. Даты выхода нет.'),info('Анимация · анонс в августе 2026','Караул Смерти','Событийный мультсериал от Amazon MGM Studios, Blur и Games Workshop.')])}
  ${src([S('Warhammer Community: даты','https://www.warhammer-community.com/en-gb/articles/f8ue9xw9/the-butchers-nails-and-astartes-ii-release-dates/'),S('Astartes II: гид','https://spikeybits.com/astartes-2-animation-guide/'),S('Variety: анимация Amazon','https://au.variety.com/2026/tv/news/warhammer-40000-animated-series-amazon-henry-cavill-39098/'),S('GamesRadar: Флэнаган','https://www.gamesradar.com/entertainment/sci-fi-shows/henry-cavills-warhammer-40k-tv-show-has-a-very-cool-and-unexpected-premise-according-to-mike-flanagan/')])}`);
}

const BOOKS=[['С чего начать',[['Eisenhorn: Xenos','Дэн Абнетт','Инквизитор идёт по следу ереси и сам меняется.'],['First and Only','Дэн Абнетт','Начало «Призраков Гаунта»: война глазами гвардейцев.'],['For the Emperor','Сэнди Митчелл','Комиссар Каин: герой поневоле и много иронии.']]],
['Хаос и ксеносы',[['Soul Hunter','Аарон Дембски-Боуден','Первая книга о Повелителях Ночи.'],['The Infinite and the Divine','Роберт Рат','Тысячелетняя вражда Тразина и Орикана.'],['Brutal Kunnin','Майк Брукс','Орки атакуют мир-кузницу.'],['Path of the Warrior','Гэв Торп','Жизнь аэльдари изнутри.']]],
['Космодесант',[['Dark Imperium','Гай Хейли','Жиллиман и Империум после Великого Разлома.'],['Helsreach','Аарон Дембски-Боуден','Чёрные Храмовники держат город на Армагеддоне.'],['Space Marine','Иэн Уотсон','Один из самых ранних и самых странных романов сеттинга: об Имперских Кулаках.']]],
['Ересь Хоруса',[['Horus Rising','Дэн Абнетт','Первая книга серии.'],['False Gods','Грэм Макнилл','Падение Воителя.'],['Galaxy in Flames','Бен Каунтер','Истваан III.'],['The First Heretic','Аарон Дембски-Боуден','Лоргар и истоки предательства.']]]];
function books(){
  page('terra-panorama','Black Library','Книги',`<p class="lead">Единого порядка чтения нет. Выберите сторону, которая интереснее, и начните с первой книги её цикла. Названия даны по английским изданиям.</p>
  ${BOOKS.map(([h,a])=>`<h2>${h}</h2>${grid(a.map(([t,au,d])=>info(au,t,d)))}`).join('')}
  ${src([S('PC Gamer','https://www.pcgamer.com/best-40k-books-novels/'),S('Порядок чтения','https://warhammerguild.com/guides/warhammer-lore-reading-order/'),S('Black Library','https://www.blacklibrary.com/')])}`);
}

const TERMS=`Адептус Астартес|Космодесантники: генетически изменённые воины орденов.
Адептус Кустодес|Личная стража Императора на Терре.
Адептус Механикус|Жречество Марса, хранящее технологии.
Адептус Сороритас|Сёстры Битвы, воинство Экклезиархии.
Администратум|Гигантская бюрократия Империума.
Астра Милитарум|Имперская Гвардия, основные армии человечества.
Астрономикан|Психический маяк Терры для варп-навигации.
Астропат|Псайкер, передающий сообщения между мирами.
Болтер|Оружие, стреляющее реактивными разрывными снарядами.
Варп|Иное измерение, источник психических сил и демонов.
Великий крестовый поход|Война за объединение человечества в М30.
Великий Разлом|Варп-разрыв, расколовший галактику.
Вааагх!|Орочье нашествие и его коллективная психическая энергия.
Геносемя|Генетический материал, из которого создают астартес.
Демон-принц|Смертный, вознесённый богами Хаоса.
Дредноут|Шагающий саркофаг с тяжело раненным воином.
Ересь Хоруса|Гражданская война легионов в М31.
Золотой Трон|Устройство, поддерживающее Императора.
Империум Нигилус|Отрезанная Разломом тёмная половина Империума.
Инквизиция|Организация, ищущая ересь, демонов и чужаков.
К’тан|Звёздные боги, расколотые некронами на осколки.
Кодекс Астартес|Свод организации и тактики, составленный Жиллиманом.
Ксенос|Любой чужак.
Крестовый поход Индомитус|Наступление Жиллимана после открытия Разлома.
М41|41-е тысячелетие.
Мир-корабль|Гигантский корабль-дом аэльдари.
Мир-кузница|Промышленный мир Механикус.
Мир-улей|Планета с многоярусными городами на миллиарды жителей.
Навигатор|Мутант с третьим глазом, ведущий корабль через варп.
Нулевой псайкер (пария)|Человек без отражения в варпе.
Око Ужаса|Древний варп-разрыв, прибежище предателей.
Паутина|Сеть путей между реальностью и варпом.
Примарис|Новое поколение космодесантников.
Примарх|Один из двадцати сыновей-творений Императора.
Псайкер|Тот, кто черпает силу из варпа.
Сегментум|Крупнейшая область галактики на имперских картах.
Силовая броня|Бронекостюм с собственным источником энергии.
Стазис|Поле, останавливающее время внутри.
Терминаторская броня|Тяжелейшая персональная броня астартес.
Терра|Земля, столица Империума.
Техножрец|Служитель Бога-Машины.
Титан|Шагающая боевая машина высотой с башню.
Тень в Варпе|Психическая помеха вокруг флотов тиранидов.
Флот-улей|Армада тиранидов, единый организм.
Хаос Неделимый|Служение всем богам Хаоса сразу.
Экстерминатус|Уничтожение всей жизни на планете по приказу.`.split('\n').map(l=>l.split('|')).filter(t=>t[1]);
function glossary(){
  page('tau-empire','Язык 41-го тысячелетия','Словарь',`<div class="filters"><input id="gq" type="search" placeholder="Найти термин"></div><dl class="gloss" id="gd"></dl>`);
  const draw=()=>{const q=$('#gq').value.toLowerCase();$('#gd').innerHTML=TERMS.filter(t=>t.join(' ').toLowerCase().includes(q)).sort((a,b)=>a[0].localeCompare(b[0],'ru')).map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')||'<p>Такого термина пока нет.</p>'};
  $('#gq').oninput=draw;draw();
}

const ARTS=[['terra-panorama','Святая Терра'],['ultramarines-parade','Ультрамарины на Макрагге'],['macragge-panorama','Макрагг'],['horus-hero','Хорус'],['lion-hero','Лев Эль’Джонсон'],['sanguinius-hero','Сангвиний'],['imperial-fists-siege','Имперские Кулаки в осаде'],['space-wolves-fenris','Фенрис'],['mechanicus-forge','Кузница Механикус'],['great-rift-panorama','Великий Разлом'],['aeldari-craftworld','Мир-корабль'],['drukhari-commorragh','Комморра'],['trazyn-hero','Тразин'],['orks-war','Орочья война'],['tyranids-war','Вторжение тиранидов'],['tau-empire','Империя Т’ау']];
function gallery(){
  page('aeldari-craftworld','Иллюстрации проекта','Галерея',`<div class="tiles">${ARTS.map(([a,n],i)=>`<button class="tile" data-i="${i}"><img src="${img(a)}" alt="${n}" loading="lazy"><span><small>${n}</small></span></button>`).join('')}</div><dialog id="lb"><img alt=""><p></p><div><button data-d="-1" aria-label="Назад">‹</button><button data-d="0">Закрыть</button><button data-d="1" aria-label="Дальше">›</button></div></dialog>`);
  const d=$('#lb');let k=0;
  const show=i=>{k=(i+ARTS.length)%ARTS.length;d.querySelector('img').src=img(ARTS[k][0]);d.querySelector('p').textContent=ARTS[k][1]};
  $$('.tile[data-i]').forEach(t=>t.onclick=()=>{show(+t.dataset.i);d.showModal()});
  $$('#lb button').forEach(b=>b.onclick=()=>+b.dataset.d?show(k+ +b.dataset.d):d.close());
  d.onkeydown=e=>{if(e.key==='ArrowRight')show(k+1);if(e.key==='ArrowLeft')show(k-1)};
}

const QUIZ=[['Как называется родной мир Ультрамаринов?',['Макрагг','Фенрис','Баал'],0],['Кто возглавил восстание против Императора в М31?',['Абаддон','Хорус','Магнус'],1],['Какой мир пал во время 13-го Чёрного крестового похода?',['Армагеддон','Крига','Кадия'],2],['Кто коллекционирует историю в Солемнейсе?',['Тразин','Сзарех','Эльдрад'],0],['Какому богу служит Чумная Гвардия?',['Кхорну','Нурглу','Тзинчу'],1],['Где находится Золотой Трон?',['На Марсе','На Титане','На Терре'],2],['Примарх Космических Волков — это…',['Леман Русс','Рогал Дорн','Корвус Коракс'],0],['Что ведёт корабли через варп?',['Ауспик','Астрономикан и Навигатор','Стазис'],1]];
function quiz(){
  let i=0,score=0;
  page('trazyn-hero','Проверьте себя','Испытание инквизитора','<div id="qz" class="quiz"></div>');
  const ask=()=>{const box=$('#qz');if(i===QUIZ.length){box.innerHTML=`<h2>${score} из ${QUIZ.length}</h2><p class="lead">${score>6?'Инквизиция довольна вашими познаниями.':score>3?'Неплохо, аколит. Архив ждёт.':'Подозрительно мало. Загляните в энциклопедию.'}</p><button class="btn" id="again">Ещё раз</button>`;$('#again').onclick=quiz;return}
    const [q,a,c]=QUIZ[i];box.innerHTML=`<span class="kicker">Вопрос ${i+1} из ${QUIZ.length}</span><div class="bar"><i style="width:${i/QUIZ.length*100}%"></i></div><h2>${q}</h2>${a.map(x=>`<button class="ans">${x}</button>`).join('')}<p id="fb" aria-live="polite"></p>`;
    $$('.ans').forEach((b,n)=>b.onclick=()=>{$$('.ans').forEach(x=>x.disabled=true);$$('.ans')[c].classList.add('ok');if(n===c)score++;else b.classList.add('no');$('#fb').innerHTML=`${n===c?'Верно.':'Неверно.'} <button class="btn" id="next">Дальше</button>`;$('#next').onclick=()=>{i++;ask()}})};
  ask();
}

const PAGES={tabletop,hobby,games,screen,books,glossary,gallery,quiz};

/* ---------- эффекты ---------- */
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let io;
function reveal(){
  if(still)return;io?.disconnect();
  io=new IntersectionObserver(es=>{let n=0;es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.animate([{opacity:0,transform:'translateY(28px)'},{opacity:1,transform:'none'}],{duration:550,delay:Math.min(n++*60,420),easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'})})},{threshold:.05});
  $$('#view .card,#view .tile,#view .era,#view .steps li,#view .acc,#view .gloss>div,#view h2').forEach(e=>io.observe(e));
}
function counters(){
  if(still)return;
  $$('[data-count]').forEach(el=>{const n=+el.dataset.count,t0=performance.now(),step=t=>{const p=Math.min(1,(t-t0)/1100);el.textContent=Math.round(n*(1-(1-p)**3));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
}
function embers(){
  if(still)return;
  const c=document.createElement('canvas');c.className='embers';c.setAttribute('aria-hidden','true');document.body.append(c);
  const x=c.getContext('2d');let w,h;const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight};size();addEventListener('resize',size);
  const P=Array.from({length:innerWidth<700?28:65},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.8+.4,v:Math.random()*.5+.15,p:Math.random()*6}));
  (function tick(t=0){x.clearRect(0,0,w,h);for(const e of P){e.y-=e.v;e.x+=Math.sin(t/900+e.p)*.25;if(e.y<-5){e.y=h+5;e.x=Math.random()*w}x.fillStyle=`rgba(255,${120+e.r*50|0},50,${.25+.3*Math.sin(t/400+e.p)**2})`;x.beginPath();x.arc(e.x,e.y,e.r,0,7);x.fill()}requestAnimationFrame(tick)})();
}
addEventListener('pointermove',e=>{const c=e.target.closest?.('.card,.tile');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',`${e.clientX-r.left}px`);c.style.setProperty('--my',`${e.clientY-r.top}px`)},{passive:true});
addEventListener('scroll',()=>{const d=document.documentElement;d.style.setProperty('--read',d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight));const v=document.querySelector('.hero video');if(v&&!still&&scrollY<innerHeight)v.style.transform=`translateY(${scrollY*.3}px)`},{passive:true});
