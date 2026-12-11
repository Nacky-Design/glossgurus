/* Local, safe UI states only. Not the actual CarKviz business logic. */
const services = {
 ppf:{title:'Антигравийная плёнка',sub:'01 / Кузов',description:'Защитная оклейка наиболее уязвимых зон кузова или всего автомобиля. Итоговый состав работ определяется после согласования.'},
 tint:{title:'Тонирование стёкол',sub:'02 / Стёкла',description:'Тонировка автомобильных стёкол с подбором материала и согласованием способа установки.'},
 polish:{title:'Полировка кузова',sub:'03 / Кузов',description:'Работы по восстановлению внешнего вида лакокрасочного покрытия и подготовке к последующей защите.'},
 interior:{title:'Химчистка салона',sub:'04 / Салон',description:'Уход за материалами интерьера и очистка салона с учётом особенностей автомобиля.'},
 dechrome:{title:'Антихром',sub:'05 / Детали',description:'Изменение внешнего вида хромированных элементов автомобиля с помощью декоративной оклейки.'}
};
function setOne(group, attr, button) {
  group.querySelectorAll('button').forEach(el=> {const v=el===button;el.setAttribute(attr,String(v));});
}
const t = document.getElementById('toast'); let toastTimer;
function toast(message){if(!t)return;t.textContent=message;t.style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.style.display='none',2600)}
document.querySelectorAll('[data-demo-toast]').forEach(b=>b.addEventListener('click',()=>toast(b.dataset.demoToast)));
const serviceTabs=document.getElementById('service-tabs');
serviceTabs?.addEventListener('click',e=>{const b=e.target.closest('button[data-service]');if(!b)return;setOne(serviceTabs,'aria-selected',b);const s=services[b.dataset.service];document.getElementById('service-title').textContent=s.title;document.getElementById('service-sub').textContent=s.sub;document.getElementById('service-description').textContent=s.description;});
serviceTabs?.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;const b=[...serviceTabs.querySelectorAll('button')],at=b.indexOf(document.activeElement);if(at<0)return;e.preventDefault();let n=e.key==='Home'?0:e.key==='End'?b.length-1:(at+(e.key==='ArrowRight'?1:-1)+b.length)%b.length;b[n].focus();b[n].click()});
document.querySelectorAll('[data-demo-tab]').forEach(b=>b.addEventListener('click',()=>{setOne(b.parentElement,'aria-selected',b);document.getElementById('demo-tab-value').textContent='Выбран раздел: '+b.textContent}));
for(const id of ['chip-group','quiz-demo']){const g=document.getElementById(id);g?.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const next=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(next));b.dataset.active=String(next)})}


// GG v0.7 / UI Kit interaction example ONLY. Actual Hero zoom is in the 3D engine.
(() => {
  const host = document.querySelector('[data-demo-hotspot]');
  if (!host) return;
  const btn = host.querySelector('.gg-dot');
  const panel = host.querySelector('.hotspot-info');
  if (!btn || !panel) return;
  let closeTimeout = null;
  function open() {
    if (closeTimeout) { clearTimeout(closeTimeout); closeTimeout = null; }
    panel.hidden = false;
    requestAnimationFrame(() => panel.classList.add('is-open'));
    btn.setAttribute('aria-expanded','true');
  }
  function close() {
    panel.classList.remove('is-open');
    btn.setAttribute('aria-expanded','false');
    panel.hidden = true;
  }
  function delayedClose() { closeTimeout = setTimeout(() => { if (!host.contains(document.activeElement)) close(); }, 145); }
  host.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') open(); });
  host.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') delayedClose(); });
  btn.addEventListener('focus',open);
  btn.addEventListener('click', event => { event.stopPropagation(); panel.hidden ? open() : close(); });
  document.addEventListener('pointerdown', event => { if (!host.contains(event.target)) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !panel.hidden) { close(); btn.focus(); } });
  host.addEventListener('focusout', event => { if (!host.contains(event.relatedTarget)) delayedClose(); });
})();
