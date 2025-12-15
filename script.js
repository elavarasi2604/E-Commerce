import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import { 
  doc, 
  setDoc 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";


const wrapper = document.querySelector('.wrapper');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const btnPopup = document.querySelector('.btnlogin-popup');
const iconClose = document.querySelector('.icon-close');

registerLink.addEventListener('click', () => {
    wrapper.classList.add('active');
});

loginLink.addEventListener('click', () => {
    wrapper.classList.remove('active');
});

btnPopup.addEventListener('click', () => {
    wrapper.classList.add('active-popup');
});

iconClose.addEventListener('click', () => {
    wrapper.classList.remove('active-popup');
    wrapper.classList.remove('active');
});

const registerForm = document.querySelector('.register form');

registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const inputs = registerForm.querySelectorAll('input');

  const firstName = inputs[0].value;
  const lastName  = inputs[1].value;
  const username  = inputs[2].value;
  const email     = inputs[3].value;
  const phone     = inputs[4].value;
  const password  = inputs[5].value;

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const userId = userCredential.user.uid;

    await setDoc(doc(db, "users", userId), {
      firstName,
      lastName,
      username,
      email,
      phone,
      createdAt: new Date()
    });

    alert("Registration successful 🎉");
    registerForm.reset();

  } catch (error) {
    alert(error.message);
  }
});

const loginForm = document.querySelector('.login form');

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = loginForm.querySelector('input[type="email"]').value;
  const password = loginForm.querySelector('input[type="password"]').value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    alert("Login successful ✅");
    window.location.href = "home.html";
  } catch (error) {
    alert(error.message);
  }
});

/*   protection  */
onAuthStateChanged(auth, (user) => {
    if (!user) {
        window.location.href = "index.html";
    }
});

/* logout */
await signOut(auth);
window.location.href = "index.html";
