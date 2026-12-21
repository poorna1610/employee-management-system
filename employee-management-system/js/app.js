(() => {
  'use strict';
  const KEY = 'staffroom.employees.v1';
  const seed = [
    ['Priya Raman','priya.raman@example.com','Senior Engineer','Engineering',145000,'2021-03-15','Active'],
    ['Arjun Mehta','arjun.mehta@example.com','Product Designer','Design',98000,'2022-07-01','Active'],
    ['Lena Fischer','lena.fischer@example.com','Sales Lead','Sales',112000,'2020-01-20','On leave'],
    ['Marcus Bell','marcus.bell@example.com','HR Manager','HR',89000,'2019-09-09','Active'],
    ['Sofia Alvarez','sofia.alvarez@example.com','Financial Analyst','Finance',92000,'2023-02-13','Active'],
    ['Kavya Nair','kavya.nair@example.com','Frontend Developer','Engineering',104000,'2024-05-06','Active'],
    ['Tom Okafor','tom.okafor@example.com','Account Executive','Sales',78000,'2024-11-18','Active']
  ].map((a, i) => ({ id: 's' + i, name: a[0], email: a[1], role: a[2], dept: a[3], salary: a[4], joined: a[5], status: a[6] }));

  let data;
  try { data = JSON.parse(localStorage.getItem(KEY)) || seed; } catch { data = seed; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {} };

  const $ = id => document.getElementById(id);
  const money = n => '$' + Number(n).toLocaleString('en-US');
  const date = d => new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const depts = ['Engineering', 'Design', 'Sales', 'HR', 'Finance'];

  depts.forEach(d => $('fDept').insertAdjacentHTML('beforeend', `<option>${d}</option>`));

  function filtered() {
    const q = $('q').value.trim().toLowerCase(), d = $('fDept').value, s = $('fStatus').value;
    const list = data.filter(e =>
      (!q || [e.name, e.role, e.email].some(v => v.toLowerCase().includes(q))) &&
      (!d || e.dept === d) && (!s || e.status === s));
    const by = $('sort').value;
    return list.sort((a, b) => by === 'salary' ? b.salary - a.salary : by === 'joined' ? b.joined.localeCompare(a.joined) : a.name.localeCompare(b.name));
  }

  function render() {
    $('sTotal').textContent = data.length;
    $('sActive').textContent = data.filter(e => e.status === 'Active').length;
    $('sLeave').textContent = data.filter(e => e.status === 'On leave').length;
    $('sAvg').textContent = data.length ? money(Math.round(data.reduce((t, e) => t + +e.salary, 0) / data.length)) : '$0';

    const max = Math.max(1, ...depts.map(d => data.filter(e => e.dept === d).length));
    $('bars').innerHTML = depts.map(d => {
      const n = data.filter(e => e.dept === d).length;
      return `<div class="bar"><span>${d}</span><div class="track"><div class="fill" style="width:${n / max * 100}%"></div></div><b>${n}</b></div>`;
    }).join('');

    const list = filtered();
    $('count').textContent = `Showing ${list.length} of ${data.length} employees`;
    $('empty').hidden = list.length > 0;
    $('rows').innerHTML = list.map(e => `<tr>
      <td class="who"><b>${esc(e.name)}</b>${esc(e.role)}<br><span>${esc(e.email)}</span></td>
      <td data-l="Department">${esc(e.dept)}</td>
      <td data-l="Joined">${date(e.joined)}</td>
      <td data-l="Salary">${money(e.salary)}</td>
      <td data-l="Status"><span class="pill ${e.status === 'Active' ? '' : 'leave'}">${e.status}</span></td>
      <td><div class="row-actions">
        <button class="btn sm" data-edit="${e.id}" aria-label="Edit ${esc(e.name)}">Edit</button>
        <button class="btn sm" data-del="${e.id}" aria-label="Delete ${esc(e.name)}">Delete</button>
      </div></td></tr>`).join('');
  }

  let tt;
  function toast(msg) {
    const t = $('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2400);
  }

  const fields = ['name', 'email', 'role', 'dept', 'status', 'salary', 'joined'];
  function openForm(e) {
    $('formTitle').textContent = e ? 'Edit employee' : 'Add employee';
    $('id').value = e ? e.id : '';
    fields.forEach(f => { $(f).value = e ? e[f] : (f === 'dept' ? 'Engineering' : f === 'status' ? 'Active' : ''); $(f).removeAttribute('aria-invalid'); });
    ['eName', 'eEmail', 'eRole', 'eSalary', 'eJoined'].forEach(i => $(i).textContent = '');
    $('formDlg').showModal(); $('name').focus();
  }

  function validate() {
    const rules = [
      ['name', 'eName', v => v.trim().length >= 2, 'Enter the full name.'],
      ['email', 'eEmail', v => /^\S+@\S+\.\S+$/.test(v), 'Enter an email like name@company.com.'],
      ['role', 'eRole', v => v.trim().length > 1, 'Enter a job title.'],
      ['salary', 'eSalary', v => v !== '' && +v >= 0, 'Enter a salary of 0 or more.'],
      ['joined', 'eJoined', v => !!v, 'Pick the joining date.']
    ];
    let ok = true;
    rules.forEach(([f, e, test, msg]) => {
      const bad = !test($(f).value);
      $(e).textContent = bad ? msg : '';
      bad ? $(f).setAttribute('aria-invalid', 'true') : $(f).removeAttribute('aria-invalid');
      if (bad && ok) { $(f).focus(); ok = false; }
    });
    return ok;
  }

  $('form').addEventListener('submit', ev => {
    ev.preventDefault();
    if (!validate()) return;
    const rec = {}; fields.forEach(f => rec[f] = $(f).value.trim());
    rec.salary = +rec.salary;
    const id = $('id').value;
    if (id) { data = data.map(e => e.id === id ? { ...rec, id } : e); toast('Employee saved'); }
    else { data.push({ ...rec, id: 'e' + Date.now() }); toast('Employee added'); }
    save(); render(); $('formDlg').close();
  });

  let delId = null;
  $('rows').addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.edit) openForm(data.find(e => e.id === b.dataset.edit));
    if (b.dataset.del) {
      delId = b.dataset.del;
      $('delText').textContent = `${data.find(e => e.id === delId).name} will be removed from the list.`;
      $('delDlg').showModal();
    }
  });
  $('delDlg').addEventListener('close', () => {
    if ($('delDlg').returnValue === 'yes' && delId) { data = data.filter(e => e.id !== delId); save(); render(); toast('Employee deleted'); }
    delId = null; $('delDlg').returnValue = '';
  });

  $('addBtn').addEventListener('click', () => openForm());
  $('cancel').addEventListener('click', () => $('formDlg').close());
  ['q', 'fDept', 'fStatus', 'sort'].forEach(i => $(i).addEventListener('input', render));
  $('clearBtn').addEventListener('click', () => { $('q').value = $('fDept').value = $('fStatus').value = ''; render(); });
  render();
})();
