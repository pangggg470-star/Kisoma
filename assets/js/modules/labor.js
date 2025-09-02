(function(){
  const KEY_J = 'cs_jobs';
  const KEY_W = 'cs_workers';
  const jobForm = document.getElementById('jobForm');
  const workerForm = document.getElementById('workerForm');
  const jobsList = document.getElementById('jobsList');
  const workersList = document.getElementById('workersList');

  jobForm?.addEventListener('submit', e=>{
    e.preventDefault();
    const d = Object.fromEntries(new FormData(jobForm).entries());
    store.push(KEY_J, { id: crypto.randomUUID(), ...d, date: fmt.dateISO() });
    jobForm.reset(); render();
  });
  workerForm?.addEventListener('submit', e=>{
    e.preventDefault();
    const d = Object.fromEntries(new FormData(workerForm).entries());
    store.push(KEY_W, { id: crypto.randomUUID(), ...d, available: true });
    workerForm.reset(); render();
  });

  jobsList?.addEventListener('click', e=>{
    const id = e.target.dataset.apply; if(!id) return;
    const worker = store.get(KEY_W)[0];
    alert(worker?`จับคู่ผู้สมัคร: ${worker.name} -> งาน ${store.get(KEY_J).find(j=>j.id===id).title}`:'ยังไม่มีโปรไฟล์แรงงาน');
  });

  function render(){
    clearChild(jobsList); clearChild(workersList);
    store.get(KEY_J).forEach(j=> jobsList.appendChild(el(`<li>
      <div><strong>${j.title}</strong> <span class="hint">${j.location||'-'}</span></div>
      <div class="action"><span class="tag">${j.pay?fmt.money(j.pay):'-'}/วัน</span> <button class="btn" data-apply="${j.id}">จับคู่</button></div>
    </li>`)));
    store.get(KEY_W).forEach(w=> workersList.appendChild(el(`<li>
      <div><strong>${w.name}</strong> <span class="hint">${w.skill}</span></div>
      <div class="action"><span class="tag">${w.available?'พร้อมทำงาน':'ไม่ว่าง'}</span></div>
    </li>`)));
  }
  document.readyState!=='loading'?render():document.addEventListener('DOMContentLoaded', render);
})();