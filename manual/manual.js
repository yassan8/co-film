'use strict';
(()=>{
  const en=document.documentElement.lang==='en';
  const alt=document.querySelector('[data-language-link]');
  const sync=()=>{if(alt)alt.hash=location.hash;};
  sync();
  addEventListener('hashchange',sync);
  const filter=document.getElementById('filter');
  if(!filter)return;
  const clean=s=>s.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f\s_.‐‑–-]+/g,'');
  const groups=Array.from(document.querySelectorAll('.catalog section'),node=>({
    node,rows:Array.from(node.querySelectorAll('li'),li=>[li,clean(node.querySelector('h2').textContent+' '+li.textContent+' '+li.dataset.find)])
  }));
  function update(){
    const tokens=filter.value.trim().split(/\s+/).map(clean).filter(Boolean);
    let count=0;
    for(const group of groups) {
      let visible=0;
      for(const [li,haystack] of group.rows){
        li.hidden=!tokens.every(t=>haystack.includes(t));
        if(!li.hidden)visible++;
      }
      group.node.hidden=visible===0;
      count+=visible;
    }
    document.getElementById('empty').hidden=count>0;
    document.getElementById('count').textContent=en?count+(count===1?' topic':' topics'):count+' 件';
  }
  filter.parentElement.hidden=false;
  filter.addEventListener('input',update);
  addEventListener('pageshow',update);
  addEventListener('keydown',e=>{
    if(e.key==='/'&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&e.target!==filter){
      e.preventDefault();filter.focus();filter.select();
    }
  });
  const term=new URLSearchParams(location.search).get('q');
  if(term)filter.value=term.slice(0,128);
  update();
})();
