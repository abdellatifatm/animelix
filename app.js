// Animelex — search, filter, my list, mobile menu (no backend, demo auth)
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const burger=$('.burger'),links=$('.links');
if(burger)burger.addEventListener('click',()=>{const o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
const cards=$$('.card');let filter='all',query='';
function apply(){let visible=0;cards.forEach(c=>{const ok=(filter==='all'||c.dataset.type===filter)&&c.dataset.title.includes(query);c.style.display=ok?'':'none';if(ok)visible++});
const nr=$('#noresult');if(nr)nr.hidden=visible>0;
$$('#anime,#movies').forEach(sec=>{const any=$$('.card',sec).some(c=>c.style.display!=='none');sec.style.display=any?'':'none'})}
const search=$('#search');
if(search)search.addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();apply()});
$$('.chip').forEach(ch=>ch.addEventListener('click',()=>{$$('.chip').forEach(c=>c.classList.remove('active'));ch.classList.add('active');filter=ch.dataset.filter;apply()}));
const KEY='animelex-mylist';
const getList=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return[]}};
function renderList(){const list=getList(),ul=$('#mylist-items'),empty=$('#mylist-empty');
if(ul){ul.innerHTML=list.map(t=>`<li>★ ${t}</li>`).join('');if(empty)empty.style.display=list.length?'none':''}
$$('[data-fav]').forEach(b=>{const saved=list.includes(b.dataset.fav);b.classList.toggle('saved',saved);
if(b.classList.contains('fav'))b.textContent=saved?'✓':'＋';
else b.textContent=saved?'✓ In My List':'＋ My List'})}
$$('[data-fav]').forEach(b=>b.addEventListener('click',()=>{let list=getList();const t=b.dataset.fav;
list=list.includes(t)?list.filter(x=>x!==t):[...list,t];localStorage.setItem(KEY,JSON.stringify(list));renderList()}));
renderList();
function demoAuth(e){e.preventDefault();location.href='index.html#anime';return false}
