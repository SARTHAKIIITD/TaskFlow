// const user = JSON.parse(localStorage.getItem("user"));

// Get todo
const getTodo = async() => {
  try{
    const response = await fetch(
      `/todo/get/${user.id}`,
      {
        method: 'GET'
      }
    );
    
    const data = await response.json();
    
    if(!response.ok){
      alert(data.message || 'Unable to get Todo');
      throw new Error(data.message || 'Unable to get Todo');
    }
    localStorage.setItem('todo', JSON.stringify(data.todo));
  }catch(err){
    console.error(`Unable to get Todo list \n ${err}`);
  }
};

// Display todo
const displayTodo =  async (refresh = true) => {

  if(refresh == true) await getTodo();
  const todo = JSON.parse(localStorage.getItem('todo')) || [];
  const listItemContainer = document.querySelector('.list-item-container');

  listItemContainer.innerHTML = ``;
  if(todo.length == 0){
    return;
  }

  for(i = 0; i < todo.length; i++){
    listItemContainer.innerHTML += `
    <div class="list-card" data-id = "todo-${todo[i].id}">
            <!-- Card information -->
            <div class="card-info">
              <input type="checkbox" class = "list-check-btn" data-id = "todo-${todo[i].id}" ${todo[i].status ? 'checked' : ''}>
              <div class="card-name" style="${todo[i].status ? 'text-decoration: line-through;' : ''}">${todo[i].name}</div>
            </div>

            <!-- Edit and Delete a Card -->
            <div class="card-ops">
               <button class="list-edit-btn" data-id = "todo-${todo[i].id}"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pencil preview-icon"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg></button>
              <button class="list-rmv-btn" data-id = "todo-${todo[i].id}"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash preview-icon"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>
            </div>
          </div>
    `;
  }
};

displayTodo();

// Add New Item to the Todo list
document.querySelector('#list-add-item-btn').addEventListener('click', async(e) => {
  e.preventDefault();
  const taskName = document.querySelector('#list-item-name').value.trim();

  // Check if Input is not Empty
  if(!taskName) return;

  // Sending Todo to backend
  const userData = {
    taskName
  };
  try{
    const response = await fetch(
      `/todo/insert/${user.id}`,
      {
        method: 'POST',
        headers:{
          "Content-Type": 'application/json'
        },
        body : JSON.stringify(userData)
      }
    );

    const data = await response.json();

    if(!response.ok){
      alert(data.message || 'Unable to add Todo');
      throw new Error(data.message || 'Unable to add Todo');
    }
    
  }catch(err){
    console.error(`Unable to send data \n ${err}`);
  }

  displayTodo();
});

// Delete List Item
document.querySelector('.list-item-container').addEventListener('click', async(e) => {

  const btn = e.target.closest('.list-rmv-btn');

  if (!btn) return;

  const id = Number(btn.dataset.id.replace('todo-', ''));

  try{

    const response = await fetch(
      `/todo/delete/${id}`,
      {
        method: "DELETE"
      }
    );
    
    const data = await response.json();

    if(!response.ok){
      alert(data.message || 'Unable to add Todo');
      throw new Error(data.message || 'Unable to add Todo');
    }
    displayTodo();
  }catch(err){
    console.error(`Unable to send delete request\n ${err}`);
  }
});

// Checkbox 
document.querySelector('.list-item-container').addEventListener('change', async(e) => {
  const btn = e.target.closest('.list-check-btn');
  if(!btn) return;

  const id = Number(btn.dataset.id.replace('todo-', ''));
  const status = btn.checked;

  try{
    const response = await fetch(
      `/todo/patch/${id}`,
      {
        method: 'PATCH',
        headers: {
          "Content-Type": 'application/json'
        },
        body: JSON.stringify({status})
      }
    );

    const data = await response.json();
    if(!response.ok){
      alert(data.message || 'Something went wrong');
      throw new Error(data.message || 'Something went wrong');
    }
    displayTodo();
  }catch(err){
    console.error(`Unable to change item status\n ${err}`);
  }
});

// Edit List Item Name
document.querySelector('.list-item-container').addEventListener('click', (e) => {
  const btn = e.target.closest('.list-edit-btn');
  if(!btn) return;

  const divId = btn.dataset.id;
  const id = Number(btn.dataset.id.replace('todo-', ''));

  const card = document.querySelector(`.list-card[data-id = "${divId}"]`);
  const prevName = card.querySelector('.card-name').textContent;
  card.innerHTML = `
  <!-- Card information -->
            <div class="card-info">
              <input type="checkbox" class = "list-check-btn" data-id="${divId}">
              <div class="card-name">
              <input type="text" value="${prevName}"> 
              </div>
            </div>

            <!-- Edit and Delete a Card -->
            <div class="card-ops">
              <button class="list-edit-btn" data-id="${divId}"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check preview-icon"><path d="M20 6 9 17l-5-5"/></svg></button>
              <button class="list-rmv-btn" data-id="${divId}"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash preview-icon"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>
            </div>
  `;

  const input = card.querySelector('.card-name input');
  input.focus();
  input.select();

  document.querySelector('.list-item-container').addEventListener('click' ,async() => {
    const newName = input.value.trim();
    if(prevName == newName){
      displayTodo(false);
      return;
    }

    try{
      const response = await fetch(
        `/todo/patch/item/${id}`,
        {
          method: 'PATCH',
          headers:{
            "Content-Type": 'application/json'
          },
          body: JSON.stringify({
            newName
          })
        }
      );
      const data = await response.json();
      if(!response.ok){
        alert(data.message || 'Cannot change name');
      throw new Error(data.message || 'Cannot change name');
      }
      displayTodo();
    }catch(err){
      console.error(`Unable to change item name\n ${err}`);
      displayTodo(false);
    }
  });
});