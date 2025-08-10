document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todoInput');
    const addTodoBtn = document.getElementById('addTodo');
    const todoList = document.getElementById('toList');

    addTodoBtn.addEventListener('click', addTodo);

    function addTodo() {
        const todoText = todoInput.value.trim();
        if (todoText === '') {
            return;
        }

        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <span>${todoText}</span>
            <button class="delete">Delete</button>
        `;
        
        todoList.appendChild(listItem);
        todoInput.value = '';

        const deleteButton = listItem.querySelector('.delete');
        deleteButton.addEventListener('click', () => {
            todoList.removeChild(listItem);
        });

        listItem.addEventListener('click', () => {
            listItem.classList.toggle('completed');
        });
    }
});