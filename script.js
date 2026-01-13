// 選取 DOM 元素
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

// 從 localStorage 載入 todos
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// 初始化：顯示已存在的 todos
function init() {
  renderTodos();
}

// 新增 todo
function addTodo() {
  const todoText = todoInput.value.trim();

  if (todoText === '') {
    alert('請輸入待辦事項！');
    return;
  }

  const newTodo = {
    id: Date.now(),
    text: todoText,
  };

  todos.push(newTodo);
  saveTodos();
  renderTodos();

  // 清空輸入框
  todoInput.value = '';
}

// 刪除 todo
function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  renderTodos();
}

// 儲存到 localStorage
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// 渲染 todos 列表
function renderTodos() {
  todoList.innerHTML = '';

  todos.forEach((todo) => {
    const li = document.createElement('li');
    li.className = 'todo-item';

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = todo.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = () => deleteTodo(todo.id);

    li.appendChild(span);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });
}

// 事件監聽
addBtn.addEventListener('click', addTodo);

// 按 Enter 鍵也能新增
todoInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addTodo();
  }
});

// 頁面載入時初始化
init();
