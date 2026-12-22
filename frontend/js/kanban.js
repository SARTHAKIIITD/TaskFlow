// Add New Item to the Todo list
document.querySelector('#board-add-btn').addEventListener('click', async(e) => {
  e.preventDefault();
  const taskName = document.querySelector('#item-name').value.trim();
  // Check the priorities
  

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