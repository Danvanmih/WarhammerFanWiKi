const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NAMES={character:['Персонажи','Персонаж','horus-hero'],legion:['Легионы','Легион','lion-hero'],chapter:['Ордена Астартес','Орден','space-wolves-fenris'],faction:['Фракции','Фракция','aeldari-craftworld'],location:['Миры и регионы','Мир','macragge-panorama'],event:['Войны и события','Событие','imperial-fists-siege'],organization:['Организации','Организация','mechanicus-forge'],arsenal:['Арсенал','Арсенал','orks-war']};
const WORDS={imperium:'Империум',chaos:'Хаос',contested:'Спорная зона',tau:'Т’ау',aeldari:'Аэльдари',drukhari:'Друкхари',necrons:'Некроны',orks:'Орки',tyranids:'Тираниды',destroyed:'Уничтоженный мир',world:'Мир',forge:'Мир-кузница',hive:'Мир-улей',craftworld:'Мир-корабль',region:'Регион',sector:'Сектор',anomaly:'Аномалия',station:'Станция или крепость',site:'Место сражения',tomb:'Мир-гробница',shrine:'Святой мир',deathworld:'Мир смерти',desert:'Пустынный мир',ice:'Ледяной мир',daemon:'Демон-мир',ruin:'Руины',webway:'Паутина',loyalist:'Лоялисты',traitor:'Предатели'};
const word=w=>WORDS[w]||w;
const COLORS={imperium:'#e8c15a',chaos:'#ff4b4b',contested:'#f2f2f2',aeldari:'#5fe0d0',drukhari:'#c77dff',necrons:'#63ff7a',orks:'#a7c83a',tyranids:'#ff7ad1',tau:'#4cc3ff'};
let DB, IDX={};
const img=n=>`assets/${n}.webp`;
const href=(t,id)=>`#${t}--${id}`;
const get=(t,id)=>IDX[t]?.get(id);
const link=(t,id,label)=>get(t,id)?`<a href="${href(t,id)}">${esc(label||get(t,id).name)}</a>`:'';
const artOf=(t,o)=>o.art||null;
const banner=(art,kicker,title)=>`<div class="banner" style="background-image:url('${art}')"><div><span class="kicker">${kicker}</span><h1>${title}</h1></div></div>`;

function card(t,o){
  const colors=o.colors?`<br>${o.colors.map(c=>`<span class="swatch" style="background:${esc(c)}"></span>`).join('')}`:'';
  const a=artOf(t,o);
  return `<a class="card" href="${href(t,o.id)}" ${o.colors?`style="--c:${esc(o.colors[0])}"`:t==='location'?`style="--c:${COLORS[o.affiliation]||COLORS.contested}"`:''}>
  ${a?`<img src="${a}" alt="" loading="lazy">`:''}<div><small>${esc(o.title||o.tagline||o.date||o.category||o.group||o.primarch||(o.type&&word(o.type))||NAMES[t][1])}</small><h3>${esc(o.name)}</h3><p>${esc(o.summary)}</p>${colors}</div></a>`;
}

