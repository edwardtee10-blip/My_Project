const loginButton = document.querySelector('.loginButton-js');

loginButton.addEventListener("click", function () {
    loginButton.remove();

    const userData = localStorage.getItem('userPassword');
    const loginInput = document.createElement('input');

    if (!userData) {
        loginInput.placeholder = 'Please create your password';
    } else {
        loginInput.placeholder = 'Please insert your password';
    }

    loginInput.className = 'loginInput loginInput-js';
    document.body.appendChild(loginInput);

    loginInput.addEventListener('keydown', function(event) {
        if(event.key === "Enter" && loginInput.value) {
            localStorage.setItem('userPassword', loginInput.value);
            loginInput.value = ''; 
        }
    });
});
fetch('http://localhost:3000/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        password: loginInput,
        message: "Hello World"
    })
})
.then(res => res.text())
.then(data => console.log(data))
.catch(err => console.error(err));