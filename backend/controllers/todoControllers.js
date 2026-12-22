const Todo = require('../models/todo');
const todoRepo = require('../repositries/todoRepo');

// ADD NEW ITEM
const addItem = (req, res) => {
  const {taskName} = req.body;
  const userId = req.params.id;

  // Check if Input is not Empty
  if(!taskName) {
    return res.status(400).json({
      message: 'Input is empty'
    });
  }
  const todo = new Todo(
    taskName,
    userId
  );

  todoRepo.insertItem(
    todo,
    (err, result) => {
      if(err){
        console.log(err);
        return res.status(500).json({
          message : 'Sever Error'
        });
      }

      return res.status(201).json({
        message : 'New todo added'
      });
    }
  );

};

// SENDING WHOLE TODO LIST
const getList = (req, res) => {
  const userId = req.params.id;

  todoRepo.getTodos(
    userId,
    (err, result) => {
      if(err){
        console.log(`Unable to get todos for user ID: ${req.params.id}\n${err}`);
        return res.status(500).json({
          message : 'something went wrong',
        });
      }
      return res.status(200).json({
        message : 'Your list is here',
        todo : result,
      });
    }
  );
}; 

const deleteItem = (req, res) => {
  const itemId = req.params.id;

  todoRepo.removeItem(itemId,
    (err, result) => {
      if(err){
        console.log(err);
        return res.status(500).json({
          message : 'Server Error'
        });
      }

      return res.status(200).json({
        message: 'Item deleted successfully'
      });
    }
  );
};

const checkItem = (req, res) => {
  const itemId = req.params.id;
  const {status} = req.body; 
  todoRepo.toggleItem(itemId,status,
    (err, result) => {
      if(err){
        console.log(err);
        return res.status(500).json({
          message : 'Server Error'
        });
      }

      return res.status(200).json({
        message: 'Status changed'
      });
    }
  );
};

const editItem = (req, res) => {
  const itemId = req.params.id;
  const {newName} = req.body;

  todoRepo.changeItem(itemId, newName,
    (err, result) => {
      if(err){
        console.log(err);
        return res.status(500).json({
          message : 'Server Error'
        });
      }

      return res.status(200).json({
        message: 'Item name changed'
      });
    }
  );
};


module.exports = {
  addItem,
  getList,
  deleteItem,
  checkItem,
  editItem
};