function home(){
  const tile=(h,art,name,sub)=>`<a class="tile" href="${h}"><img src="${img(art)}" alt="" loading="lazy"><span>${name}<small>${sub}</small></span></a>`;
  const key=[['character','guilliman'],['character','lion'],['character','horus'],['character','sanguinius'],['character','trazyn'],['event','horus-heresy'],['location','terra'],['location','eye-of-terror']].filter(x=>get(...x));
  $('#view').innerHTML=`
  <section class="hero"><video src="assets/hero.mp4" poster="${img('terra-panorama')}" autoplay muted loop playsinline></video>
    <button class="pause" aria-label="Пауза видео">❚❚</button>
    <div class="hero-copy"><h1>Imperium Archive</h1><p>Во мраке далёкого будущего есть только война. Здесь собрана её летопись: примархи, легионы, ордена, ксеносы и миры 41-го тысячелетия.</p>
    <a class="btn" href="#map">Открыть карту галактики</a><a class="btn alt" href="#chronicle">Начать с хроники</a></div></section>
  <div class="wrap"><h2>Разделы архива</h2><div class="tiles">
    ${tile('#map','great-rift-panorama','Карта галактики',`${DB.location.length} миров на карте`)}
    ${Object.entries(NAMES).map(([t,[n,,a]])=>tile('#cat-'+t,a,n,`${DB[t].length} записей`)).join('')}
    ${tile('#chronicle','horus-hero','Хроника галактики',`${DB.eras.length} эпох`)}
    ${tile('#video','sanguinius-hero','Видеотека','Ролики о лоре')}
    ${tile('#tabletop','orks-war','Настольные игры','40K, Kill Team, Necromunda')}${tile('#games','imperial-fists-siege','Видеоигры',`${GAMES.length} игр`)}${tile('#screen','lion-hero','На экране','Анимация и сериалы')}${tile('#books','terra-panorama','Книги','С чего начать читать')}${tile('#hobby','mechanicus-forge','Хобби','Сборка и покраска')}${tile('#glossary','tau-empire','Словарь',`Терминов: ${TERMS.length}`)}${tile('#gallery','aeldari-craftworld','Галерея',`${ARTS.length} артов`)}${tile('#quiz','trazyn-hero','Испытание','Проверьте знания')}
  </div></div>
  <div class="numbers">${[[Object.keys(NAMES).reduce((s,t)=>s+DB[t].length,0),'записей'],[DB.location.length,'миров на карте'],[GAMES.length,'видеоигр'],[DB.eras.length,'эпох']].map(([n,l])=>`<div><b data-count="${n}">${n}</b>${l}</div>`).join('')}</div>
  <div class="thought"><span>«Надежда — первый шаг на пути к разочарованию»</span></div>
  <div class="wrap"><h2>Ключевые досье</h2><div class="cards">${key.map(([t,i])=>card(t,get(t,i))).join('')}</div>
  <p style="margin-top:24px"><button class="btn alt" id="random">Случайная запись</button></p></div>`;
  const v=$('.hero video'),b=$('.pause');
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){v.pause();b.textContent='▶'}
  b.onclick=()=>v.paused?v.play():v.pause();
  v.onplay=()=>b.textContent='❚❚';v.onpause=()=>b.textContent='▶';
  counters();clearInterval(window.th);const T=['«Надежда — первый шаг на пути к разочарованию»','«Невинность ничего не доказывает»','«Открытый разум — крепость с распахнутыми воротами»','«Император защищает»'];let k=0;if(!still)window.th=setInterval(()=>{const s=$('.thought span');if(!s)return clearInterval(window.th);s.style.opacity=0;setTimeout(()=>{s.textContent=T[++k%T.length];s.style.opacity=1},600)},6000);
  $('#random').onclick=()=>{const t=Object.keys(NAMES)[Math.random()*8|0];location.hash=href(t,DB[t][Math.random()*DB[t].length|0].id)};
}

const FILTERS={location:['affiliation','Любой контроль'],legion:['allegiance','Все стороны'],chapter:['parentLegion','Все генолинии'],arsenal:['category','Все категории'],organization:['group','Все группы'],faction:['group','Все группы']};
function catalog(t){
  const [field,all]=FILTERS[t]||[];
  const vals=field?[...new Set(DB[t].map(o=>o[field]).filter(Boolean))]:[];
  const label=v=>field==='parentLegion'?get('legion',v)?.name||v:word(v);
  $('#view').innerHTML=`${banner(img(NAMES[t][2]),'Архив',NAMES[t][0])}<div class="wrap"><div class="filters"><input id="f" type="search" placeholder="Фильтр по тексту">${vals.length?`<select id="s"><option value="">${all}</option>${vals.map(v=>`<option value="${esc(v)}">${esc(label(v))}</option>`).join('')}</select>`:''}<span id="n" class="kicker"></span></div><div class="cards" id="cards"></div></div>`;
  const draw=()=>{const q=$('#f').value.toLowerCase(),s=$('#s')?.value;const a=DB[t].filter(o=>(!s||o[field]===s)&&(!q||o._s.includes(q)));$('#cards').innerHTML=a.map(o=>card(t,o)).join('')||'<p>Когитатор ничего не нашёл. Измените фильтр.</p>';$('#n').textContent=`Найдено: ${a.length}`};
  $('#f').oninput=draw;if($('#s'))$('#s').onchange=draw;draw();
}

