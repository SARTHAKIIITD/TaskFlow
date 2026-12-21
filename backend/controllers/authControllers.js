const User = require('../models/user');
const userRepo = require('../repositries/userRepo');
const bcrypt = require('bcrypt');

const signup = async(req, res) => {
  const {name, email, password, rePassword, termCondt} = req.body;

  if(
    !name.trim()||
    !email.trim() ||
    !password.trim()
  ){
    return res.status(400).json({
      message : 'All the fields are required to be filled'
    });
  }

  // Check Terms and Conditions
  if(!termCondt){
    return res.status(400).json({
      message : 'Agree to the Terms and Conditions'
    });
  }

  // Check Valid Email Address
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   if (!emailRegex.test(email.trim())) {
    return res.status(400).json({
      message: 'Enter a valid email'
    });
  }

  // Check Name
  const specialCharacters = "@#$%^&*!~`- _+=()[]{}:;\"'<>,.?/\\|";
  const nameContainsSpecialCharacters = [...specialCharacters].some(char =>
    name.includes(char)
  );
  if (nameContainsSpecialCharacters) {
    return res.status(400).json({
      message: 'name must not contain special characters'
    });
  }

  // Check Both Passwords are same or not
  if(password.trim() !== rePassword.trim()){
    return res.status(400).json({
      message: 'Both passwords does not match'
    });
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password.trim(), 12);

  const user = new User(
    name,
    email,
    hashedPassword
  );

  // Inserting into Database
  userRepo.insertUser(
    user,
    (err, result) => {
      if(err){
        console.log(`Insertion error\n${err}`);
        return res.status(500).json({
          message: 'Email already exist'
        });
      }
      user.id = result.insertId;
      console.log(`new user created with ID: ${result.insertId}`);
      return res.status(201).json({
        message : 'User is created successfully',
      });
    }
  );

};

module.exports = {
  signup,
};