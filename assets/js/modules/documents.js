(function(){
  const KEY = 'cs_docs';
  const form = document.getElementById('docForm');
  const tbody = document.querySelector('#docsTable tbody');

  form?.addEventListener('submit', e=>{
    e.preventDefault();
    const fd = new FormData(form);
    const d = Object.fromEntries(fd.entries());
    const file = fd.get('file');
    const filename = file && file.name ? file.name : '';
    store.push(KEY, { id: crypto.randomUUID(), title: d.title, category: d.category, filename, date: new Date().toLocaleString('th-TH') });
    form.reset(); render();
  });

  tbody?.addEventListener('click', e=>{
    const id = e.target.dataset.del; if(!id) return;
    store.remove(KEY, x=>x.id===id); render();
  });

  function render(){
    clearChild(tbody);
    store.get(KEY).forEach(doc=> tbody.appendChild(el(`<tr>
      <td>${doc.title}</td><td>${doc.category||'-'}</td><td>${doc.filename||'-'}</td><td>${doc.date}</td>
      <td><button class="btn secondary" data-del="${doc.id}">ลบ</button></td>
    </tr>`)));
  }
  document.readyState!=='loading'?render():document.addEventListener('DOMContentLoaded', render);
})();

/* ============================= assets/js/modules/estimator.js ============================= */
(function(){
  const form = document.getElementById('estimateForm');
  const result = document.getElementById('estimateResult');

  form?.addEventListener('submit', e=>{
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form).entries());
    const area = Number(d.area||0);
    const materialFactor = { economy:0.85, standard:1, premium:1.25 }[d.material] || 1;
    let base = area * 12000; // ฐานราคา/ตร.ม. แบบคร่าวๆ สำหรับเดโม
    let works = 0;
    if(form.work_floor.checked) works += area * 1500;
    if(form.work_wall.checked) works += area * 1000;
    if(form.work_elec.checked) works += area * 800;
    if(form.work_plumb.checked) works += area * 900;
    const subtotal = (base + works) * materialFactor;
    const contingency = subtotal * 0.1; // เผื่อฉุกเฉิน 10%
    const vat = (subtotal + contingency) * 0.07;
    const total = subtotal + contingency + vat;

    result.innerHTML = `
      <div class="grid2">
        <div class="panel"><h3>สรุป</h3>
          <p>พื้นที่: <strong>${area}</strong> ตร.ม.</p>
          <p>วัสดุ: <strong>${d.material}</strong></p>
          <p>งานเพิ่มเติม: พื้น:${form.work_floor.checked?'✔️':'—'} ผนัง:${form.work_wall.checked?'✔️':'—'} ไฟฟ้า:${form.work_elec.checked?'✔️':'—'} ประปา:${form.work_plumb.checked?'✔️':'—'}</p>
        </div>
        <div class="panel"><h3>ค่าใช้จ่าย</h3>
          <p>ค่าวัสดุ+แรงงาน (ประมาณ): <strong>${fmt.money(subtotal)}</strong> บาท</p>
          <p>เผื่อฉุกเฉิน (10%): <strong>${fmt.money(contingency)}</strong></p>
          <p>VAT 7%: <strong>${fmt.money(vat)}</strong></p>
          <hr/>
          <p>รวมทั้งสิ้น: <strong style="font-size:20px">${fmt.money(total)}</strong> บาท</p>
        </div>
      </div>`;
  });
})();
