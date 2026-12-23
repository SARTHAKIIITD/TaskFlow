// Login Operation
document.querySelector('#login-btn').addEventListener('click', async(e) => {
  e.preventDefault();
  const email = document.querySelector('#email').value.trim();
  const password = document.querySelector('#password').value.trim(); 

  // Check Empty inputs
  if(!email.trim() ||
    !password.trim()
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

  const userData = {
    email,
    password
  };

  try{
    const response = await fetch(
      `/auth/login`,
      {
        method : 'POST',
        headers:{
          "Content-Type": 'application/json'
        },
        body: JSON.stringify(userData)
      }
    );
    console.log('data send');
    const data = await response.json();

    if(!response.ok){
      alert(data.message || 'Unable to create account');
      throw new Error(data.message || 'Unable to create account');
    }

    document.querySelector('#login-form').reset();

    localStorage.setItem('user',JSON.stringify(data.user));
    window.location.href = '/dashboard';
  }
   catch(err){
    console.error(`Unable to send data \n ${err}`);
  }
});