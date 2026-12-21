const user = JSON.parse(localStorage.getItem("user"));
document.querySelector('#profile-btn .btn-title').innerHTML = `${user.name}`;