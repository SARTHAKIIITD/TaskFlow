// Login operation
document.querySelector('#signup-btn').addEventListener('click', async(e) => {
  e.preventDefault();

  const name = document.querySelector('#name').value.trim();
  const email = document.querySelector('#email').value.trim();
  const password = document.querySelector('#password').value.trim();
  const rePassword = document.querySelector('#re-password').value.trim();
  const termCondt = document.querySelector('#term-condt').checked;

  // Check Empty inputs
  if(!name.trim()||
    !email.trim() ||
    !password.trim() ||
    !rePassword.trim() ||
    !termCondt
  ){
    alert("All the fields are required to be filled");
    return;
  }

  // Check Valid Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    alert('Please enter a valid email address');
    return;
  }

  // Check Valid Name
  const specialCharacters = "@#$%^&*!~`- _+=()[]{}:;\"'<>,.?/\\|";
  const nameContainsSpecialCharacters = [...specialCharacters].some(char =>
    name.includes(char)
  );
  if (nameContainsSpecialCharacters) {
    alert('name must not contain special characters or spaces');
    return;
  }

  // Check Password and rePasword
  if(password !== rePassword){
    alert('Both passwords does not match');
    reuturn;
  }

  // Creating object of User Info
  const newUserData = {
    name,
    email,
    password,
    rePassword,
    termCondt
  };

  try{
    // Seding API call to backend
    const response = await fetch(
      `/auth/signup`,
      {
        method: 'POST',
        headers:{
          "Content-Type": 'application/json'
        },
        body: JSON.stringify(newUserData)
      }
    );

    const data = await response.json();

    if(!response.ok){
      alert(data.message || 'Unable to create account');
      throw new Error(data.message || 'Unable to create account');
    }

    document.querySelector('#signup-form').reset();
    window.location.href = '/';
    alert(data.message);
  }
  catch(err){
    console.error(`Unable to send data \n ${err}`);
  }
})