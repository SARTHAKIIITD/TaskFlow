const user = JSON.parse(localStorage.getItem("user"));

// Get todo
const getTodo = async() => {
  try{
    const response = await fetch(
      `todo/get/${user.id}`,
      {
        method: 'GET'
      }
    );
    
    const data = await response.json();
    
    if(!response.ok){
      alert(data.message || 'Unable to get Todo');
      throw new Error(data.message || 'Unable to get Todo');
    }
  }catch(err){
    console.error(`Unable to get Todo list \n ${err}`);
  }
};

// Display todo
const displayTodo = (refresh = True) => {
  const todo = JSON.stringify(localStorage.getItem('todo'));
};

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
      `todo/insert/${user.id}`,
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
});