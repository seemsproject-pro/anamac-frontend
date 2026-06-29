// Base URL Backend (Secara otomatis menyesuaikan localhost / Railway)
const BASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:3000/api'
    : 'https://anamac-backend-production-14a7.up.railway.app/api';

// Fungsi Register
async function register(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (password.length < 6) {
        alert("Password minimal harus 6 karakter!");
        return;
    }

    try {
        const response = await fetch(`${BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (response.ok && data.status === 'success') {
            alert(data.message || "Registrasi berhasil! Silakan login.");
            window.location.href = 'login.html';
        } else {
            alert(data.message || "Registrasi gagal!");
        }
    } catch (error) {
        console.error("Register error:", error);
        alert("Terjadi kesalahan jaringan atau server mati!");
    }
}

// Fungsi Login
async function login(event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok && data.status === 'success') {
            // Simpan sesi user yang sedang aktif ke LocalStorage
            localStorage.setItem('currentUser', JSON.stringify({
                id: data.data.id,
                name: data.data.name,
                email: data.data.email,
                token: data.token
            }));
            alert(`Selamat datang, ${data.data.name}!`);
            window.location.href = 'index.html';
        } else {
            alert(data.message || "Email atau password salah!");
        }
    } catch (error) {
        console.error("Login error:", error);
        alert("Terjadi kesalahan jaringan atau server mati!");
    }
}

// Fungsi Logout
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

// Cek status login (Dipanggil di halaman yang butuh proteksi / update UI)
function checkAuthStatus() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const loginBtn = document.getElementById('loginBtn');
    
    if (currentUser && loginBtn) {
        // Ubah tombol Login menjadi Logout / Nama User
        loginBtn.outerHTML = `
            <div class="flex items-center space-x-4">
                <span class="text-white text-sm font-semibold">Halo, ${currentUser.name}</span>
                <button onclick="logout()" class="bg-red-500 text-white px-4 py-1.5 rounded-xl font-bold hover:bg-red-600 transition shadow-md active:scale-95">Logout</button>
            </div>
        `;
    }
}

// Jalankan pengecekan status saat halaman dimuat
document.addEventListener('DOMContentLoaded', checkAuthStatus);