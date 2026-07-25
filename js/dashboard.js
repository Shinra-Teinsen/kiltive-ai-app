/******************************************************************
 * dashboard.js
 *
 * RÔLE :
 * Protéger le tableau de bord.
 ******************************************************************/

(async()=>{

const user=await getCurrentUser();

if(!user){

window.location="login.html";

return;

}

document.querySelector("#email").textContent=user.email;

});