const API_URL = "http://localhost:5000/api/auth";

function toggleAuth(showLogin) {
    document.getElementById('login-section').style.display = showLogin ? 'block' : 'none';
    document.getElementById('register-section').style.display = showLogin ? 'none' : 'block';
}

// Account Registration Event Handler
document.getElementById('register-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('reg-username').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;

    try {
        const res = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });
        const data = await res.json();
        
        if(res.ok) {
            alert("Account provisioning complete! Redirecting to login session.");
            toggleAuth(true);
        } else {
            alert(`Registration configuration failed: ${data.message}`);
        }
    } catch(err) {
        alert("Cannot hit auth cluster. Confirm your Node service backend is active.");
    }
});

// Account Login Verification Event Handler
document.getElementById('login-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    try {
        const res = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        
        if (res.ok) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('username', data.username);
            window.location.href = 'dashboard.html';
        } else {
            alert(`Authentication Denied: ${data.message}`);
        }
    } catch(err) {
        alert("Connection refused by endpoint hub. Check backend runtime console logs.");
    }
});