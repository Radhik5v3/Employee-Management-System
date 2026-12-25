import { supabase } from './supabase.js';

// LOGIN FORM
const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', async function(event) {

    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        alert("Login failed: " + error.message);
        return;
    }

    alert("Login successful!");

    window.location.href = "index.html";

});


// SIGN UP FORM
const signupForm = document.getElementById('signupForm');

signupForm.addEventListener('submit', async function(event) {

    event.preventDefault();

    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;

    if (password.length < 6) {
        alert("Password must contain at least 6 characters.");
        return;
    }

    const { data, error } = await supabase.auth.signUp({
     email: email,
     password: password,
     options: {
        emailRedirectTo: 'https://radhik5v3.github.io/Employee-Management-System/login.html'
    }
});

    if (error) {
        alert("Registration failed: " + error.message);
        return;
    }

    if (data.session) {
        alert("Account created successfully! You can now access the dashboard.");
        window.location.href = "index.html";
    } else {
        alert("Account created! Please verify your email before logging in.");
        document.getElementById('signupSection').style.display = "none";
        document.getElementById('loginSection').style.display = "block";
    }

});