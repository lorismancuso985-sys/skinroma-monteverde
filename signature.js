(()=>{'use strict';
const form=document.querySelector('.signature-search');if(!form)return;
const input=form.querySelector('input'), list=form.querySelector('ul'), status=form.querySelector('[role="status"]'), clear=form.querySelector('button');
const en=document.documentElement.lang==='en';
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const rows=[...document.querySelectorAll('.price-row')].map(row=>{
const group=row.closest('.price-group'), sub=row.closest('.price-sub');
return {name:row.querySelector('span')?.textContent.trim()||'', price:row.querySelector('strong')?.textContent.trim()||'',category:group?.querySelector('h3')?.textContent.trim()||'',sub:sub?.querySelector('h4')?.textContent.trim()||''}
}).filter(r=>r.name);
form.hidden=false;
const render=()=>{const q=normalize(input.value);list.replaceChildren();if(!q){status.textContent=en?'Search by treatment or category.':'Cerca per trattamento o categoria.';return}
const terms=q.split(/\s+/);const matches=rows.filter(r=>terms.every(t=>normalize([r.name,r.category,r.sub].join(' ')).includes(t)));
status.textContent=matches.length?(en?matches.length+' treatments found':matches.length+' trattamenti trovati'):(en?'No results. Try a different term.':'Nessun risultato. Prova un altro termine.');
for(const r of matches){const li=document.createElement('li'), info=document.createElement('div'), title=document.createElement('strong'), category=document.createElement('small'), price=document.createElement('strong'), a=document.createElement('a');title.textContent=r.name;category.textContent=r.category+' · '+r.sub;info.append(title,category);price.textContent=r.price;a.textContent=en?'Ask ↗':'Chiedi ↗';a.setAttribute('aria-label',(en?'Ask about ':'Chiedi informazioni su ')+r.name);a.href='https://wa.me/393388797250?text='+encodeURIComponent((en?'Hello Skin Roma! I would like information about: ':'Ciao Skin Roma! Vorrei informazioni su: ')+r.name);a.target='_blank';a.rel='noopener noreferrer';li.append(info,price,a);list.append(li)}
};
input.addEventListener('input',render);form.addEventListener('submit',e=>e.preventDefault());clear.addEventListener('click',()=>{input.value='';render();input.focus()});render();
})();