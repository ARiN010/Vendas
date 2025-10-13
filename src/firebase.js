import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth, GoogleAuthProvider, singnInWithPopup, SignOut } from 'firebase/auth';


const firebaseConfig = {
  apiKey: "AIzaSyCURZmF85crSV43mKk_fqCrSqDCm-LBXPQ",
  authDomain: "login-59d00.firebaseapp.com",
  projectId: "login-59d00",
  storageBucket: "login-59d00.firebasestorage.app",
  messagingSenderId: "928737536923",
  appId: "1:928737536923:web:54d2ef951e27fae6b40f3e",
  measurementId: "G-TM0TXJBYHW"
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

//Provedor Google
const googleProvider = new GoogleAuthProvider();

//Função logion popup
async function singnInWithGooglePopup() {
try{
    const result = await singnInWithPopup(auth, googleProvider);
    return result.user;
} 
catch (error){
    throw error;
}
}

//funçao logout 
async function logout() {
    await SignOut(auth);
    
}
export {auth, googleProvider, singnInWithGooglePopup, logout};
    


