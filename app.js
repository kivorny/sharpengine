
async function catalog(base){const r=await fetch(base+'plugins.json');if(!r.ok)throw 0;return (await r.json()).plugins}
function card(p,base){const a=document.createElement('a');a.className='card';a.href=base+'plugins/plugin/?id='+encodeURIComponent(p.id);
a.innerHTML='<div class="cat"></div><h3></h3><p></p><div class="meta"><span class="v"></span><span class="badge"></span></div>';
a.querySelector('.cat').textContent=p.category;a.querySelector('h3').textContent=p.name;
a.querySelector('p').textContent=p.description;a.querySelector('.v').textContent='v'+p.version;
a.querySelector('.badge').textContent=p.downloadUrl?'Disponível':'Em breve';return a}
(async()=>{
 const path=location.pathname;
 if(document.getElementById('featured')){try{const ps=await catalog('');const f=document.getElementById('featured');ps.slice(0,3).forEach(p=>f.appendChild(card(p,'')))}catch(e){}}
 if(document.getElementById('list')){
   const list=document.getElementById('list'),filters=document.getElementById('filters');let ps=[];
   try{ps=await catalog('../')}catch(e){list.innerHTML='<p>Não foi possível carregar o catálogo.</p>';return}
   const cats=['Todos',...new Set(ps.map(p=>p.category))];
   function show(c){list.innerHTML='';ps.filter(p=>c==='Todos'||p.category===c).forEach(p=>list.appendChild(card(p,'../')));
     if(!list.children.length)list.innerHTML='<p>Nenhum plugin nesta categoria.</p>'}
   cats.forEach((c,i)=>{const b=document.createElement('button');b.textContent=c;if(!i)b.className='active';
     b.onclick=()=>{filters.querySelectorAll('button').forEach(x=>x.classList.remove('active'));b.classList.add('active');show(c)};filters.appendChild(b)});
   show('Todos');
 }
 if(document.getElementById('detail')){
   const id=new URLSearchParams(location.search).get('id'),d=document.getElementById('detail');
   try{const ps=await catalog('../../');const p=ps.find(x=>x.id===id);
     if(!p){d.innerHTML='<h2>Plugin não encontrado</h2><p><a href="../">Voltar para Plugins</a></p>';return}
     document.title=p.name+' - Sharp Engine';
     d.innerHTML='<p><a href="../">← Plugins</a></p><div class="cat" style="color:#60a5fa;text-transform:uppercase;font-size:12px"></div><h2></h2><p class="sub"></p><table><tr><th>Versão</th><td class="v"></td></tr><tr><th>Categoria</th><td class="c"></td></tr><tr><th>Estado</th><td class="s"></td></tr></table><p style="margin-top:22px"></p>';
     d.querySelector('.cat').textContent=p.category;d.querySelector('h2').textContent=p.name;
     d.querySelector('.sub').textContent=p.description;d.querySelector('.v').textContent=p.version;
     d.querySelector('.c').textContent=p.category;d.querySelector('.s').textContent=p.downloadUrl?'Disponível':'Em breve';
     const last=d.querySelector('p:last-child');
     if(p.downloadUrl){const a=document.createElement('a');a.className='btn';a.href=p.downloadUrl;a.textContent='Baixar plugin';last.appendChild(a)}
     else last.innerHTML='<span class="badge">Em breve</span>';
   }catch(e){d.innerHTML='<p>Não foi possível carregar o catálogo.</p>'}
 }
})();
