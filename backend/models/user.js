class User{
  constructor(name, email, password, role = 'user', mode = 'light', id = null){
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.mode = mode;
    this.role = role; 
  }
}

module.exports = User;