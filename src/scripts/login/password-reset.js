import {sendPasswordResetEmail} from 'https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js';
import { auth } from '../firebase_config.js';
import {
  hideSignupError
} from '../../utils/authErrorDisplayer.js';
import { handleLoginError } from '../../utils/loginErrorHandler.js';
import { lodingState } from '../../utils/auth_UI_helper.js';
import { renderPasswordResetHTML } from './password_reset_UI.js';
let issendinglink = false;

async function PasswordResetLinkLogic() {
  const email = document.querySelector("#email").value;
  const successMessage = document.querySelector(".success-message");
  issendinglink = true;
  hideSignupError()
  successMessage.style.display = "none";
  lodingState(true)
  try{
   await sendPasswordResetEmail(auth, email)
   successMessage.style.display = "block";
  } catch (error) {
  handleLoginError(error)
  } finally{
   lodingState(false)
   issendinglink = false;
  }
}

function initPasswordReset() {
   renderPasswordResetHTML();
  const resetPasswordButton = document.querySelector(".reset-link-btn");
  resetPasswordButton.addEventListener("click", (event) => {
    event.preventDefault();
    if (issendinglink) return;
    PasswordResetLinkLogic();
  });
}

initPasswordReset()