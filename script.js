// Run after the DOM is fully loaded so elements exist
document.addEventListener('DOMContentLoaded', () => {
  // 1) Select DOM elements
  const addButton = document.getElementById('add-task-btn');
  const taskInput = document.getElementById('task-input');
  const taskList  = document.getElementById('task-list');

  // 2) Define addTask: creates a <li> with text + "Remove" button
  function addTask() {
    // Get and trim the input
    const taskText = taskInput.value.trim();

    // If empty, prompt user to type something
    if (taskText === '') {
      alert('Please enter a task.');
      return;
    }

    // Create <li> for the new task
    const li = document.createElement('li');
    li.textContent = taskText;

    // Create a removable button
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'remove-btn';

    // Clicking remove deletes this <li> from the list
    removeBtn.onclick = () => {
      taskList.removeChild(li);
    };

    // Attach button to li, and li to list
    li.appendChild(removeBtn);
    taskList.appendChild(li);

    // Clear the input for the next task
    taskInput.value = '';
    taskInput.focus();
  }

  // 3) Add event listeners
  // Button click adds task
  addButton.addEventListener('click', addTask);

  // Pressing Enter in the input adds task
  taskInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
      addTask();
    }
  });

  // 4) Invoke addTask on DOMContentLoaded as requested,
  //    but only if there's prefilled text (avoids alert on empty)
  if (taskInput.value.trim() !== '') {
    addTask();
  }
});
