export const checkSession = (event) =>{
    let userSession = localStorage.getItem("user_session");

    if (userSession){
        const now = new Date().getTime();

        if (now > userSession.expiry){
            localStorage.removeItem("user_storage");
            window.location.href = "login.html";
        }else{
            console.log("Session còn hiệu lực");
        }
    }
}