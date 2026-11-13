// このファイルは ES module です。Firebase Realtime Database のみをリアルタイム配信に利用します。
import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getDatabase,ref,onValue,set,get} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js';
import {getAuth,signInWithEmailAndPassword,signOut,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
const conf=window.MOSA_CONFIG;
const configured=Boolean(conf?.firebase?.apiKey && conf?.firebase?.databaseURL && conf?.firebase?.projectId && conf?.firebase?.appId);
let app,db,auth;
if(configured){app=initializeApp(conf.firebase);db=getDatabase(app);auth=getAuth(app)}
const locationKey=`shows/${conf.showId}/current`;
export function isConfigured(){return configured}
export function listen(callback,onError){
  if(!configured)return()=>{};
  return onValue(ref(db,locationKey),snapshot=>callback(snapshot.val()),err=>onError?.(err));
}
export function publish(index){if(!configured)return Promise.reject(new Error('Firebase未設定'));return set(ref(db,locationKey),{index,updatedAt:Date.now()})}
export function login(email,password){return signInWithEmailAndPassword(auth,email,password)}
export function logout(){return signOut(auth)}
export function watchAuth(fn){if(!configured)return()=>{};return onAuthStateChanged(auth,fn)}
