const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

// 1. THE THEME TOGGLE LOGIC
function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById('themeToggle');
    
    // Switch the .dark-mode class on/off
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        btn.innerHTML = "☀️ Light Mode";
        localStorage.setItem('theme', 'dark');
    } else {
        btn.innerHTML = "🌙 Dark Mode";
        localStorage.setItem('theme', 'light');
    }
}

// 2. RUN ON STARTUP
document.addEventListener('DOMContentLoaded', () => {
    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        document.getElementById('themeToggle').innerHTML = "☀️ Light Mode";
    }
    // Load saved tasks
    getTasks();
});

// 3. TO-DO LIST LOGIC
function addTask() {
    const val = taskInput.value.trim();
    if (!val) return;
    createTaskElement(val);
    saveLocal(val);
    taskInput.value = "";
}

function createTaskElement(text) {
    const li = document.createElement('li');
    li.innerText = text;
    li.onclick = () => { li.remove(); removeFromLocal(text); };
    taskList.appendChild(li);
}

function saveLocal(task) {
    let tasks = localStorage.getItem('tasks') ? JSON.parse(localStorage.getItem('tasks')) : [];
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function getTasks() {
    let tasks = localStorage.getItem('tasks') ? JSON.parse(localStorage.getItem('tasks')) : [];
    tasks.forEach(t => createTaskElement(t));
}

function removeFromLocal(task) {
    let tasks = JSON.parse(localStorage.getItem('tasks'));
    tasks = tasks.filter(t => t !== task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function clearAllTasks() {
    localStorage.removeItem('tasks');
    taskList.innerHTML = "";
}