(function(){
  const KEY = 'cs_materials';
  const KEYCART = 'cs_cart';
  const form = document.getElementById('materialForm');
  const table = document.querySelector('#materialsTable tbody');
  const cartList = document.getElementById('cartList');
  const cartTotal = document.getElementById('cartTotal');
  const btnCompare = document.getElementById('btnCompare');
  const compareResult = document.getElementById('compareResult');

  form?.addEventListener('submit', e=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    data.price = Number(data.price||0);
    store.push(KEY, { id: crypto.randomUUID(), ...data });
    form.reset(); render();
  });

  table?.addEventListener('click', e=>{
    const id = e.target.dataset.add; if(!id) return;
    const item = store.get(KEY).find(x=>x.id===id); if(!item) return;
    store.push(KEYCART, { id: crypto.randomUUID(), name:item.name, price:item.price });
    renderCart();
  });

  cartList?.addEventListener('click', e=>{
    const id = e.target.dataset.del; if(!id) return;
    store.remove(KEYCART, x=>x.id===id); renderCart();
  });

  btnCompare?.addEventListener('click', ()=>{
    const data = store.get(KEY);
    if(!data.length){ compareResult.textContent = 'ยังไม่มีรายการ'; return; }
    const cheapest = data.reduce((a,b)=> a.price<b.price?a:b);
    compareResult.textContent = `ถูกสุด: ${cheapest.name} (${cheapest.brand||'-'}) ราคา ${fmt.money(cheapest.price)} บาท/${cheapest.unit||''}`;
  });

  function render(){
    clearChild(table);
    store.get(KEY).forEach(m=>{
      table.appendChild(el(`<tr>
        <td>${m.name}</td><td>${m.brand||'-'}</td><td>${fmt.money(m.price)}</td><td>${m.unit||'-'}</td>
        <td><button class="btn" data-add="${m.id}">ใส่ตะกร้า</button></td>
      </tr>`));
    });
    renderCart();
  }
  function renderCart(){
    clearChild(cartList);
    const cart = store.get(KEYCART);
    let total = 0;
    cart.forEach(c=>{ total += Number(c.price||0); cartList.appendChild(el(`<li>${c.name}<span>${fmt.money(c.price)} บาท</span> <button class="btn secondary" data-del="${c.id}">ลบ</button></li>`)); });
    cartTotal.textContent = fmt.money(total);
  }

  function init(){ render(); }
  document.readyState!=='loading'?init():document.addEventListener('DOMContentLoaded', init);
})();