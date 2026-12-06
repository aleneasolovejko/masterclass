(function(){
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var KEY='mln_pro_v1', S={};
try{S=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){S={}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function toast(t){var el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){el.classList.remove('on')},2200)}
function copy(t,msg){
  function ok(){toast(msg)}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,fb)}else fb();
  function fb(){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){toast('Не вдалось скопіювати')}a.remove()}
}
function e(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* меню */
$('#tocBtn').onclick=function(){$('#toc').classList.toggle('on')};
$$('#toc a').forEach(function(a){a.onclick=function(){$('#toc').classList.remove('on')}});

/* ---------- 130 хуків ---------- */
var cat=-1,lim=12;
var fb=$('#hf');
['Усі'].concat(HOOKS.cats).forEach(function(c,i){var b=document.createElement('button');b.textContent=c;if(i===0)b.className='on';b.onclick=function(){cat=i-1;lim=12;$$('#hf button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');renderH()};fb.appendChild(b)});
function renderH(){
  var q=$('#hq').value.trim().toLowerCase();
  var L=HOOKS.hooks.filter(function(h){return (cat<0||h.c===cat)&&(!q||(h.t+' '+h.e).toLowerCase().indexOf(q)>-1)});
  $('#hc').textContent='Знайдено: '+L.length;
  $('#hl').innerHTML=L.slice(0,lim).map(function(h){return '<div class="hk"><div class="t">'+e(h.t)+'</div><div class="e">Приклад: '+e(h.e)+'</div><button class="mini-btn" data-hook="'+e(h.e)+'">У сценарій →</button></div>'}).join('');
  $('#hm').style.display=L.length>lim?'block':'none';
}
$('#hq').oninput=function(){lim=12;renderH()};
$('#hm').onclick=function(){lim+=12;renderH()};
renderH();

/* ---------- 40 тригерів ---------- */
function renderT(){
  var q=$('#tq').value.trim().toLowerCase();
  $('#tl').innerHTML=T.filter(function(t){return !q||t.join(' ').toLowerCase().indexOf(q)>-1}).map(function(t){
    return '<details class="tech"><summary>'+e(t[0])+'</summary><p>'+e(t[1])+'</p><p class="when"><b>Коли:</b> '+e(t[2])+'</p><p class="ex">'+e(t[3])+'</p></details>'}).join('');
}
$('#tq').oninput=renderT;renderT();

/* ---------- конструктор ---------- */
var form=$('#bf');
var F=['who','hook','frame','screen','story','twist','bridge','insight','out','cta','hunt'];
var HUNT=['Проблеми немає','Проблема є','Шукає рішення','Рішення знайдено','Сумніви','Покупка'];
var HUNT_TIP=[
 'Людина ще не бачить проблему. Покажи сцену, в якій вона впізнає себе, і назви те, що з нею відбувається. Ніяких продажів, тільки «це ж я!»',
 'Вона вже відчуває, що щось не так. Поясни причину через історію і назви прийом простими словами',
 'Вона пробує курси й поради. Покажи, чому звичні способи не працюють, і дай свій кут',
 'Вона порівнює варіанти. Покажи, чим твій шлях відрізняється, на прикладі або кейсі',
 'Вона боїться, що не вийде. Зніми страх кейсом, своєю історією або маленьким кроком без ризику',
 'Вона готова. Просто запроси: кодове слово, запис, реєстрація'];
var THEME_TIP={'Гроші':'Ціни, бренди, дорогі помилки, на чому заробляють і втрачають','Стосунки':'Кохання, сім\'я, дружба, зради: найсильніші людські тригери','Історія':'Справжні події з роком, іменем і цифрою. Факти перевір за джерелами','Психологія':'Ефекти й упередження, які мають назву і пояснюються простими словами','Кіно':'Сцени і герої, яких усі знають, як метафора твоєї теми','Страхи':'Страх бути смішною, осуду, помилки. Без тиску і страху смерті','Здоров\'я':'Тіло, сон, енергія, втома. Без медичних порад'};
var TYPE_TIP={'Трафік':'Широка тема для нових людей, сходинка 0. Заклик м\'який: «збережи» або кодове слово на безкоштовний матеріал','Прогрів':'Сходинки 1–4. Історія + міст + інсайт, а в заклику кодове слово на корисний матеріал','Продаж':'Сходинка 5. Наприкінці прямий заклик на продукт або консультацію'};
var LBL={frame:'Кадр',screen:'Текст на екрані',hook:'Хук',story:'Історія',twist:'Розрив',bridge:'Міст «а тепер ти»',insight:'Інсайт',out:'Висновки',cta:'Заклик'};
var ORDER=['hook','story','twist','bridge','insight','out','cta'];
var VIS=['frame','screen'];

F.forEach(function(n){var el=form.elements[n];if(!el)return;if(S[n])el.value=S[n];el.addEventListener('input',function(){S[n]=el.value;save();build()})});
$$('.chipset',form).forEach(function(cs){
  var name=cs.dataset.name;
  $$('button',cs).forEach(function(b){
    if(S[name]===b.textContent)b.classList.add('on');
    b.onclick=function(){
      var on=b.classList.contains('on');
      $$('button',cs).forEach(function(x){x.classList.remove('on')});
      S[name]=on?'':b.textContent; if(!on)b.classList.add('on');
      if(name==='formula'&&!on){var h=form.elements.hook;if(!h.value||/\[/.test(h.value)){h.value=b.dataset.t;S.hook=h.value}h.focus()}
      save();build();
    };
  });
});

/* хук з бібліотеки або формул */
document.addEventListener('click',function(ev){
  var b=ev.target.closest('[data-hook]'); if(!b)return;
  form.elements.hook.value=b.dataset.hook; S.hook=b.dataset.hook;
  if(b.dataset.f){S.formula=b.dataset.f;$$('[data-name=formula] button',form).forEach(function(x){x.classList.toggle('on',x.textContent===b.dataset.f)})}
  save();build();toast('Хук у конструкторі ✦');
  setTimeout(function(){form.elements.hook.scrollIntoView({behavior:'smooth',block:'center'})},150);
});

function lines(s){return s.split('\n').map(function(x){return x.replace(/^\s*[\d]+[.)]\s*|^\s*[-•]\s*/,'').trim()}).filter(Boolean)}
function script(){
  var parts=[];
  ORDER.forEach(function(k){
    var v=(S[k]||'').trim(); if(!v)return;
    if(k==='out'){v=lines(v).map(function(x,i){return (i+1)+'. '+x}).join('\n')}
    parts.push([k,v]);
  });
  return parts;
}
function build(){
  var P=script(), have={}; P.forEach(function(p){have[p[0]]=1});
  var vis=VIS.filter(function(k){return (S[k]||'').trim()}).map(function(k){return '<span class="lb">'+LBL[k]+'</span>'+e(S[k].trim())}).join('\n');
  $('#out').innerHTML=(vis?vis+'\n':'')+ORDER.map(function(k){
    var v=P.filter(function(p){return p[0]===k})[0];
    return '<span class="lb">'+LBL[k]+'</span>'+(v?e(v[1]):'<span class="ph">'+e(form.elements[k].placeholder.split('\n')[0])+'</span>');
  }).join('\n');
  var txt=P.map(function(p){return p[1]}).join(' ');
  var w=txt.split(/\s+/).filter(Boolean).length, sec=Math.round(w/2.5);
  $('#wc').textContent=w+' слів';
  $('#dur').textContent=w?('≈ '+sec+' сек. відео'+(sec>70?' · задовго, скороти до 60–70':'')):'';
  var th=$('#themeTip'); if(S.theme){th.hidden=false;th.textContent=THEME_TIP[S.theme]}else th.hidden=true;
  var t=$('#typeTip'); if(S.type){t.hidden=false;t.textContent=TYPE_TIP[S.type]}else t.hidden=true;
  var h=$('#huntTip'); if(S.hunt!==undefined&&S.hunt!==''){h.hidden=false;h.textContent=HUNT_TIP[+S.hunt]}else h.hidden=true;
}
build();

$('#copyS').onclick=function(){
  var P=script(); if(!P.length){toast('Спершу заповни хоча б хук');return}
  var v=VIS.filter(function(k){return (S[k]||'').trim()}).map(function(k){return LBL[k]+': '+S[k].trim()}).join('\n');
  copy((v?v+'\n\n':'')+P.map(function(p){return p[1]}).join('\n\n'),'Сценарій скопійовано ✦');
};
$('#copyP').onclick=function(){
  var P=script();
  var hunt=(S.hunt!==undefined&&S.hunt!=='')?(S.hunt+' · '+HUNT[+S.hunt]):'не вказано';
  var p='Ти сценарист рілс і бренд-стратег. Допоможи доробити сценарій для Instagram Reels до 60–70 секунд.\n\n'+
  'КОНТЕКСТ\nТип відео: '+(S.type||'не вказано')+'\nСходинка Ханта глядача: '+hunt+'\nДля кого: '+(S.who||'не вказано')+'\nШирша тема: '+(S.theme||'не обрана')+'\nФормула хука: '+(S.formula||'вільна')+'\nКадр у першу секунду: '+(S.frame||'придумай')+'\nТекст на екрані: '+(S.screen||'придумай')+'\n\n'+
  'ЧЕРНЕТКА\n'+(P.length?P.map(function(x){return LBL[x[0]]+': '+x[1]}).join('\n'):'(порожньо, придумай з нуля під контекст)')+'\n\n'+
  'СТРУКТУРА «ВОРОНКА В ОДНОМУ ВІДЕО»\n1. Потрійний хук на 3 секунди: кадр + текст на екрані (2–5 слів) + перша фраза. Фраза провокаційна, абсурдна або інтригуюча, не шкільне питання\n2. Історія з іншого світу з сильним людським тригером (гроші, сором, кохання, страх бути смішним) і 2–3 живими фактами: рік, ім\'я, цифра\n3. Розрив «а насправді…» і назва прийому, одразу пояснена простими словами\n4. Міст «а тепер ти…»: коротка ситуативка думками самої людини, в якій вона впізнає себе. Ситуативка має ту саму емоцію, що й історія\n5. Інсайт: одна фраза, яку хочеться переслати\n6. 2–3 коротких висновки, останній з жартом\n7. Заклик: одна дія, кодове слово\n\n'+
  'ПРАВИЛА\n- Пиши тільки текст, який я скажу вголос, без опису кадрів\n- Живою розмовною мовою на «ти», як подрузі, з емоціями і знаками оклику там, де є емоція\n- Без води, канцеляриту і штампів, кожне речення з логічним завершенням\n- Ситуативка описує сцену, а не діагноз на кшталт «я лінива»\n- Відео веде людину лише на одну сходинку вище по сходах Ханта\n- Перевір історичні факти й цифри і познач, якщо щось сумнівне\n\n'+
  'Дай 2 варіанти сценарію і 3 альтернативні потрійні хуки (кадр, текст, фраза).';
  copy(p,'Промпт скопійовано, встав у ChatGPT чи Claude ✦');
};
$('#clr').onclick=function(){
  if(!Object.keys(S).some(function(k){return k.indexOf('ck')!==0&&S[k]}))return;
  F.concat(['type','formula','theme']).forEach(function(k){delete S[k]});
  form.reset(); $$('.chipset button',form).forEach(function(x){x.classList.remove('on')});
  save();build();toast('Конструктор очищено');
};

/* ---------- чекліст ---------- */
var cks=$$('#ck input');
function sc(){var n=cks.filter(function(c){return c.checked}).length;$('#score').textContent=n+' з '+cks.length+(n===cks.length?' · знімай, воно готове!':'')}
cks.forEach(function(c){c.checked=!!S[c.id];c.onchange=function(){S[c.id]=c.checked;save();sc()}});
sc();
})();

