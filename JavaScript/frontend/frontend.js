const loginButton = document.querySelector('.loginButton-js');

loginButton.addEventListener("click", function () {
    loginButton.remove();

    const userData = localStorage.getItem('userPassword');
    const loginInput = document.createElement('input'); // Password
    const loginInput2 = document.createAttribute('input'); // Username

    if (!userData) {
        loginInput.placeholder = 'Please create your password';
        loginInput2.placeholder = 'Please create your username'
    } else {
        loginInput.placeholder = 'Please insert your password';
    }

    loginInput.className = 'loginInput loginInput-js';
    document.body.appendChild(loginInput);

    loginInput.addEventListener('keydown', async(event) => {
        if(event.key === "Enter" && loginInput.value) {
        fetch('http://localhost:3000/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                password: loginInput.value,
                userName: loginInput2.value
            })
        })
        .then(res => res.text())
        .then(data => console.log(data))
        .catch(err => console.error(err));

            localStorage.setItem('userPassword', loginInput.value);
            loginInput.value = ''; 
        }
    });
});