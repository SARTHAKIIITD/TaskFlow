const Board = require('../models/board');
const boardRepo = require('../repositries/boardRepo');

// Add Item
const addItem = (req, res) => {
  const{name, priority} = req.body;
  if(!name.trim()){
    return res.status(400).json({
      message: 'Enter valid task'
    });
  }
  const userId = req.params.id;
  const board = new Board(
    name,
    userId,
    priority
  );
  boardRepo.insertItem(
    board,
    (err, result) => {
      if(err){
        console.log(err);
        return res.status(500).json({
          message: "Error from Server"
        });
      }

      return res.status(201).json({
        message : "Item added seccessfully"
      });
    }
  );
};

// Send Whole board
const getBoard = (req, res) => {
  const userId = req.params.id;

  boardRepo.getAllItems(
    userId,
    (err, result) => {
      if(err){
        console.log(err);
        return res.status(500).json({
          message: "Error from Server"
        });
      }

      return res.status(200).json({
        message : "Here is your Board",
        board : result
      });
    }
  );
};

// Delete Item
const deleteItem = (req, res) => {
  const id = req.params.id;

  boardRepo.remvItem(id,
    (err, result) => {
      if(err){
        console.log(err);
        return res.status(500).json({
          message : 'Error From Server'
        });
      }

      return res.status(200).json({
        message : "Item deleted successfully"
      });
    } 
  );
};
module.exports = {
  addItem,
  getBoard,
  deleteItem,
};