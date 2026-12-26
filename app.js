
const $=s=>document.getElementById(s), tabs=['Салюты','Римские свечи','Петарды','Бенгальские огни','Ракеты и вертушки','Фестивальные шары'],rub=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₽',names=['Все',...tabs],hero=[51,65,56,84,78,35,43,57,89,86,81,44],rank=x=>hero.includes(x.i)?hero.indexOf(x.i):100+x.i;
$('star').innerHTML=Array.from({length:12},(_,i)=>'<path transform="rotate('+i*30+' 20 20)" d="M20 14V'+(i%2?6:2)+'"/>').join('');
const heart='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 21 3 12C-3 5 6-1 12 6 18-1 27 5 21 12Z"/></svg>',play='<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><path d="M2 1Q2 0 3 1L13 7 3 13Q2 14 2 13Z"/></svg>';
let likes=new Set,category=0,only=false,liked=false,diag=$('detail'),shown=[],current;
try{likes=new Set(JSON.parse(localStorage.getItem('flash-favs')||'[]'))}catch{}
function save(i){likes.has(i)?likes.delete(i):likes.add(i);try{localStorage.setItem('flash-favs',JSON.stringify([...likes]))}catch{}render()}
const norm=t=>t.toLowerCase().replaceAll('ё','е').replace(/[рсоке]/g,c=>({'р':'p','с':'c','о':'o','к':'k','е':'e'}[c])).replace(/[^а-яa-z0-9+]/g,'');
const specs=x=>x.z?x.z+' '+(x.t===5?'зарядов':x.z%10===1&&x.z%100!==11?'залп':x.z%10>=2&&x.z%10<=4&&!(x.z%100>=12&&x.z%100<=14)?'залпа':'залпов')+' · '+x.m+'″':x.u;
const available = data.filter(x => !x.soldOut);
function render(){
 const limit=+$('budget').value,q=norm($('query').value),sort=+$('sorting').value;
 shown=available.filter(x=>(!category||category===x.t+1)&&(!liked||likes.has(x.i))&&(!only||x.v)&&(!limit||(limit<0?x.p>=5000:x.p<=limit))&&(!q||norm(x.n+' '+x.k+' '+tabs[x.t]+' '+(x.t===3?'бенгальская свеча':'')).includes(q))).sort((a,b)=>[rank(a)-rank(b),a.p-b.p,b.p-a.p,b.z-a.z,a.n.localeCompare(b.n,'ru'),a.i-b.i][$('sorting').value]);
 $('fav').innerHTML=heart+' Избранное <span>'+available.filter(x=>likes.has(x.i)).length+'</span>';$('fav').classList.toggle('active',liked);
 $('videos').classList.toggle('active',only);
 $('cats').innerHTML=names.map((n,i)=>'<button data-cat="'+i+'" class="'+(i===category?'active':'')+'">'+n+'</button>').join('');

 $('total').innerHTML=(liked?'Избранное':category?names[category]:'Каталог')+' <small>'+shown.length+' из '+available.length+'</small>';
 $('clear').hidden=!(category||liked||only||q||limit||sort);
 $('list').innerHTML=shown.map(x=>'<article><button class="heart '+(likes.has(x.i)?'like':'')+'" aria-label="Избранное — '+x.n+'" aria-pressed="'+likes.has(x.i)+'" data-heart="'+x.i+'">'+heart+'</button><button class="photo" data-open="'+x.i+'"><img loading="lazy" alt="'+x.n+'"></button><div class="code">'+x.k+'</div><button class="name" data-open="'+x.i+'">'+x.n+'</button><div class="spec">'+specs(x)+'</div><div class="row"><div class="money">'+priceLabel(x)+'</div><button class="play" data-'+(x.v?'video':'open')+'="'+x.i+'">'+(x.v?play+' Видео':'Фото искр')+'</button></div></article>').join('')||'<div class="empty">Нет подходящих товаров. Попробуйте другой фильтр.</div>';
 document.querySelectorAll('.photo img').forEach((el,i)=>el.src=shown[i].pic)
}
function reset(){category=0;only=liked=false;$('query').value='';$('budget').value=$('sorting').value='0';render()}
function show(i,video=false){
 const x=data[i-1],v=x.v,yt=v.includes('youtube.com'),url=v.includes('private')?v:v.replace('rutube.ru/play/embed/','rutube.ru/video/');
 current=i;
 diag.innerHTML='<div class="detail"><div class="top"><small>'+tabs[x.t]+' · '+x.k+'</small><button class="close" aria-label="Закрыть" data-close>×</button></div><div class="stage" id="stage"></div><div class="row"><div><h2>'+x.n+'</h2><p>'+specs(x)+(x.z?' · '+x.u:'')+'</p></div><div class="pricebox"><div class="money">'+priceLabel(x)+'</div>'+(v?'<button class="play" data-'+(video?'open':'video')+'="'+i+'">'+(video?'К фото':play+' Смотреть видео')+'</button>':'<small>Видео не найдено</small>')+'</div></div><nav><button data-prev>←</button><button data-next>→</button><button class="text" data-save>'+ (likes.has(i)?'Из избранного':'В избранное')+'</button>'+(v?'<a target="_blank" rel="noopener" href="'+url+'">Открыть видео ↗</a>':'')+(x.alt&&x.alt!==v?'<a target="_blank" rel="noopener" href="'+x.alt+'">YouTube ↗</a>':'')+'<a target="_blank" rel="noopener" href="'+x.s+'">Источник фото ↗</a></nav></div>';
 let stage=$('stage');
 if(!video){let img=new Image();img.src=x.pic;img.alt=x.n;stage.append(img);if(x.effect){stage.classList.add('dual');const effect=new Image();effect.src=x.effect;effect.alt="Эффект";stage.append(effect);diag.querySelector('nav').insertAdjacentHTML('beforeend','<a target="_blank" rel="noopener" href="https://www.ru-fire.ru/catalog/khlopushki-bengalskie-svechi/svecha-bengalskaya-200-mm-festivalnaya/">Источник фото искр ↗</a>')}}
 else if(yt){stage.innerHTML='<div class="external"><a class="primary" target="_blank" rel="noopener" href="'+v+'">Смотреть на YouTube ↗</a></div>'}
 else if(v.endsWith('mp4')){stage.innerHTML='<video src="'+v+'" autoplay controls playsinline></video>'}
 else stage.innerHTML='<iframe title="Демонстрация" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen src="'+v+'"></iframe>';
 if(!diag.open)diag.showModal();diag.scrollTop=0
}
function step(n){if(!shown.length){diag.close();return}const j=shown.findIndex(x=>x.i===current);show(shown[(j+n+shown.length)%shown.length].i)}
document.addEventListener('click',e=>{
 let el=e.target.closest('button');if(!el)return;let d=el.dataset;
 if(d.cat){category=+d.cat;render()}
 if(d.open)show(+d.open);if(d.video)show(+d.video,true);
 if(d.heart)save(+d.heart);
 if('close'in d)diag.close();if('prev'in d)step(-1);if('next'in d)step(1);
 if('save'in d){save(current);el.textContent=likes.has(current)?'Из избранного':'В избранное'}
})
diag.addEventListener('close',()=>diag.innerHTML='');
diag.onclick=e=>{if(e.target===diag)diag.close()};
document.onkeydown=e=>{if(diag.open&&e.target.tagName!=='VIDEO'&&e.key.startsWith('Arrow')&&['Left','Right'].includes(e.key.slice(5)))step(e.key==='ArrowLeft'?-1:1)};
$('videos').onclick=()=>{only=!only;render()};$('fav').onclick=()=>{liked=!liked;render();scrollTo(0,0)};$('clear').onclick=reset;
$('query').oninput=render;$('sorting').onchange=$('budget').onchange=render;
onscroll=()=>$('topbtn').hidden=scrollY<600;$('topbtn').onclick=()=>scrollTo(0,0);
render();


function priceLabel(x){return x.maxPrice ? x.p+'–'+rub(x.maxPrice) : rub(x.p)}
