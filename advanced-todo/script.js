const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
const searchInput = document.querySelector('#search-input');
const filters = document.querySelector('#filters');
const taskCount = document.querySelector('#task-count');
const clearCompletedButton = document.querySelector('#clear-completed');


let tasks = [
    {
        id: 1,
        text: 'Task 1',
        completed: false
    },
    {
        id: 2,
        text: 'Task 2',
        completed: false
    },
    {
        id: 3,
        text: 'Task 3',
        completed: false
    }
];

const savedTasks =localStorage.getItem('tasks');
if(savedTasks !== null) {
    tasks = JSON.parse(savedTasks);
}

let editingId = null;

function  renderTasks() {
    list.innerHTML ='';
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.classList.add('todo-item');
        
        li.dataset.id = task.id;
        if(task.completed) {
            li.classList.add('completed')
        }
        const checkBox = document.createElement('input');

        checkBox.addEventListener('change', (e) => {
            const id = Number(li.dataset.id);
            const foundTask = tasks.find(task => task.id === id);
            foundTask.completed = e.target.checked;
             saveTasks()
            renderTasks();
        })

      
        checkBox.type = 'checkbox';
        checkBox.classList.add("todo-checkbox");
       checkBox.checked = task.completed;
       const span = document.createElement('span')
       span.classList.add('todo-text');
       span.textContent = task.text;
       
        const editButton = document.createElement('button');
        editButton.classList.add('edit-button');
        editButton.textContent = 'Edit';
        editButton.type = 'button'

        editButton.addEventListener('click', (e) => {
            input.value = span.textContent;
             const id = Number(li.dataset.id);
            editingId = id;
        })

        const deleteButton = document.createElement('button');
        deleteButton.classList.add('delete-button');
        deleteButton.textContent = 'Delete';
        deleteButton.type = 'button'

          deleteButton.addEventListener('click',(e)=>{
            const id = Number(li.dataset.id);
             tasks = tasks.filter( task => task.id !== id )
              saveTasks()
             renderTasks()
        })

        li.append(checkBox, span, editButton, deleteButton);
        list.append(li)

    })
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));

}

form.addEventListener('submit', (e)=>{
    e.preventDefault();
   
   
    const inputText = document.getElementById('todo-input').value.trim();
     if(inputText === '') return;
    
     if(editingId !== null) {
        const foundTask = tasks.find(task => task.id === editingId);
        foundTask.text = inputText;
        editingId = null;

    } else {
        const newTask = {
        id: Date.now(),
        text :inputText,
        completed: false
    }
    tasks.push(newTask)
    }
    saveTasks();
    renderTasks()
    input.value  = '';
    input.focus();
})
    
    renderTasks()