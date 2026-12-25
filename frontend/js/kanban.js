// Dragable 
const kanbanBoard = document.querySelector('#kanban-board');

let cardId = null;
let initialBoardId = null;
let destinationBoardId = null;

// Drag Start
kanbanBoard.addEventListener('dragstart', (e) => {
  if (e.target.classList.contains('board-card')) {

    e.target.classList.add('dragging');

    // Get card ID
    cardId = e.target.dataset.id;

    // Get initial parent board ID
    initialBoardId = e.target.closest('.board-items').id;
  }
});

// Drag End
kanbanBoard.addEventListener('dragend', (e) => {
  if (e.target.classList.contains('board-card')) {
    e.target.classList.remove('dragging');
  }
});

// Drag Over
document.querySelectorAll('.item-container').forEach((container) => {

  container.addEventListener('dragover', (e) => {
    e.preventDefault();
    container.classList.add('drag-over');
  });

  // Drag Leave
  container.addEventListener('dragleave', (e) => {
    if (!container.contains(e.relatedTarget)) {
      container.classList.remove('drag-over');
    }
  });

  // Drop
  container.addEventListener('drop', (e) => {
    e.preventDefault();

    const draggedCard = document.querySelector('.dragging');

    if (draggedCard) {

      // Get destination board ID
      destinationBoardId = container.closest('.board-items').id;

      // console.log("Card ID:", cardId);
      // console.log("Initial Board ID:", initialBoardId);
      // console.log("Destination Board ID:", destinationBoardId);

      changeStatus(cardId, initialBoardId, destinationBoardId);
      

      // Move card
      container.appendChild(draggedCard);
    }

    container.classList.remove('drag-over');
  });

});

const changeStatus = async(cardId, initialBoardId, destinationBoardId) => {
  if(initialBoardId == destinationBoardId) return;

  try{
    const id = Number(cardId.replace("kan-", ""));
    const response = await fetch(
      `/board/patch/status/${id}`,
      {
        method: 'PATCH',
        headers: {
          "Content-Type": 'application/json'
        },
        body: JSON.stringify({destinationBoardId})
      }
    );
    
    const data = await response.json();
    
    if(!response.ok){
      console.error(data.message || 'Something Went Wrong');
      throw new Error(data.message || 'Something Went Wrong');
    }
  }catch(err){
     console.error(err);
  }
};

// Get board
const getBoard = async() => {
  try{
    const response = await fetch(
      `/board/get/${user.id}`,
      {
        method : 'GET'
      }
    );
    
    const data = await response.json();
    if(!response.ok){
      console.error(data.message || 'Cannot get Kanban Board');
      throw new Error(data.message || 'Cannot get Kanban Board');
    }

    localStorage.setItem("board", JSON.stringify(data.board));
  }catch(err){
        console.error(err);
      }
};

// display board
const displayBoard = (refresh = true) => {
  if(refresh) getBoard();

  const todoBoard = document.querySelector('#todo-board');
  const inprogressBoard = document.querySelector('#inprogress-board');
  const doneBoard =  document.querySelector('#done-board');

  const boards = JSON.parse(localStorage.getItem("board"));
  document.querySelectorAll('.item-container').forEach((item) => {
    item.innerHTML = ``;
  });
  for(let i = 0; i< boards.length; i++){
    if(boards[i].status == "todo"){
      todoBoard.querySelector('.item-container').innerHTML += `
      <div class="board-card" draggable="true" data-id = "kan-${boards[i].id}">
              <div class = "card-heading">
              <h3>${boards[i].name}</h3>
              <button class = "board-card-del" data-id = "kan-${boards[i].id}"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash preview-icon"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>
              </div>
              <h4>${boards[i].priority}</h4>
            </div>
      `;
    }
    else if(boards[i].status == "in-progress"){
      inprogressBoard.querySelector('.item-container').innerHTML += `
      <div class="board-card" draggable="true" data-id = "kan-${boards[i].id}">
             <div class = "card-heading">
              <h3>${boards[i].name}</h3>
              <button class = "board-card-del" data-id = "kan-${boards[i].id}"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash preview-icon"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>
              </div>
              <h4>${boards[i].priority}</h4>
            </div>
      `;
    }
    else if(boards[i].status == "done"){
      doneBoard.querySelector('.item-container').innerHTML += `
      <div class="board-card" draggable="true" data-id = "kan-${boards[i].id}">
              <div class = "card-heading">
              <h3>${boards[i].name}</h3>
              <button class = "board-card-del" data-id = "kan-${boards[i].id}"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash preview-icon"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>
              </div>
              <h4>${boards[i].priority}</h4>
            </div>
      `;
    }
  }
};

// Add Item
document.querySelector('#board-add-btn').addEventListener('click', async(e) => {
      e.preventDefault();
      const name = document.querySelector('#item-name').value;
      const priority = document.querySelector('.add-to-board input[name="priority"]:checked')?.value;
      const boardData = {
        name,
        priority
      };
      try{
        const response = await fetch(
          `/board/post/${user.id}`,
          {
            method : 'POST',
            headers: {
              "Content-Type" : 'application/json'
            },
            body : JSON.stringify(boardData)
          }
        );

        const data = await response.json();

        if(!response.ok){
          console.error(data.message || 'Something went wrong');
          throw new Error(data.message || 'Something went wrong');
        }
      }catch(err){
        console.error(err);
      }
      
      document.querySelector('.add-to-board form').reset();
      document.querySelector('.add-to-board').classList.remove('show-display');
});

// Delete Item
document.querySelector('#kanban-board').addEventListener('click', async(e) => {
  const btn = e.target.closest('.board-card-del');
  btn.closest('.board-card').remove();

  if(!btn) return;

  const id = Number(btn.dataset.id.replace("kan-", ""));

  try{
    const response = await fetch(
      `/board/delete/${id}`,
      {
        method: 'DELETE'
      }
    );

    const data = await response.json();
    if(!response.ok){
      console.error(data.message || 'Something Went Wrong');
      throw new Error(data.message || 'Something Went Wrong');
    }

  }catch(err){
     console.error(err);
  }
});

displayBoard();