// To‑Do with localStorage
const KEY = 'todos-v1';
const listEl = document.getElementById('list');
const inputEl = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const clearBtn = document.getElementById('clearCompleted');
const filterBtns = [...document.querySelectorAll('.filters button')];

let todos = load();
let filter = 'all';

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}
function save() {
  localStorage.setItem(KEY, JSON.stringify(todos));
}

function render() {
  listEl.innerHTML = '';
  let items = todos;
  if (filter === 'active') items = todos.filter(t => !t.done);
  if (filter === 'completed') items = todos.filter(t => t.done);

  for (const t of items) {
    const li = document.createElement('li');
    li.className = 'item';
    li.dataset.id = t.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = t.done;
    checkbox.addEventListener('change', toggleDone);

    const title = document.createElement('div');
    title.className = 'title' + (t.done ? ' done' : '');
    title.textContent = t.text;

    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.addEventListener('click', remove);

    li.append(checkbox, title, del);
    listEl.appendChild(li);
  }

  // update active class
  filterBtns.forEach(b => b.classList.toggle('active', b.dataset.filter === filter));
}

function add() {
  const text = inputEl.value.trim();
  if (!text) return;
  todos.push({ id: crypto.randomUUID(), text, done: false, createdAt: Date.now() });
  inputEl.value = '';
  save(); render();
}

function toggleDone(e) {
  const id = e.target.closest('.item').dataset.id;
  const t = todos.find(x => x.id === id);
  if (t) { t.done = !t.done; save(); render(); }
}

function remove(e) {
  const id = e.target.closest('.item').dataset.id;
  todos = todos.filter(x => x.id !== id);
  save(); render();
}

function clearCompleted() {
  todos = todos.filter(t => !t.done);
  save(); render();
}

addBtn.addEventListener('click', add);
inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') add(); });
clearBtn.addEventListener('click', clearCompleted);
filterBtns.forEach(b => b.addEventListener('click', () => { filter = b.dataset.filter; render(); }));

render();
