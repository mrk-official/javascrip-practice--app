// ====== APP 1: FORM VALIDATOR ======
const form = document.getElementById('form-validator');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const successMsg = document.getElementById('form-success');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;
    successMsg.textContent = '';

    // Clear previous errors
    document.querySelectorAll('.error').forEach(el => el.textContent = '');

    // Name validation
    if (nameInput.value.trim() === '') {
        nameInput.nextElementSibling.textContent = 'Name is required';
        isValid = false;
    }

    // Email validation
    if (!emailInput.value.includes('@')) {
        emailInput.nextElementSibling.textContent = 'Email must contain @';
        isValid = false;
    }

    // Password validation
    if (passwordInput.value.length < 6) {
        passwordInput.nextElementSibling.textContent = 'Password min 6 characters';
        isValid = false;
    }

    if (isValid) {
        successMsg.textContent = 'Form Submitted Successfully!';
        form.reset();
    }
});

// ====== APP 2: DARK MODE + COUNTER ======
const themeToggle = document.getElementById('theme-toggle');
const countSpan = document.getElementById('count');
const incrementBtn = document.getElementById('increment');
const decrementBtn = document.getElementById('decrement');
const resetBtn = document.getElementById('reset');

let count = localStorage.getItem('counter')? parseInt(localStorage.getItem('counter')) : 0;
countSpan.textContent = count;

// Theme toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
});

// Counter functions
function updateCounter() {
    countSpan.textContent = count;
    localStorage.setItem('counter', count);
}

incrementBtn.addEventListener('click', () => { count++; updateCounter(); });
decrementBtn.addEventListener('click', () => { count--; updateCounter(); });
resetBtn.addEventListener('click', () => { count = 0; updateCounter(); });

// ====== APP 3: TODO LIST ======
const todoInput = document.getElementById('todo-input');
const addTodoBtn = document.getElementById('add-todo');
const todoList = document.getElementById('todo-list');
const taskCount = document.getElementById('task-count');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed? 'completed' : ''}`;
        li.innerHTML = `
            <span><input type="checkbox" ${todo.completed? 'checked' : ''} data-index="${index}"> ${todo.text}</span>
            <button class="delete-btn" data-index="${index}">X</button>
        `;
        todoList.appendChild(li);
    });
    taskCount.textContent = todos.length;
}

addTodoBtn.addEventListener('click', () => {
    if (todoInput.value.trim()!== '') {
        todos.push({ text: todoInput.value, completed: false });
        todoInput.value = '';
        localStorage.setItem('todos', JSON.stringify(todos));
        renderTodos();
    }
});

todoList.addEventListener('click', (e) => {
    if (e.target.tagName === 'INPUT') {
        const index = e.target.dataset.index;
        todos[index].completed = e.target.checked;
    }
    if (e.target.classList.contains('delete-btn')) {
        const index = e.target.dataset.index;
        todos.splice(index, 1);
    }
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
});

renderTodos(); // Initial load