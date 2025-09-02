(function(){
  const KEY = 'cs_equip';
  const form = document.getElementById('equipForm');
  const tbody = document.querySelector('#equipTable tbody');

  form?.addEventListener('submit', e=>{
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form).entries());
    store.push(KEY, { id: crypto.randomUUID(), ...d });
    form.reset(); render();
  });

  tbody?.addEventListener('click', e=>{
    const id = e.target.dataset.del; if(!id) return;
    store.remove(KEY, x=>x.id===id); render();
  });

  function render(){
    clearChild(tbody);
    store.get(KEY).forEach(eq=> tbody.appendChild(el(`<tr>
      <td>${eq.name}</td><td>${eq.location||'-'}</td><td>${eq.status}</td><td>${eq.nextService||'-'}</td>
      <td><button class="btn secondary" data-del="${eq.id}">ลบ</button></td>
    </tr>`)));
  }
  document.readyState!=='loading'?render():document.addEventListener('DOMContentLoaded', render);
})();
