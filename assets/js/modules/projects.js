/* ============================= assets/js/modules/projects.js ============================= */
(function(){
  const KEY_P = 'cs_projects';
  const KEY_T = 'cs_tasks';
  const form = document.getElementById('projectForm');
  const table = document.querySelector('#projectsTable tbody');
  const taskForm = document.getElementById('taskForm');
  const taskProject = taskForm?.querySelector('select[name="projectId"]');
  const tasksList = document.getElementById('tasksList');

  function renderProjects(){
    const projects = store.get(KEY_P);
    clearChild(table);
    clearChild(taskProject);
    projects.forEach(p=>{
      table.appendChild(el(`<tr>
        <td>${p.name}</td>
        <td>${p.client||'-'}</td>
        <td>${p.start||'-'}</td>
        <td>${p.end||'-'}</td>
        <td>${(store.get(KEY_T).filter(t=>t.projectId==p.id)).length}</td>
        <td class="action"><button data-del="${p.id}" class="btn secondary">ลบ</button></td>
      </tr>`));
      if(taskProject) taskProject.appendChild(el(`<option value="${p.id}">${p.name}</option>`));
    });
  }
  function renderTasks(){
    if(!tasksList) return;
    clearChild(tasksList);
    const columns = [
      {key:'todo', title:'ยังไม่เริ่ม'},
      {key:'doing', title:'กำลังทำ'},
      {key:'done', title:'เสร็จแล้ว'}
    ];
    columns.forEach(col=>{
      const column = el(`<div><h3>${col.title}</h3><div data-col="${col.key}"></div></div>`);
      tasksList.appendChild(column);
    });
    const tasks = store.get(KEY_T);
    tasks.forEach(t=>{
      const card = el(`<div class="card status-${t.status}">
        <strong>${t.title}</strong>
        <div class="hint">โครงการ: ${(store.get(KEY_P).find(p=>p.id==t.projectId)||{}).name||'-'}</div>
        ${t.photo?`<img src="${t.photo}" alt="photo" style="width:100%;border-radius:10px;margin-top:6px;"/>`:''}
        <div class="action" style="margin-top:8px">
          <select data-move="${t.id}">
            <option value="todo" ${t.status==='todo'?'selected':''}>ยังไม่เริ่ม</option>
            <option value="doing" ${t.status==='doing'?'selected':''}>กำลังทำ</option>
            <option value="done" ${t.status==='done'?'selected':''}>เสร็จแล้ว</option>
          </select>
          <button data-del-task="${t.id}" class="btn secondary">ลบ</button>
        </div>
      </div>`);
      tasksList.querySelector(`[data-col="${t.status}"]`).appendChild(card);
    });
  }

  form?.addEventListener('submit', e=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const id = crypto.randomUUID();
    store.push(KEY_P, { id, ...data });
    form.reset();
    renderProjects();
  });

  table?.addEventListener('click', e=>{
    const id = e.target.dataset.del; if(!id) return;
    store.remove(KEY_P, p=>p.id===id);
    store.remove(KEY_T, t=>t.projectId===id);
    renderProjects(); renderTasks();
  });

  taskForm?.addEventListener('submit', async e=>{
    e.preventDefault();
    const fd = new FormData(taskForm);
    const data = Object.fromEntries(fd.entries());
    let photo = '';
    const file = fd.get('photo');
    if(file && file.size){ photo = await fileToDataUrl(file); }
    store.push(KEY_T, { id: crypto.randomUUID(), projectId: data.projectId, title: data.title, status: data.status, photo });
    taskForm.reset(); renderTasks();
  });

  tasksList?.addEventListener('change', e=>{
    const id = e.target.dataset.move; if(!id) return;
    const tasks = store.get(KEY_T);
    const t = tasks.find(x=>x.id===id); if(!t) return;
    t.status = e.target.value; store.set(KEY_T, tasks); renderTasks();
  });

  tasksList?.addEventListener('click', e=>{
    const id = e.target.dataset.delTask; if(!id) return;
    store.remove(KEY_T, t=>t.id===id); renderTasks();
  });

  function init(){ renderProjects(); renderTasks(); }
  document.readyState!=='loading'?init():document.addEventListener('DOMContentLoaded', init);

  function fileToDataUrl(file){ return new Promise((res,rej)=>{ const r=new FileReader(); r.onload=()=>res(r.result); r.onerror=rej; r.readAsDataURL(file); }); }
})();