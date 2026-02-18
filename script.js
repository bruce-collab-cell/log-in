// Array to store users
let users = JSON.parse(localStorage.getItem('users')) || [];

// SIGNUP LOGIC
const signupForm = document.getElementById('signup-form');
if (signupForm) {
    signupForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const username = document.getElementById('signup-username').value;
        const password = document.getElementById('signup-password').value;
        const message = document.getElementById('signup-message');
    
    // Check if user already exists
    const userExists = users.some(user => user.username === username);
    if (userExists) {
        message.textContent = 'Username already exists.';
        message.style.color = 'red';
    } else {
        users.push({ username, password });
        localStorage.setItem('users', JSON.stringify(users));
        message.textContent = 'Signup successful! You can now log in.';
        message.style.color = 'green';
        signupForm.reset();
    }
});
}

// LOGIN LOGIC
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;
        const message = document.getElementById('login-message');

        // validate user
        const validuser = users.find(user => user.username === username && user.password === password);
        if (validuser) {
            message.textContent = 'Login successful!';
            message.style.color = 'green';
            
        } else {
            message.textContent = 'Invalid username or password.';
            message.style.color = 'red';
        }
    });
}
 const foundUser = user.find(user => user.name === username.value && user.password === password.value)

    if (username.value==='admin'|| password.value==='12345') {
       message.innerHTML = 'Login successful'
        alert("Login successful")
    }else {
        message.innerHTML = 'invalid username or password'
        alert("invalid username or password")
    }