/* ---------- банк ідей і подарунок ---------- */
(function(){
var $=function(s){return document.querySelector(s)};
var SCRIPT_URL='https://script.google.com/macros/s/AKfycby4l4lFb8Kx6nAaI1gtL_7wlZMt9aUH4E2l4_PI6FtZC1uxc6t5I9H2OXniGjUb-VCA/exec';
var OS='https://aleneasolovejko.github.io/marketing-os/';
function toast(t){var el=$('#toast');el.textContent=t;el.classList.add('on');setTimeout(function(){el.classList.remove('on')},2200)}
var cb=$('#copyBank');
if(cb)cb.onclick=function(){
  var tsv=['Ширша тема','Підтема + хук','Твоя думка','Міст: біль','Інсайт у 3 слова','Заклик','Формат і подача'].join('\t');
  var done=function(){toast('Шаблон скопійовано ✦')};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(tsv).then(done,function(){toast('Не вдалось скопіювати')});
};
var f=$('#pf');if(!f)return;
var saved=null;try{saved=JSON.parse(localStorage.getItem('mos_user')||'null')}catch(e){}
if(saved){f.elements.name.value=saved.name||'';f.elements.email.value=saved.email||'';f.elements.instagram.value=saved.instagram||''}
$('#pfBtn').onclick=function(){
  var d={type:'platform',source:'Гайд Pro',name:f.elements.name.value.trim(),email:f.elements.email.value.trim(),instagram:f.elements.instagram.value.trim()};
  var err=$('#pfErr');
  if(!d.name||!/^\S+@\S+\.\S+$/.test(d.email)||!d.instagram){err.textContent='Заповни, будь ласка, ім\'я, email та Instagram';err.style.display='block';return}
  err.style.display='none';
  try{localStorage.setItem('mos_user',JSON.stringify({name:d.name,email:d.email,instagram:d.instagram}))}catch(e){}
  var go=function(){location.href=OS+'?src=pro#app'};
  $('#pfBtn').textContent='Відкриваю…';
  try{fetch(SCRIPT_URL,{method:'POST',body:JSON.stringify(d),keepalive:true}).catch(function(){})}catch(e){}
  setTimeout(go,700);
};
})();