function article(t,o){
  const d=o.dossier||{},m=o.matrix||{};
  const rows=[['Титул',d.epithet],['Сторона',d.allegiance||(o.allegiance&&word(o.allegiance))],['Статус',d.status||o.status],['Родной мир',d.home||o.home],['Легион',d.legion||(o.parentLegion&&get('legion',o.parentLegion)?.name)],['Примарх',o.primarch],['Магистр',o.master],['Основание',o.founding],['Специализация',o.specialty],['Сейчас',o.current],['Флагман',d.flagship],['Реликвии',d.relics?.join(', ')],['Кампании',d.campaigns?.join(', ')],['Дата',o.date],['Сегментум',o.segmentum],['Контроль',o.affiliation&&word(o.affiliation)],['Тип',o.type&&t==='location'&&word(o.type)],['Доктрина',m.doctrine],['Культура',m.culture],['Перелом',m.fracture],['Наследие',m.legacy]].filter(r=>r[1]);
  const paras=x=>Array.isArray(x)?x.map(p=>`<p>${esc(p)}</p>`).join(''):x?`<p>${esc(x)}</p>`:'';
  const list=(h,x)=>x?.length?`<h2>${h}</h2><ul>${x.map(v=>`<li>${esc(Array.isArray(v)?v.join(' — '):v)}</li>`).join('')}</ul>`:'';
  const conns=new Map();
  (o.connections||[]).forEach(([ct,id,l])=>get(ct,id)&&conns.set(href(ct,id),l||get(ct,id).name));
  (d.relations||[]).forEach(([id,l])=>get('character',id)&&conns.set(href('character',id),`${get('character',id).name}: ${l}`));
  if(t==='legion')DB.chapter.filter(c=>c.parentLegion===o.id).forEach(c=>conns.set(href('chapter',c.id),c.name));
  if(o.parentLegion&&get('legion',o.parentLegion))conns.set(href('legion',o.parentLegion),get('legion',o.parentLegion).name);
  (BACK.get(`${t}:${o.id}`)||[]).forEach(([bt,b])=>conns.set(href(bt,b.id),b.name));
  const onMap=t==='location'?[o.id]:(d.mapNodes||[]).filter(i=>get('location',i));
  $('#view').innerHTML=`${banner(o.art||img(NAMES[t][2]),`<a href="#cat-${t}">${NAMES[t][0]}</a>`,esc(o.name))}
  <div class="wrap article"><article>
    ${o.en&&o.en!==o.name?`<span class="kicker">${esc(o.en)}</span>`:''}<p class="lead">${esc(o.summary)}</p>
    ${o.pillars?`<div class="pillars">${o.pillars.map(p=>`<div><b>${esc(p[0])}</b><br>${esc(p[1])}</div>`).join('')}</div>`:''}
    ${o.history&&String(o.history)!==o.summary?`<h2>История</h2>${paras(o.history)}`:''}
    ${o.importance?`<h2>Значение</h2><p>${esc(o.importance)}</p>`:''}
    ${(o.sections||[]).map(([h,b])=>`<h2>${esc(h)}</h2><p>${esc(b)}</p>`).join('')}
    ${list('Коротко',o.facts)}${list('Чем известны',o.knownFor)}${list('Книги',o.books)}${list('Игры',o.games)}
  </article><aside>
    ${rows.length?`<div class="box"><dl>${rows.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>${o.colors?o.colors.map(c=>`<span class="swatch" style="background:${esc(c)}"></span>`).join(''):''}</div>`:''}
    ${onMap.length?`<div class="box"><h3>На карте</h3><div class="links">${onMap.map(i=>`<a href="#map--${i}">${esc(get('location',i).name)}</a>`).join('')}</div></div>`:''}
    ${conns.size?`<div class="box"><h3>Связанные записи</h3><div class="links">${[...conns].slice(0,40).map(([h,l])=>`<a href="${h}">${esc(l)}</a>`).join('')}</div></div>`:''}
    ${o.sources?.length?`<div class="box"><h3>Источники</h3>${o.sources.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noreferrer">${esc(n)} ↗</a>`).join('<br>')}</div>`:''}
  </aside></div>`;
}

function chronicle(){
  $('#view').innerHTML=`${banner(img('great-rift-panorama'),'От Войны в Небесах до эры Индомитус','Хроника галактики')}<div class="wrap"><div class="chron">${DB.eras.map(e=>`<section class="era" style="--c:${esc(e.color)}"><span class="kicker">${esc(e.period)}</span><h2>${esc(e.title)}</h2><p class="lead">${esc(e.lead)}</p><p>${esc(e.body)}</p>
  ${e.why?`<details><summary>Почему это важно</summary><p>${esc(e.why)}</p>${e.learn?`<ul>${e.learn.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}</details>`:''}
  <div class="links">${(e.events||[]).map(i=>link('event',i)).join('')}</div></section>`).join('')}</div></div>`;
}

const VIDEOS=[
  ['EJsKS7vMeFA','WARHAMMER 40 000 — всё, что нужно знать','WISH HAMMER','Для новичков · RU'],
  ['Fr8XbaNyZ9g','Ересь Хоруса: 8 лет Ереси','Экспедиция Альфа','Хронология · RU'],
  ['KyPjE1Sn-Ts','The Emperor of Man [1] — The Rise of Humanity','Luetin09','Лор · EN'],
  ['2F3y2bJzDJQ','The Emperor of Man [2] — Heresy & The Imperium','Luetin09','Лор · EN'],
  ['9pRh-yKziY8','The entire Horus Heresy timeline in 40 mins','Arbitor Ian','Обзор · EN']];
function video(){
  $('#view').innerHTML=`${banner(img('sanguinius-hero'),'Смотреть','Видеотека')}<div class="wrap">
  <h2>Заставка архива</h2><video class="reel" src="assets/hero.mp4" controls muted loop playsinline preload="metadata"></video>
  <h2>О лоре на YouTube</h2><div class="videos">${VIDEOS.map(([id,t,a,k])=>`<a class="card" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noreferrer"><div><small>${k}</small><h3>▶ ${esc(t)}</h3><p>${esc(a)}</p></div></a>`).join('')}
  <a class="card" href="https://www.warhammer-community.com/en-gb/articles/8ovvyar9/astartes-ii-teaser-trailer-watch-it-right-now/" target="_blank" rel="noreferrer"><div><small>Официальная анимация · EN</small><h3>▶ Astartes II: тизер</h3><p>Warhammer Community</p></div></a></div></div>`;
}

/* ---------- map ---------- */
const P=o=>[o.x*16,o.y*12];
const ROUTES=[
  ['heresy','30k','Хорус: путь к Терре','#ff4b4b',['ullanor','davins-moon','isstvan-iii','isstvan-v','molech','terra']],
  ['prospero','30k','Волки идут на Просперо','#9fd6ff',['fenris','prospero']],
  ['ultra','30k','Калт и Ультрамар','#4c7dff',['macragge','calth-world']],
  ['indomitus','40k','Крестовый поход Индомитус','#ffd86b',['terra','vigilus','cadia','armageddon','macragge']],
  ['behemoth','40k','Флот-улей Бегемот','#ff7ad1',['behemoth-route','macragge']],
  ['leviathan','40k','Флот-улей Левиафан','#d57aff',['leviathan-route','baal']],
  ['kraken','40k','Флот-улей Кракен','#ff9a7a',['kraken-route','iyanden']]];
function map(focus){
  const locs=DB.location, types=[...new Set(locs.map(l=>l.type))];
  $('#view').innerHTML=`<div class="map-page">
  <div class="map-bar"><button data-era="40k" aria-pressed="true">40K · M42</button><button data-era="30k" aria-pressed="false">30K · Ересь</button>
  <input id="mq" type="search" placeholder="Найти мир: Терра, Кадия…" list="mlist"><datalist id="mlist">${locs.map(l=>`<option value="${esc(l.name)}">`).join('')}</datalist>
  <select id="mf"><option value="">Любой контроль</option>${[...new Set(locs.map(l=>l.affiliation))].map(a=>`<option value="${a}">${esc(word(a))}</option>`).join('')}</select>
  <select id="mt"><option value="">Все типы</option>${types.map(a=>`<option value="${a}">${esc(word(a))}</option>`).join('')}</select>
  <label><input type="checkbox" id="mr" checked> Маршруты</label></div>
  <div class="map-layout"><div class="map-box"><svg id="map" role="img" aria-label="Карта галактики"><image href="assets/galaxy.webp" width="1600" height="1200"/>
    ${[['ОБСКУРУС',520,150],['СОЛАР',800,780],['УЛЬТИМА',1280,520],['ТЕМПЕСТУС',760,1040],['ПАЦИФИКУС',300,700]].map(([n,x,y])=>`<text class="seg" x="${x}" y="${y}" font-size="34">${n}</text>`).join('')}
    <g id="routes"></g><g id="pts">${locs.map(l=>`<g class="pt" data-id="${l.id}" tabindex="0" role="button" aria-label="${esc(l.name)}"><circle fill="${COLORS[l.affiliation]||(l.type==='destroyed'?'#8d8d8d':COLORS.contested)}"/><text>${esc(l.name)}</text></g>`).join('')}</g></svg>
    <div class="ctrl"><button id="zi" aria-label="Приблизить">+</button><button id="zo" aria-label="Отдалить">−</button><button id="zr" aria-label="Вся карта">⌂</button></div>
    <div class="legend">${Object.entries(COLORS).map(([k,c])=>`<span><i style="background:${c}"></i>${word(k)}</span>`).join('')}<span><i style="background:#8d8d8d"></i>Уничтожен</span></div></div>
  <aside class="map-side" id="side"></aside></div></div>`;
  const svg=$('#map'),pts=$$('.pt'),MAJOR=['terra','cadia','macragge','eye-of-terror','baal','fenris','armageddon','commorragh','tau','pariah-nexus','octarius','maelstrom'];
  const order=[...pts].sort((a,b)=>{const r=g=>{const i=MAJOR.indexOf(g.dataset.id);return i<0?99:i};return r(a)-r(b)});
  let vb={x:0,y:0,w:1600},era='40k',sel=null;
  const size=()=>svg.getBoundingClientRect();
  const fit=()=>{const r=size(),small=r.width<600;vb.w=small?1100:Math.max(1500,1000*r.width/r.height);vb.x=800-vb.w/2;vb.y=600-vb.w*r.height/r.width/2;draw()};
  function draw(){
    const r=size();if(!r.width)return;const h=vb.w*r.height/r.width,u=vb.w/r.width;
    svg.setAttribute('viewBox',`${vb.x} ${vb.y} ${vb.w} ${h}`);
    const used=[],zoom=1500/vb.w;
    for(const g of order){
      if(g.style.display==='none')continue;
      const o=get('location',g.dataset.id),[x,y]=P(o),major=MAJOR.includes(o.id)||o.id===sel,c=g.firstElementChild,t=g.lastElementChild;
      c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',(o.id===sel?9:major?6.5:4.5)*u);c.setAttribute('stroke-width',2*u);
      t.setAttribute('x',x+9*u);t.setAttribute('y',y+4*u);t.setAttribute('font-size',(major?14:12.5)*u);t.setAttribute('stroke-width',3*u);
      const sx=(x-vb.x)/u,sy=(y-vb.y)/u,box=[sx+8,sy-8,sx+10+o.name.length*6.6,sy+8];
      const show=o.id===sel||((major||zoom>1.7)&&!used.some(b=>box[0]<b[2]&&box[2]>b[0]&&box[1]<b[3]&&box[3]>b[1]));
      t.style.display=show?'':'none';if(show)used.push(box);
    }
  }
  function zoom(k,cx,cy){const r=size();cx??=r.width/2;cy??=r.height/2;const u=vb.w/r.width,w=Math.min(2600,Math.max(160,vb.w/k)),n=w/r.width;vb.x+=cx*(u-n);vb.y+=cy*(u-n);vb.w=w;draw()}
  function routes(){
    const list=ROUTES.filter(r=>r[1]===era);
    $('#routes').innerHTML=$('#mr').checked?list.map(([,, ,c,ids])=>`<path class="route" stroke="${c}" d="M${ids.map(i=>get('location',i)).filter(Boolean).map(o=>P(o).join(' ')).join(' L')}"/>`).join(''):'';
  }
  function idle(){$('#side').innerHTML=`<h3>Астрографический когитатор</h3><p>Нажмите на точку, чтобы открыть досье. Колесо мыши или два пальца меняют масштаб, перетаскивание двигает карту. Подписи появляются по мере приближения.</p><h3>Маршруты</h3>${ROUTES.filter(r=>r[1]===era).map(r=>`<p><span class="swatch" style="background:${r[3]}"></span>${r[2]}</p>`).join('')}<p><small>Карта схематическая: расположение миров и линии маршрутов приблизительны.</small></p>`}
  function select(id,center){
    const o=get('location',id);if(!o)return;sel=id;pts.forEach(g=>{g.classList.toggle('sel',g.dataset.id===id);if(g.dataset.id===id)g.style.display=''});
    if(center){const r=size();vb.w=Math.min(vb.w,520);const [x,y]=P(o);vb.x=x-vb.w/2;vb.y=y-vb.w*r.height/r.width/2}
    $('#side').innerHTML=`${o.art?`<img src="${o.art}" alt="" style="width:100%">`:''}<span class="kicker">${esc(word(o.type))} · ${esc(o.segmentum)}</span><h2>${esc(o.name)}</h2><p><span class="swatch" style="background:${COLORS[o.affiliation]||'#8d8d8d'}"></span>${esc(word(o.affiliation))}</p><p>${esc(o.summary)}</p><p>${esc(o.importance)}</p><a class="btn" href="${href('location',o.id)}">Полное досье</a>`;
    draw();
  }
  function filter(){
    const f=$('#mf').value,t=$('#mt').value,q=$('#mq').value.trim().toLowerCase();
    pts.forEach(g=>{const o=get('location',g.dataset.id);g.style.display=(!f||o.affiliation===f)&&(!t||o.type===t)&&(!q||o.name.toLowerCase().includes(q))?'':'none'});
    const hit=q&&(locs.find(l=>l.name.toLowerCase()===q));if(hit)select(hit.id,true);else draw();
  }
  const ptr=new Map();let moved=0,down=null;
  svg.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===1){moved=0;down=e.target.closest('.pt')?.dataset.id}else down=null;svg.setPointerCapture(e.pointerId);svg.classList.add('drag')});
  svg.addEventListener('pointermove',e=>{
    const p=ptr.get(e.pointerId);if(!p)return;const before=[...ptr.values()].map(v=>[...v]);ptr.set(e.pointerId,[e.clientX,e.clientY]);const after=[...ptr.values()],r=size();
    const dx=e.clientX-p[0],dy=e.clientY-p[1];moved+=Math.abs(dx)+Math.abs(dy);
    if(after.length===1){const u=vb.w/r.width;vb.x-=dx*u;vb.y-=dy*u;draw()}
    else{const d=a=>Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);zoom(d(after)/(d(before)||1),(after[0][0]+after[1][0])/2-r.left,(after[0][1]+after[1][1])/2-r.top)}
  });
  const up=e=>{ptr.delete(e.pointerId);if(!ptr.size){svg.classList.remove('drag');if(e.type==='pointerup'&&down&&moved<8)select(down);down=null}};
  svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
  svg.addEventListener('wheel',e=>{e.preventDefault();const r=size();zoom(e.deltaY<0?1.18:1/1.18,e.clientX-r.left,e.clientY-r.top)},{passive:false});
  svg.addEventListener('keydown',e=>{const g=e.target.closest('.pt');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();select(g.dataset.id)}});
  $('#zi').onclick=()=>zoom(1.4);$('#zo').onclick=()=>zoom(1/1.4);$('#zr').onclick=fit;
  $('#mq').oninput=filter;$('#mf').onchange=filter;$('#mt').onchange=filter;$('#mr').onchange=routes;
  $$('[data-era]').forEach(b=>b.onclick=()=>{era=b.dataset.era;$$('[data-era]').forEach(x=>x.setAttribute('aria-pressed',x===b));routes();if(!sel)idle()});
  window.onresize=draw;
  routes();idle();fit();if(focus)select(focus,true);
}

/* ---------- router ---------- */
function menu(open){$('#nav').classList.toggle('open',open);$('#menuBtn').setAttribute('aria-expanded',open)}
$$('.grp>button').forEach(b=>{const g=b.parentElement,set=o=>{$$('.grp').forEach(x=>x!==g&&x.classList.remove('open'));g.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
  b.onclick=()=>set(!g.classList.contains('open'));g.onpointerenter=e=>e.pointerType==='mouse'&&innerWidth>1000&&set(true);g.onpointerleave=e=>{if(e.pointerType==='mouse'&&innerWidth>1000){set(false);b.blur()}}});
document.addEventListener('click',e=>{if(!e.target.closest('.grp'))$$('.grp').forEach(g=>g.classList.remove('open'))});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu(false);$$('.grp').forEach(g=>g.classList.remove('open'));document.activeElement?.blur()}});
let BACK=new Map();
function route(){
  const h=location.hash.slice(1)||'home',[a,id]=h.split('--');
  window.onresize=null;$('#results').hidden=true;menu(false);$$('.grp').forEach(g=>g.classList.remove('open'));document.activeElement?.closest?.('nav')&&document.activeElement.blur();
  if(a==='map')map(id);
  else if(a.startsWith('cat-')&&DB[a.slice(4)])catalog(a.slice(4));
  else if(a==='chronicle')chronicle();
  else if(a==='video')video();
  else if(Object.hasOwn(PAGES,a))PAGES[a]();
  else if(id&&get(a,id))article(a,get(a,id));
  else home();
  $$('nav a').forEach(x=>x.classList.toggle('on',x.hash==='#'+h||x.hash==='#cat-'+a||x.hash==='#'+a));
  $$('.grp').forEach(g=>g.classList.toggle('on',!!g.querySelector('a.on')));
  const v=$('#view');v.classList.remove('enter');void v.offsetWidth;v.classList.add('enter');setTimeout(()=>v.classList.remove('enter'),600);reveal();
  window.scrollTo({top:0,behavior:'instant'});
}
function search(){
  const q=$('#q').value.trim().toLowerCase(),box=$('#results');box.hidden=q.length<2;if(box.hidden)return;
  const hits=[];for(const t in NAMES)for(const o of DB[t]){const n=(o.name+' '+(o.en||'')).toLowerCase();const s=n.includes(q)?2:o._s.includes(q)?1:0;if(s)hits.push([s,t,o])}
  hits.sort((a,b)=>b[0]-a[0]);
  box.innerHTML=hits.slice(0,25).map(([,t,o])=>`<a href="${href(t,o.id)}">${esc(o.name)}<small>${NAMES[t][1]}</small></a>`).join('')||'<a>Ничего не найдено</a>';
}
fetch('data.json').then(r=>{if(!r.ok)throw r.status;return r.json()}).then(d=>{
  DB=d;for(const t in NAMES){IDX[t]=new Map(d[t].map(o=>[o.id,o]));d[t].forEach(o=>o._s=JSON.stringify(o).toLowerCase())}
  for(const t in NAMES)for(const o of d[t])for(const [ct,id] of o.connections||[]){const k=`${ct}:${id}`;if(!BACK.has(k))BACK.set(k,[]);BACK.get(k).push([t,o])}
  $('#q').oninput=search;$('#menuBtn').onclick=()=>menu(!$('#nav').classList.contains('open'));embers();
  document.addEventListener('click',e=>{if(!e.target.closest('.results,.search'))$('#results').hidden=true;if(e.target.closest('.results a')){$('#q').value=''}});
  addEventListener('hashchange',route);route();
}).catch(()=>{$('#view').innerHTML='<p class="loading">Не удалось загрузить архив. Обновите страницу.</p>'});
