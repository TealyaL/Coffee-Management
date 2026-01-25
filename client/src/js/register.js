import { auth, db } from './firebase-config.js'
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const inputUsername = document.querySelector('#username');
const inputEmail = document.querySelector('#email');
const inputPassword = document.querySelector('#password');
const inputConfirmPass = document.querySelector('#confirm-password')
const registerForm = document.querySelector('#register-form')

const handleRegister = (event) => {
    event.preventDefault()

    let username = inputUsername.value;
    let email = inputEmail.value;
    let password = inputPassword.value;
    let confirmPass = inputConfirmPass.value;
    let role_id = 1;

    if (!username || !email || !password || !confirmPass) {
        alert("Vui lòng điền đầy đủ thông tin.");
        return;
    }
    if (password != confirmPass) {
        alert("Mật khẩu xác nhập không khớp!");
        return;
    }

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed up 
            const user = userCredential.user;
            const userData = {
                username,
                email,
                password,
                role_id,
                balance: 0
            }

            alert("Đăng ký thành công");
            return addDoc(collection(db, "users"), userData)
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            alert(`Đăng ký thất bại: ${errorMessage}`)
        });
}

registerForm.addEventListener("submit", handleRegister);