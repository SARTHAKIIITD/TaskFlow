const User = require('../models/user');
const userRepo = require('../repositries/userRepo');
const bcrypt = require('bcrypt');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

// Login
const login = (req, res) => {
  const{email, password} = req.body;

  // Check Empty Inputs
  if(
    !email.trim() ||
    !password.trim()
  ){
    return res.status(400).json({
      message : 'All the fields are required to be filled'
    });
  }

  // Check Valid Email Address
   if (!emailRegex.test(email.trim())) {
    return res.status(400).json({
      message: 'Enter a valid email'
    });
  }

  userRepo.fetchUser(email, 
    async(err, result) => {
      if(err){
        return res.status(400).json({
          message : `Something went wrong`
        });
      }

      if(result.length == 0){
        return res.status(400).json({
          message : `Check your email`
        });
      }

      // Authenticating user using password
      const isMatch = await bcrypt.compare(password, result[0].password);

      if(!isMatch){
        return res.status(400).json({
          message: 'incorrect password'
        });
      }

      // Send User details
      const user = result[0];
      delete user.password;
      delete user.role;

      return res.status(200).json({
        message : 'Login Successfull',
        user: user
      });
    }
  );


};

module.exports = {
  signup,
  login,
};