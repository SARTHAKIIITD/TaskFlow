class Board{
  constructor(name, userId, priority, status = 'todo', id = null){
    this.name = name;
    this.userId = userId;
    this.priority = priority;
    this.status = status;
    this.id = id;
  }
}

module.exports = Board;