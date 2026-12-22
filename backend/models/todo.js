class Todo{
  constructor(name, userId, status = false, id = null){
    this.id = id;
    this.name = name;
    this.userId = userId;
    this.status = status;
  }
}

module.exports = Todo;