// To-Do List App: Vanilla JS, Modular, Accessible, Persistent

const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const STORAGE_KEY = 'todo-tasks-v1';

// Utility: Load tasks from localStorage
function loadTasks() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
}

// Utility: Save tasks to localStorage
function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Render all tasks
function renderTasks(tasks) {
    todoList.innerHTML = '';
    tasks.forEach((task, idx) => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        li.setAttribute('role', 'listitem');
        li.setAttribute('tabindex', '-1');

        // Task text
        const span = document.createElement('span');
        span.className = 'todo-text' + (task.completed ? ' completed' : '');
        span.textContent = task.text;
        span.setAttribute('tabindex', '0');
        span.setAttribute('aria-label', task.completed ? `Completed: ${task.text}` : `Pending: ${task.text}`);
        span.setAttribute('role', 'button');
        span.addEventListener('click', () => toggleComplete(idx));
        span.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                toggleComplete(idx);
            }
        });

        // Delete button
        const delBtn = document.createElement('button');
        delBtn.className = 'delete-btn';
        delBtn.setAttribute('aria-label', `Delete task: ${task.text}`);
        delBtn.innerHTML = '<span aria-hidden="true">&#128465;</span>'; // Trash icon
        delBtn.addEventListener('click', () => deleteTask(idx, li));
        delBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') deleteTask(idx, li);
        });

        li.appendChild(span);
        li.appendChild(delBtn);
        todoList.appendChild(li);
    });
}

// Add a new task
function addTask(text) {
    if (!text.trim()) return;
    const tasks = loadTasks();
    tasks.push({ text: text.trim(), completed: false });
    saveTasks(tasks);
    renderTasks(tasks);
    fadeInNewTask();
}

// Mark/unmark task completed
function toggleComplete(idx) {
    const tasks = loadTasks();
    tasks[idx].completed = !tasks[idx].completed;
    saveTasks(tasks);
    renderTasks(tasks);
}

// Delete task with animation
function deleteTask(idx, li) {
    li.classList.add('deleting');
    setTimeout(() => {
        const tasks = loadTasks();
        tasks.splice(idx, 1);
        saveTasks(tasks);
        renderTasks(tasks);
    }, 320); // matches fadeOut duration
}

// Fade in effect for last added task
function fadeInNewTask() {
    const last = todoList.lastChild;
    if (last) {
        last.style.animation = 'fadeIn 0.4s';
    }
}

// Handle form submit
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    addTask(todoInput.value);
    todoInput.value = '';
    todoInput.focus();
});

// Keyboard accessibility: Enter on input field
todoInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        todoForm.dispatchEvent(new Event('submit'));
    }
});

// Initial load
document.addEventListener('DOMContentLoaded', () => {
    renderTasks(loadTasks());
});