/* ---------- конструктор сторітелінгу ---------- */
(function(){
var $=function(s){return document.querySelector(s)};
var f=$('#sf');if(!f)return;
var KEY='mln_story_v1',S={};try{S=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
var N=['Ти','Потреба','Дія','Пошук','Знахідка','Ціна','Повернення','Зміна'];
var F=['hook'].concat(N.map(function(_,i){return 'h'+i})).concat(['cta']);
function e(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function lab(k){return k==='hook'?'Хук':k==='cta'?'Сенс і заклик':(+k.slice(1)+1)+'. '+N[+k.slice(1)]}
function toast(t){var el=$('#toast');el.textContent=t;el.classList.add('on');setTimeout(function(){el.classList.remove('on')},2200)}
function copy(t,m){if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){toast(m)},function(){toast('Не вдалось скопіювати')})}
F.forEach(function(k){var el=f.elements[k];if(S[k])el.value=S[k];el.addEventListener('input',function(){S[k]=el.value;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(x){}build()})});
function filled(){return F.filter(function(k){return (S[k]||'').trim()})}
function build(){
  $('#sout').innerHTML=F.map(function(k){var v=(S[k]||'').trim();return '<span class="lb">'+lab(k)+'</span>'+(v?e(v):'<span class="ph">'+e(f.elements[k].placeholder)+'</span>')}).join('\n');
  var w=filled().map(function(k){return S[k]}).join(' ').split(/\s+/).filter(Boolean).length,sec=Math.round(w/2.5);
  $('#swc').textContent=w+' слів';$('#sdur').textContent=w?('≈ '+sec+' сек. відео'+(sec>75?' · задовго, скороти':'')):'';
}
build();
$('#sCopy').onclick=function(){var L=filled();if(!L.length){toast('Спершу заповни хоча б хук');return}copy(L.map(function(k){return S[k].trim()}).join('\n\n'),'Сценарій скопійовано ✦')};
$('#sPrompt').onclick=function(){
  var L=filled();
  var p='Ти сценарист рілс. Допоможи зібрати сторітелінг-рілс до 60–75 секунд за колом Дена Хармона.\n\nМОЇ ЧЕРНЕТКИ\n'+(L.length?L.map(function(k){return lab(k)+': '+S[k].trim()}).join('\n'):'(порожньо, постав мені питання про мою історію по кожному кроку)')+
  '\n\nКОЛО ХАРМОНА\n1. Ти: звичне життя\n2. Потреба: чого захотілось більшого\n3. Дія: крок у невідоме\n4. Пошук: важко, не виходить\n5. Знахідка: те, що шукала\n6. Ціна: чим довелось заплатити\n7. Повернення: назад до звичного, але з новим\n8. Зміна: хто я тепер\n\n'+
  'ПРАВИЛА\n- Тільки текст, який я скажу вголос або дам голосом за кадром\n- Хук з найцікавішого моменту історії, без «привіт»\n- Живою розмовною мовою, від першої особи, з емоціями і конкретними деталями: вік, місто, цифри, відчуття в тілі\n- Порядок (кроки 1–2, 7–8) коротко, хаос (кроки 3–6) найдетальніше, бо саме там людина впізнає себе\n- Без пафосу і моралізаторства, в кінці одна думка-сенс і м\'який заклик\n- Якщо в чернетці чогось бракує, спершу постав мені уточнювальні питання\n\nДай 2 варіанти сценарію і 3 варіанти хука.';
  copy(p,'Промпт скопійовано ✦');
};
$('#sClr').onclick=function(){F.forEach(function(k){delete S[k]});f.reset();try{localStorage.setItem(KEY,'{}')}catch(x){}build();toast('Очищено')};
})();
