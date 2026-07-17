// ---------- State ----------
const STORAGE_KEY = 'drift-board-tasks';

let tasks = loadTasks();

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedTasks();
    return JSON.parse(raw);
  } catch (e) {
    return seedTasks();
  }
}

function seedTasks() {
  return [
    { id: cryptoId(), title: 'Sketch the board layout', desc: 'Columns, spacing, card shape', status: 'done' },
    { id: cryptoId(), title: 'Wire up drag and drop', desc: 'Cards should move between columns', status: 'progress' },
    { id: cryptoId(), title: 'Add localStorage persistence', desc: '', status: 'todo' },
  ];
}

function cryptoId() {
  return 't' + Math.random().toString(36).slice(2, 10);
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// ---------- Rendering ----------
const lists = {
  todo: document.getElementById('list-todo'),
  progress: document.getElementById('list-progress'),
  done: document.getElementById('list-done'),
};

const counts = {
  todo: document.getElementById('count-todo'),
  progress: document.getElementById('count-progress'),
  done: document.getElementById('count-done'),
};

function render() {
  Object.keys(lists).forEach(status => {
    lists[status].innerHTML = '';
  });

  const grouped = { todo: [], progress: [], done: [] };
  tasks.forEach(t => grouped[t.status]?.push(t));

  Object.keys(grouped).forEach(status => {
    const items = grouped[status];
    counts[status].textContent = items.length;

    if (items.length === 0) {
      const hint = document.createElement('div');
      hint.className = 'empty-hint';
      hint.textContent = 'Nothing here yet';
      lists[status].appendChild(hint);
      return;
    }

    items.forEach(task => {
      lists[status].appendChild(buildCard(task));
    });
  });
}

function buildCard(task) {
  const card = document.createElement('div');
  card.className = 'card';
  card.draggable = true;
  card.dataset.id = task.id;

  const title = document.createElement('p');
  title.className = 'card-title';
  title.textContent = task.title;
  card.appendChild(title);

  if (task.desc) {
    const desc = document.createElement('p');
    desc.className = 'card-desc';
    desc.textContent = task.desc;
    card.appendChild(desc);
  }

  const del = document.createElement('button');
  del.className = 'card-delete';
  del.setAttribute('aria-label', 'Delete task');
  del.textContent = '✕';
  del.addEventListener('click', (e) => {
    e.stopPropagation();
    deleteTask(task.id);
  });
  card.appendChild(del);

  card.addEventListener('dragstart', () => {
    card.classList.add('dragging');
    dragTaskId = task.id;
  });
  card.addEventListener('dragend', () => {
    card.classList.remove('dragging');
    dragTaskId = null;
  });

  return card;
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  render();
}

// ---------- Drag and drop ----------
let dragTaskId = null;

Object.entries(lists).forEach(([status, listEl]) => {
  listEl.addEventListener('dragover', (e) => {
    e.preventDefault();
    listEl.classList.add('drag-over');
  });

  listEl.addEventListener('dragleave', () => {
    listEl.classList.remove('drag-over');
  });

  listEl.addEventListener('drop', (e) => {
    e.preventDefault();
    listEl.classList.remove('drag-over');
    if (!dragTaskId) return;
    const task = tasks.find(t => t.id === dragTaskId);
    if (task) {
      task.status = status;
      saveTasks();
      render();
    }
  });
});

// ---------- Modal / add task ----------
const modalBackdrop = document.getElementById('modalBackdrop');
const openModalBtn = document.getElementById('openModalBtn');
const cancelModalBtn = document.getElementById('cancelModalBtn');
const confirmAddBtn = document.getElementById('confirmAddBtn');
const titleInput = document.getElementById('taskTitleInput');
const descInput = document.getElementById('taskDescInput');

function openModal() {
  modalBackdrop.classList.add('open');
  titleInput.value = '';
  descInput.value = '';
  titleInput.focus();
}

function closeModal() {
  modalBackdrop.classList.remove('open');
}

openModalBtn.addEventListener('click', openModal);
cancelModalBtn.addEventListener('click', closeModal);

modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) closeModal();
});

confirmAddBtn.addEventListener('click', addTask);
titleInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const title = titleInput.value.trim();
  if (!title) {
    titleInput.focus();
    return;
  }
  tasks.push({
    id: cryptoId(),
    title,
    desc: descInput.value.trim(),
    status: 'todo',
  });
  saveTasks();
  render();
  closeModal();
}

// ---------- Init ----------
render();
