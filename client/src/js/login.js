import { auth } from './firebase-config.js';
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

const inputEmail = document.querySelector('#email');
const inputPassword = document.querySelector('#password');
const loginForm = document.querySelector('#login-form');

const handleLogin = (event) => {
    event.preventDefault()

    const email = inputEmail.value;
    const password = inputPassword.value;

    if (!email || !password) {
        alert("Vui lòng điền đầy đủ thông tin.");
        return;
    }

    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed in 
            const user = userCredential.user;
            const userSession = {
                user: {
                    email,
                    password,
                },
                expiry: new Date().getTime() + 2*60*60*1000
            };
            localStorage.setItem("user_session", JSON.stringify(userSession));
            alert("Đăng nhập thành công!");
            window.location.href = "index.html"; // Chuyển hướng về trang chủ
    })
    .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        alert(errorMessage)
    });
}

loginForm.addEventListener("submit", handleLogin)

