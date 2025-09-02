(function(){
  const KEY = 'cs_safety';
  const form = document.getElementById('safetyForm');
  const tbody = document.querySelector('#safetyTable tbody');

  form?.addEventListener('submit', e=>{
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form).entries());
    const record = {
      id: crypto.randomUUID(), site:d.site,
      ppe: !!d.ppe, scaffold: !!d.scaffold, electric: !!d.electric, signage: !!d.signage,
      risk: d.risk||'', date: new Date().toLocaleString('th-TH')
    };
    store.push(KEY, record);
    form.reset(); render();
  });

  function render(){
    clearChild(tbody);
    store.get(KEY).slice().reverse().forEach(r=> tbody.appendChild(el(`<tr>
      <td>${r.site}</td><td>${r.ppe?'✔️':'—'}</td><td>${r.scaffold?'✔️':'—'}</td><td>${r.electric?'✔️':'—'}</td><td>${r.signage?'✔️':'—'}</td><td>${r.risk||'-'}</td><td>${r.date}</td>
    </tr>`)));
  }
  document.readyState!=='loading'?render():document.addEventListener('DOMContentLoaded', render);
})();